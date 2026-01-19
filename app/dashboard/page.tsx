'use client';

import { useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Users, ClipboardList, Clock, CheckCircle2 } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';

import {
  technicians,
  getActiveTechniciansCount,
  getTechniciansInField,
} from '@/data/mock-data';

import { formatDateTime } from '@/lib/format';

import { useAppDispatch, useAppSelector } from '../redux/store/hooks';
import { fetchServices } from '../redux/slices/servicesSlice';
import { RootState } from '../redux/store/store';

export default function DashboardPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const { services, loading, error } = useAppSelector(
    (state: RootState) => state.services
  );

  console.log('Servicios desde Redux:', services);

  useEffect(() => {
    if (services.length === 0) {
      dispatch(fetchServices(undefined));
    }
  }, [dispatch, services.length]);

  // =====================
  // MÉTRICAS (derivadas)
  // =====================
  const activeTechnicians = getActiveTechniciansCount();

  const pendingServices = useMemo(
    () => services.filter(s => s.estado === 'Pendiente').length,
    [services]
  );

  const inProgressServices = useMemo(
    () =>
      services.filter(
        s => s.estado === 'En Progreso' || s.estado === 'Asignado'
      ).length,
    [services]
  );

  const todayCompleted = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return services.filter(
      s =>
        s.estado === 'Completado' &&
        s.ejecutado_at?.startsWith(today)
    ).length;
  }, [services]);

  const recentServices = useMemo(
    () =>
      [...services]
        .sort(
          (a, b) =>
            new Date(b.solicitado_at).getTime() -
            new Date(a.solicitado_at).getTime()
        )
        .slice(0, 10),
    [services]
  );

  const techniciansInField = getTechniciansInField();

  // =====================
  // LOADING / ERROR
  // =====================
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-muted-foreground">
        Cargando servicios…
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 text-red-600">
        Error cargando servicios: {error}
      </div>
    );
  }

  // =====================
  // UI
  // =====================
  const metrics = [
    {
      title: 'Técnicos Activos',
      value: activeTechnicians,
      total: technicians.length,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Servicios Pendientes',
      value: pendingServices,
      icon: ClipboardList,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      title: 'Servicios En Progreso',
      value: inProgressServices,
      icon: Clock,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Completados Hoy',
      value: todayCompleted,
      icon: CheckCircle2,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Vista general de operaciones
        </p>
      </div>

      {/* Métricas */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(metric => {
          const Icon = metric.icon;
          return (
            <Card key={metric.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {metric.title}
                    </p>
                    <div className="flex items-baseline gap-1 mt-1">
                      <p className="text-3xl font-semibold text-foreground">
                        {metric.value}
                      </p>
                      {metric.total && (
                        <span className="text-sm text-muted-foreground">
                          / {metric.total}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Contenido principal */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Servicios recientes */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Servicios Recientes</CardTitle>
            <CardDescription>
              Últimos 10 servicios registrados
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Cliente
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Solicitud
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Solicitado el
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Estado
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Ejecutado el
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase">
                      Dirección
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentServices.map(service => (
                    <tr
                      key={service.id}
                      className="border-b border-border hover:bg-muted/50 cursor-pointer"
                      onClick={() => router.push(`/dashboard/services/${service.id}`)}
                    >
                      <td className="px-4 py-3">
                        <Link
                          href={`/dashboard/services/${service.id}`}
                          className="font-medium text-foreground hover:text-primary"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {service._cliente}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-sm">
                        {service._solicitud}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {formatDateTime(service.solicitado_at)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusBadge status={service._estado} size="sm" />
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">
                        {service.ejecutado_at ? formatDateTime(service.ejecutado_at) : '-'}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground max-w-xs truncate">
                        {service._contrato_direccion}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Técnicos en campo */}
        <Card>
          <CardHeader>
            <CardTitle>Técnicos en Campo</CardTitle>
            <CardDescription>
              {techniciansInField.length} técnicos actualmente en servicio
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {techniciansInField.map(tech => (
                <Link
                  key={tech.id}
                  href={`/dashboard/technicians/${tech.id}`}
                  className="block p-3 rounded-lg border hover:bg-muted/50"
                >
                  <p className="font-medium">{tech.nombre}</p>
                  <StatusBadge status={tech.estado} size="sm" />
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
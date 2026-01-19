'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import {
  User,
  Mail,
  MapPin,
  Calendar,
  FileText,
  Clock,
  ClipboardPlus,
  History,
  RefreshCw
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  getTechnicianById,
  getServicesByTechnicianId,
  getPendingServices,
  getDistritoName
} from '@/data/mock-data';
import { formatDate, formatDateTime, formatCoordinate } from '@/lib/format';
import { useToast } from '@/hooks/use-toast';
import { Technician } from '@/types';
import { useAppDispatch, useAppSelector } from '@/app/redux/store/hooks';
import { fetchServiceById } from '@/app/redux/slices/servicesSlice';
import { fetchTechnicianById, fetchTechnicians } from '@/app/redux/slices/techniciansSlice';

export default function TechnicianDetailPage() {
  const params = useParams();
  const technicianId = params.technicianId as string;
  const dispatch = useAppDispatch();
  const { toast } = useToast();

  const { technicians, selectedTechnician: technician } = useAppSelector(
    (state) => state.technicians
  );

  useEffect(() => {
    dispatch(fetchTechnicianById(technicianId));
  }, [dispatch, technicianId]);

  const [availability, setAvailability] = useState<Technician['availability']>(
    technician?.availability || 'Disponible'
  );

  const assignedServices = useMemo(() => {
    return getServicesByTechnicianId(technicianId);
  }, [technicianId]);

  const pendingServices = useMemo(() => getPendingServices(), []);

  if (!technician) {
    notFound();
  }

  const handleChangeAvailability = () => {
    toast({
      title: 'Disponibilidad actualizada',
      description: `El técnico ahora está: ${availability}`,
    });
  };

  const handleAssignService = (serviceId: string) => {
    toast({
      title: 'Servicio asignado',
      description: `Se asignó el servicio #${serviceId} al técnico.`,
    });
  };

  const handleViewHistory = () => {
    toast({
      title: 'Historial completo',
      description: 'Esta funcionalidad estará disponible próximamente.',
    });
  };

  const infoFields = [
    { label: 'Nombre Completo', value: technician.nombre, icon: User },
    { label: 'Tipo de Persona', value: technician.tipo_persona, icon: FileText },
    { label: 'Identificación', value: `${technician.identificacion_id} ${technician.identificacion_numero}`, icon: FileText },
    { label: 'Fecha de Nacimiento', value: formatDate(technician.fecha_nacimiento), icon: Calendar },
    { label: 'Correo Electrónico', value: technician.email, icon: Mail },
    { label: 'Distrito', value: getDistritoName(technician.distrito_id), icon: MapPin },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">{technician.nombre}</h1>
          <p className="text-muted-foreground mt-1">ID: {technician.id}</p>
        </div>
        <StatusBadge status={technician.estado} size="lg" />
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Información Personal</CardTitle>
              <CardDescription>Datos del técnico registrado en el sistema</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2">
                {infoFields.map((field) => {
                  const Icon = field.icon;
                  return (
                    <div key={field.label} className="flex items-start gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted flex-shrink-0">
                        <Icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{field.label}</p>
                        <p className="font-medium text-foreground">{field.value}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Assigned Services */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Servicios Asignados</CardTitle>
                <CardDescription>{assignedServices.length} servicio{assignedServices.length !== 1 ? 's' : ''}</CardDescription>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <ClipboardPlus className="h-4 w-4 mr-2" />
                    Asignar Servicio
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Asignar Servicio</DialogTitle>
                    <DialogDescription>
                      Seleccione un servicio pendiente para asignar a {technician.nombre}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    {pendingServices.length === 0 ? (
                      <p className="text-muted-foreground text-center py-4">
                        No hay servicios pendientes disponibles
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-[300px] overflow-y-auto">
                        {pendingServices.slice(0, 10).map((service) => (
                          <div
                            key={service.id}
                            className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 cursor-pointer"
                            onClick={() => handleAssignService(service.id as any)}
                          >
                            <div>
                              <p className="font-medium">#{service.id}</p>
                              <p className="text-sm text-muted-foreground">{service._cliente}</p>
                            </div>
                            <StatusBadge status={service._estado} size="sm" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {assignedServices.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No hay servicios asignados a este técnico
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">ID</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Cliente</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Estado</th>
                        <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Fecha</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assignedServices.slice(0, 10).map((service) => (
                        <tr
                          key={service.id}
                          className="border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer transition-colors"
                        >
                          <td className="py-3 px-4">
                            <Link href={`/dashboard/services/${service.id}`} className="block">
                              <span className="font-medium text-foreground">#{service.id}</span>
                            </Link>
                          </td>
                          <td className="py-3 px-4">
                            <Link href={`/dashboard/services/${service.id}`} className="block">
                              <span className="text-foreground">{service._cliente}</span>
                            </Link>
                          </td>
                          <td className="py-3 px-4">
                            <Link href={`/dashboard/services/${service.id}`} className="block">
                              <StatusBadge status={service.estado} size="sm" />
                            </Link>
                          </td>
                          <td className="py-3 px-4">
                            <Link href={`/dashboard/services/${service.id}`} className="block">
                              <span className="text-sm text-muted-foreground">
                                {formatDateTime(service.solicitado_at)}
                              </span>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {assignedServices.length > 10 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <Button variant="ghost" size="sm" onClick={handleViewHistory}>
                    <History className="h-4 w-4 mr-2" />
                    Ver Historial Completo ({assignedServices.length} servicios)
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Status */}
        <div className="space-y-6">
          {/* Operational Status */}
          <Card>
            <CardHeader>
              <CardTitle>Estado Operacional</CardTitle>
              <CardDescription>Disponibilidad y ubicación actual</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Current Availability */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Disponibilidad Actual</p>
                <StatusBadge status={technician.availability} size="lg" />
              </div>

              {/* Location */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Ubicación Actual</p>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">
                      {formatCoordinate(technician.location.lat, 'lat')}
                    </p>
                    <p className="text-sm font-medium">
                      {formatCoordinate(technician.location.lng, 'lng')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Change Availability */}
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="w-full bg-transparent">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Cambiar Disponibilidad
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Cambiar Disponibilidad</DialogTitle>
                    <DialogDescription>
                      Actualice el estado de disponibilidad del técnico
                    </DialogDescription>
                  </DialogHeader>
                  <div className="py-4">
                    <Select value={availability} onValueChange={(v) => setAvailability(v as Technician['availability'])}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccione disponibilidad" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Disponible">Disponible</SelectItem>
                        <SelectItem value="Ocupado">Ocupado</SelectItem>
                        <SelectItem value="Fuera de Servicio">Fuera de Servicio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <DialogClose asChild>
                      <Button onClick={handleChangeAvailability}>Guardar Cambios</Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Acciones Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start bg-transparent" onClick={handleViewHistory}>
                <History className="h-4 w-4 mr-2" />
                Ver Historial Completo
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" onClick={() => {
                toast({
                  title: 'Abriendo mapa...',
                  description: 'La integración con mapas estará disponible próximamente.',
                });
              }}>
                <MapPin className="h-4 w-4 mr-2" />
                Ver en Mapa
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent" onClick={() => {
                toast({
                  title: 'Estadísticas',
                  description: 'Esta funcionalidad estará disponible próximamente.',
                });
              }}>
                <Clock className="h-4 w-4 mr-2" />
                Ver Estadísticas
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

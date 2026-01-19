'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { Search, Plus } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';

import { getDistritoName } from '@/data/mock-data';

import { useToast } from '@/hooks/use-toast';
import { useSearchParams } from 'next/navigation';

import Loading from './loading';

import { useAppDispatch, useAppSelector } from '@/app/redux/store/hooks';
import { fetchTechnicians } from '@/app/redux/slices/techniciansSlice';

export default function TechniciansPage() {
  const [search, setSearch] = useState('');
  const { toast } = useToast();
  const searchParams = useSearchParams();

  const dispatch = useAppDispatch();

  const { technicians, loading, error } = useAppSelector(
    state => state.technicians
  );

  /**
   * 🚀 Cargar técnicos UNA sola vez
   */
  useEffect(() => {
    if (!loading && technicians.length === 0) {
      dispatch(fetchTechnicians());
    }
  }, [dispatch, loading, technicians]);

  /**
   * 🔍 Filtro derivado (CORRECTO)
   */
  const filteredTechnicians = useMemo(() => {
    if (!search) return technicians;

    const searchLower = search.toLowerCase();
    return technicians.filter(
      tech =>
        tech.nombre.toLowerCase().includes(searchLower) ||
        tech.email.toLowerCase().includes(searchLower)
    );
  }, [search, technicians]);

  /**
   * ➕ Acción futura
   */
  const handleNewTechnician = () => {
    toast({
      title: 'Funcionalidad próximamente',
      description:
        'La creación de técnicos estará disponible en una próxima versión.',
    });
  };

  /**
   * ⏳ Loading / Error
   */
  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-muted-foreground">
        Cargando técnicos…
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96 text-red-600">
        Error cargando técnicos: {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Técnicos</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona el equipo de técnicos de campo
          </p>
        </div>
        <Button onClick={handleNewTechnician}>
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Técnico
        </Button>
      </div>

      <Suspense fallback={<Loading />}>
        <Card>
          <CardHeader>
            <CardTitle>Listado de Técnicos</CardTitle>
            <CardDescription>
              {filteredTechnicians.length} técnico
              {filteredTechnicians.length !== 1 ? 's' : ''} encontrado
              {filteredTechnicians.length !== 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {/* Search */}
            <div className="mb-6">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por nombre o email..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">
                      Nombre
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase hidden md:table-cell">
                      Email
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase hidden lg:table-cell">
                      Distrito
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">
                      Estado
                    </th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase">
                      Disponibilidad
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTechnicians.map(tech => (
                    <tr
                      key={tech.id}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <Link
                          href={`/dashboard/technicians/${tech.id}`}
                          className="block"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-primary/10 text-primary font-medium text-sm">
                              {tech.nombre
                                .split(' ')
                                .map(n => n[0])
                                .slice(0, 2)
                                .join('')}
                            </div>
                            <div>
                              <p className="font-medium">{tech.nombre}</p>
                              <p className="text-xs text-muted-foreground md:hidden">
                                {tech.email}
                              </p>
                            </div>
                          </div>
                        </Link>
                      </td>

                      <td className="py-3 px-4 hidden md:table-cell">
                        {tech.email}
                      </td>

                      <td className="py-3 px-4 hidden lg:table-cell">
                        {getDistritoName(tech.distrito_id)}
                      </td>

                      <td className="py-3 px-4">
                        <StatusBadge status={tech.estado} size="sm" />
                      </td>

                      <td className="py-3 px-4">
                        <StatusBadge
                          status={tech.availability}
                          size="sm"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredTechnicians.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                No se encontraron técnicos con los criterios de búsqueda.
              </div>
            )}
          </CardContent>
        </Card>
      </Suspense>
    </div>
  );
}

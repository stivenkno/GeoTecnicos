'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Search, Plus, Filter, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { StatusBadge } from '@/components/ui/status-badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { formatDateTime } from '@/lib/format';
import { useToast } from '@/hooks/use-toast';
import { ServiceFilters } from '@/types';
import { Suspense } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/redux/store/hooks';
import { fetchServices } from '@/app/redux/slices/servicesSlice';
import { fetchTechnicians } from '@/app/redux/slices/techniciansSlice';

const ITEMS_PER_PAGE = 20;

const Loading = () => null;

export default function ServicesPage() {
  const { toast } = useToast();
  const dispatch = useAppDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<ServiceFilters>({
    searchId: '',
    estado: '',
    fechaDesde: '',
    fechaHasta: '',
    tecnicoId: '',
  });

  const { services, loading } = useAppSelector((state) => state.services);
  const { technicians } = useAppSelector((state) => state.technicians);

  // Fetch data on mount
  useEffect(() => {
    if (services.length === 0) {
      dispatch(fetchServices(undefined));
    }
    if (technicians.length === 0) {
      dispatch(fetchTechnicians());
    }
  }, [dispatch, services.length, technicians.length]);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      // Search by ID
      if (filters.searchId && !service.id.toString().includes(filters.searchId)) {
        return false;
      }

      // Filter by estado
      if (filters.estado && service.estado !== filters.estado) {
        return false;
      }

      // Filter by technician
      if (filters.tecnicoId && service.tecnico_id?.toString() !== filters.tecnicoId) {
        return false;
      }

      // Filter by date range
      if (filters.fechaDesde) {
        const serviceDate = new Date(service.solicitado_at);
        const fromDate = new Date(filters.fechaDesde);
        if (serviceDate < fromDate) return false;
      }

      if (filters.fechaHasta) {
        const serviceDate = new Date(service.solicitado_at);
        const toDate = new Date(filters.fechaHasta);
        toDate.setHours(23, 59, 59, 999);
        if (serviceDate > toDate) return false;
      }

      return true;
    });
  }, [services, filters]);

  // Pagination
  const totalPages = Math.ceil(filteredServices.length / ITEMS_PER_PAGE);
  const paginatedServices = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredServices.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredServices, currentPage]);

  const handleClearFilters = () => {
    setFilters({
      searchId: '',
      estado: '',
      fechaDesde: '',
      fechaHasta: '',
      tecnicoId: '',
    });
    setCurrentPage(1);
  };

  const handleApplyFilters = () => {
    setCurrentPage(1);
    setShowFilters(false);
  };

  const handleNewService = () => {
    toast({
      title: 'Funcionalidad próximamente',
      description: 'La creación de servicios estará disponible en una próxima versión.',
    });
  };

  const hasActiveFilters = filters.searchId || filters.estado || filters.fechaDesde || filters.fechaHasta || filters.tecnicoId;

  if (loading && services.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <p className="text-muted-foreground">Cargando servicios...</p>
      </div>
    );
  }

  return (
    <Suspense fallback={<Loading />}>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Servicios</h1>
            <p className="text-muted-foreground mt-1">
              Gestiona las órdenes de servicio
            </p>
          </div>
          <Button onClick={handleNewService}>
            <Plus className="h-4 w-4 mr-2" />
            Nuevo Servicio
          </Button>
        </div>

        {/* Filters Card */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <CardTitle>Listado de Servicios</CardTitle>
                <CardDescription>
                  {filteredServices.length} servicio{filteredServices.length !== 1 ? 's' : ''} encontrado{filteredServices.length !== 1 ? 's' : ''}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={showFilters ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Filtros
                  {hasActiveFilters && (
                    <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                      {[filters.searchId, filters.estado, filters.fechaDesde, filters.fechaHasta, filters.tecnicoId].filter(Boolean).length}
                    </span>
                  )}
                </Button>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={handleClearFilters}>
                    <X className="h-4 w-4 mr-2" />
                    Limpiar
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>

          {/* Filters Panel */}
          {showFilters && (
            <CardContent className="border-t border-border pt-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                <div className="space-y-2">
                  <Label htmlFor="searchId">Buscar por ID</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="searchId"
                      placeholder="Ej: 3562033"
                      value={filters.searchId}
                      onChange={(e) => setFilters({ ...filters, searchId: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Estado</Label>
                  <Select
                    value={filters.estado}
                    onValueChange={(value) => setFilters({ ...filters, estado: value === 'all' ? '' : value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todos los estados" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los estados</SelectItem>
                      <SelectItem value="Pendiente">Pendiente</SelectItem>
                      <SelectItem value="Asignado">Asignado</SelectItem>
                      <SelectItem value="En Progreso">En Progreso</SelectItem>
                      <SelectItem value="Completado">Completado</SelectItem>
                      <SelectItem value="Cancelado">Cancelado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fechaDesde">Fecha Desde</Label>
                  <Input
                    id="fechaDesde"
                    type="date"
                    value={filters.fechaDesde}
                    onChange={(e) => setFilters({ ...filters, fechaDesde: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fechaHasta">Fecha Hasta</Label>
                  <Input
                    id="fechaHasta"
                    type="date"
                    value={filters.fechaHasta}
                    onChange={(e) => setFilters({ ...filters, fechaHasta: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Técnico Asignado</Label>
                  <Select
                    value={filters.tecnicoId}
                    onValueChange={(value) => setFilters({ ...filters, tecnicoId: value === 'all' ? '' : value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Todos los técnicos" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los técnicos</SelectItem>
                      {technicians.map((tech) => (
                        <SelectItem key={tech.id} value={tech.id}>
                          {tech.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end mt-4 pt-4 border-t border-border">
                <Button onClick={handleApplyFilters}>Aplicar Filtros</Button>
              </div>
            </CardContent>
          )}

          {/* Table */}
          <CardContent className={showFilters ? '' : ''}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Cliente</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden sm:table-cell">Solicitud</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden md:table-cell">Solicitado el</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">Estado</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Ejecutado el</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider hidden xl:table-cell">Dirección</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedServices.map((service) => (
                    <tr
                      key={service.id}
                      className="border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4">
                        <Link href={`/dashboard/services/${service.id}`} className="block">
                          <span className="font-medium text-foreground">{service._cliente}</span>
                          <span className="block text-xs text-muted-foreground sm:hidden mt-0.5">
                            {service._solicitud}
                          </span>
                        </Link>
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <Link href={`/dashboard/services/${service.id}`} className="block">
                          <span className="text-sm text-muted-foreground">{service._solicitud}</span>
                        </Link>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        <Link href={`/dashboard/services/${service.id}`} className="block">
                          <span className="text-sm text-muted-foreground">
                            {formatDateTime(service.solicitado_at)}
                          </span>
                        </Link>
                      </td>
                      <td className="py-3 px-4">
                        <Link href={`/dashboard/services/${service.id}`} className="block">
                          <StatusBadge status={service._estado} size="sm" />
                        </Link>
                      </td>
                      <td className="py-3 px-4 hidden lg:table-cell">
                        <Link href={`/dashboard/services/${service.id}`} className="block">
                          <span className="text-sm text-muted-foreground">
                            {service.ejecutado_at ? formatDateTime(service.ejecutado_at) : '-'}
                          </span>
                        </Link>
                      </td>
                      <td className="py-3 px-4 hidden xl:table-cell">
                        <Link href={`/dashboard/services/${service.id}`} className="block">
                          <span className="text-sm text-muted-foreground max-w-xs truncate block">
                            {service._contrato_direccion}
                          </span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {paginatedServices.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No se encontraron servicios con los criterios de búsqueda.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Mostrando {((currentPage - 1) * ITEMS_PER_PAGE) + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredServices.length)} de {filteredServices.length}
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Anterior
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum: number;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? 'default' : 'ghost'}
                          size="sm"
                          className="w-9"
                          onClick={() => setCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                  >
                    Siguiente
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Suspense>
  );
}
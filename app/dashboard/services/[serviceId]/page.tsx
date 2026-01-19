'use client';

import React, { useEffect, useState } from "react";
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Phone,
  MapPin,
  User,
  Copy,
  Check,
  Printer,
  Edit,
  Map,
  UserPlus,
  RefreshCw,
  Send,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { StatusBadge, EstratoBadge } from '@/components/ui/status-badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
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
import { formatDateTime, formatRelativeTime } from '@/lib/format';
import { useToast } from '@/hooks/use-toast';
import { ServiceNote } from '@/types';
import { useAppDispatch, useAppSelector } from '../../../redux/store/hooks';
import {
  fetchServiceById,
  updateService,
  assignTechnicianToService
} from '../../../redux/slices/servicesSlice';
import {
  fetchTechnicians,
  fetchTechnicianById
} from '../../../redux/slices/techniciansSlice';

export default function ServiceDetailPage() {
  const params = useParams();
  const serviceId = params.serviceId as string;
  const dispatch = useAppDispatch();
  const { toast } = useToast();

  // Redux state
  const { selectedService, loading: serviceLoading, error: serviceError } = useAppSelector(
    (state) => state.services
  );
  const { technicians, selectedTechnician: technician } = useAppSelector(
    (state) => state.technicians
  );

  // Local state
  const [newNote, setNewNote] = useState('');
  const [notes, setNotes] = useState<ServiceNote[]>([]);
  const [selectedTechnicianId, setSelectedTechnicianId] = useState<string>('');
  const [selectedStatus, setSelectedStatus] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // Fetch service and technicians on mount
  useEffect(() => {
    console.log('🔍 Fetching service with ID:', serviceId);
    dispatch(fetchServiceById(serviceId));
    dispatch(fetchTechnicians());
  }, [dispatch, serviceId]);

  // Update local state when service loads
  useEffect(() => {
    if (selectedService) {
      console.log('✅ Service loaded:', selectedService);
      setSelectedTechnicianId(selectedService.tecnico_id?.toString() || '');
      setSelectedStatus(selectedService.estado);

      // Fetch the assigned technician details
      if (selectedService.tecnico_id) {
        dispatch(fetchTechnicianById(selectedService.tecnico_id.toString()));
      }
    }
  }, [selectedService, dispatch]);

  // Debug logging
  useEffect(() => {
    console.log('📊 State:', {
      serviceId,
      selectedService,
      serviceLoading,
      serviceError,
      technicians: technicians.length
    });
  }, [serviceId, selectedService, serviceLoading, serviceError, technicians]);

  const handleAddNote = () => {
    if (!newNote.trim() || !selectedService) return;

    const note: ServiceNote = {
      id: `NOTE-${Date.now()}`,
      serviceId: selectedService.id.toString(),
      author: 'Usuario Actual',
      content: newNote.trim(),
      createdAt: new Date().toISOString(),
    };

    setNotes([note, ...notes]);
    setNewNote('');
    toast({
      title: 'Nota agregada',
      description: 'La nota se ha añadido al servicio.',
    });
  };

  const handleAssignTechnician = async () => {
    if (!selectedService) return;

    if (!selectedTechnicianId) {
      toast({
        title: 'Error',
        description: 'Debe seleccionar un técnico',
        variant: 'destructive',
      });
      return;
    }

    try {
      await dispatch(assignTechnicianToService({
        serviceId: selectedService.id.toString(),
        technicianId: selectedTechnicianId,
      })).unwrap();

      const tech = technicians.find(t => t.id === selectedTechnicianId);
      toast({
        title: 'Técnico asignado',
        description: tech ? `Se asignó a ${tech.nombre} al servicio.` : 'Técnico asignado correctamente.',
      });
    } catch (error) {
      console.error('❌ Error assigning technician:', error);
      toast({
        title: 'Error',
        description: 'No se pudo asignar el técnico',
        variant: 'destructive',
      });
    }
  };

  const handleChangeStatus = async () => {
    if (!selectedService) return;

    try {
      await dispatch(updateService({
        ...selectedService,
        estado: selectedStatus,
      })).unwrap();

      toast({
        title: 'Estado actualizado',
        description: `El servicio ahora está: ${selectedStatus}`,
      });
    } catch (error) {
      console.error('❌ Error updating status:', error);
      toast({
        title: 'Error',
        description: 'No se pudo actualizar el estado',
        variant: 'destructive',
      });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEdit = () => {
    toast({
      title: 'Editar servicio',
      description: 'Esta funcionalidad estará disponible próximamente.',
    });
  };

  const handleViewMap = () => {
    toast({
      title: 'Abriendo mapa...',
      description: 'La integración con mapas estará disponible próximamente.',
    });
  };

  // Loading state
  if (serviceLoading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p className="text-muted-foreground">Cargando servicio...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (serviceError) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="text-center space-y-4">
          <div className="text-destructive text-lg font-semibold">Error al cargar el servicio</div>
          <p className="text-sm text-muted-foreground">{serviceError}</p>
          <div className="flex gap-2 justify-center">
            <Button
              onClick={() => dispatch(fetchServiceById(serviceId))}
              variant="default"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reintentar
            </Button>
            <Link href="/dashboard/services">
              <Button variant="outline">Volver a servicios</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Not found state
  if (!selectedService) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <div className="text-center space-y-4">
          <div className="text-muted-foreground text-lg">Servicio no encontrado</div>
          <p className="text-sm text-muted-foreground">
            El servicio que buscas no existe o no se pudo cargar.
          </p>
          <div className="flex gap-2 justify-center">
            <Button
              onClick={() => dispatch(fetchServiceById(serviceId))}
              variant="default"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reintentar
            </Button>
            <Link href="/dashboard/services">
              <Button variant="outline">Volver a servicios</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold text-foreground">Servicio #{selectedService.id}</h1>
            <StatusBadge status={selectedService.estado} size="lg" />
          </div>
          <p className="text-muted-foreground mt-1">{selectedService._producto}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {/* Assign Technician */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <UserPlus className="h-4 w-4 mr-2" />
                {selectedService.tecnico_id ? 'Reasignar' : 'Asignar'} Técnico
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Asignar Técnico</DialogTitle>
                <DialogDescription>
                  Seleccione un técnico para este servicio
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <Select value={selectedTechnicianId} onValueChange={setSelectedTechnicianId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione un técnico" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Sin asignar</SelectItem>
                    {technicians
                      .filter(t => t.estado !== 'Inactivo')
                      .map((tech) => (
                        <SelectItem key={tech.id} value={tech.id}>
                          <div className="flex items-center gap-2">
                            <span>{tech.nombre}</span>
                            <StatusBadge status={tech.availability} size="sm" />
                          </div>
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button onClick={handleAssignTechnician}>Asignar</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          {/* Change Status */}
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Cambiar Estado
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Cambiar Estado</DialogTitle>
                <DialogDescription>
                  Actualice el estado del servicio
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                    <SelectItem value="Asignado">Asignado</SelectItem>
                    <SelectItem value="En Progreso">En Progreso</SelectItem>
                    <SelectItem value="Completado">Completado</SelectItem>
                    <SelectItem value="Cancelado">Cancelado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button variant="outline">Cancelar</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button onClick={handleChangeStatus}>Guardar</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Button variant="outline" size="sm" onClick={handleViewMap}>
            <Map className="h-4 w-4 mr-2" />
            Ver en Mapa
          </Button>
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Imprimir
          </Button>
          <Button variant="outline" size="sm" onClick={handleEdit}>
            <Edit className="h-4 w-4 mr-2" />
            Editar
          </Button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column - Service Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Service Information */}
          <Card>
            <CardHeader>
              <CardTitle>Información del Servicio</CardTitle>
              <CardDescription>Detalles de la orden de servicio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <InfoItem label="ID del Servicio" value={`#${selectedService.id}`} highlight />
                <InfoItem label="Sucursal" value={selectedService._sucursal} />
                <InfoItem label="Oficina" value={selectedService._oficina} />
                <InfoItem label="Cliente" value={selectedService._cliente} icon={<User className="h-4 w-4" />} />
                <InfoItem label="Contrato" value={selectedService.referencia_pago} />
                <InfoItem label="Producto" value={selectedService._producto} />
                <InfoItem label="Solicitud" value={selectedService._solicitud} />
                <InfoItem label="Solicitado el" value={formatDateTime(selectedService.solicitado_at)} />
                <InfoItem
                  label="Estado"
                  value={<StatusBadge status={selectedService._estado} size="md" />}
                />
                {selectedService._estado_producto && (
                  <InfoItem label="Estado Producto" value={selectedService._estado_producto} />
                )}
                {selectedService._nuevo_estado && (
                  <InfoItem label="Nuevo Estado" value={selectedService._nuevo_estado} />
                )}
                <InfoItem
                  label="Técnico Asignado"
                  value={
                    technician ? (
                      <Link
                        href={`/dashboard/technicians/${technician.id}`}
                        className="text-primary hover:underline font-medium"
                      >
                        {technician.nombre}
                      </Link>
                    ) : selectedService._tecnico ? (
                      <span className="font-medium">{selectedService._tecnico}</span>
                    ) : (
                      <span className="text-muted-foreground">Sin asignar</span>
                    )
                  }
                />
                <InfoItem label="Causa" value={selectedService._causa} className="sm:col-span-2 lg:col-span-3" />
                {selectedService.ejecutado_at && (
                  <InfoItem label="Ejecutado el" value={formatDateTime(selectedService.ejecutado_at)} />
                )}
              </div>
            </CardContent>
          </Card>

          {/* Section 2: Location Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <CardTitle>Información de Ubicación</CardTitle>
                  <CardDescription>Dirección del servicio</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 sm:grid-cols-2">
                <InfoItem
                  label="Dirección Completa"
                  value={selectedService._contrato_direccion}
                  className="sm:col-span-2"
                />
                <InfoItem label="Barrio" value={selectedService._barrio} />
                <InfoItem label="Nodo" value={selectedService._nodo} />
                <InfoItem
                  label="Estrato"
                  value={<EstratoBadge estrato={selectedService._estrato} />}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Notes */}
        <div className="space-y-6">
          {/* Section 4: Notes */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle>Notas del Servicio</CardTitle>
              <CardDescription>Comentarios y seguimiento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add Note Form */}
              <div className="space-y-3">
                <Textarea
                  placeholder="Agregar nota sobre el servicio..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  rows={3}
                  className="resize-none"
                />
                <Button
                  onClick={handleAddNote}
                  disabled={!newNote.trim()}
                  className="w-full"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Agregar Nota
                </Button>
              </div>

              {/* Notes Timeline */}
              <div className="border-t border-border pt-4">
                {notes.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">
                    No hay notas aún
                  </p>
                ) : (
                  <div className="space-y-4">
                    {notes.map((note) => (
                      <div key={note.id} className="flex gap-3">
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarFallback className="text-xs bg-primary/10 text-primary">
                            {note.author.split(' ').map(n => n[0]).slice(0, 2).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-foreground">{note.author}</p>
                            <span className="text-xs text-muted-foreground">
                              {formatRelativeTime(note.createdAt)}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{note.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Helper component for displaying info items
interface InfoItemProps {
  label: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  highlight?: boolean;
  isPhone?: boolean;
  className?: string;
}

function InfoItem({ label, value, icon, highlight, isPhone, className }: InfoItemProps) {
  return (
    <div className={className}>
      <p className="text-sm text-muted-foreground flex items-center gap-1.5">
        {icon}
        {label}
      </p>
      {isPhone ? (
        <a
          href={`tel:${String(value).replace(/\s/g, '')}`}
          className="font-medium text-foreground hover:text-primary transition-colors"
        >
          {value}
        </a>
      ) : (
        <div className={highlight ? 'text-xl font-semibold text-foreground' : 'font-medium text-foreground'}>
          {value}
        </div>
      )}
    </div>
  );
}
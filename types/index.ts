// Technician Types
export interface Technician {
  id: string;
  nombre: string;
  tipo_persona: 'Natural' | 'Jurídica';
  identificacion_id: string;
  identificacion_numero: string;
  fecha_nacimiento: string; // ISO format
  email: string;
  distrito_id: string;
  estado: 'Activo' | 'Inactivo' | 'En Servicio' | 'Descanso';
  
  // Computed fields (frontend only)
  availability: 'Disponible' | 'Ocupado' | 'Fuera de Servicio';
  location: { lat: number; lng: number };
}

// Service Types
export interface Service {
  id: number;
  sucursal_id: number;
  _sucursal: string;
  oficina_id: number;
  _oficina: string;
  cliente_id: number;
  _cliente: string;
  contrato_id: number;
  referencia_pago: string;
  contrato_producto_id: number;
  producto_id: number;
  _producto: string;
  solicitud_id: number;
  _solicitud: string;
  solicitado_at: string; // Formato ISO "YYYY-MM-DD"
  estado: string;
  _estado: string;
  estado_id: number | null;
  _estado_producto: string | null;
  nuevo_estado_id: number | null;
  _nuevo_estado: string | null;
  tecnico_id: number;
  _tecnico: string;
  causa_id: number;
  _causa: string;
  ejecutado_at: string; // Formato ISO "YYYY-MM-DD"
  contrato_direccion_id: number;
  _contrato_direccion: string;
  barrio_id: number;
  _barrio: string;
  nodo_id: number;
  _nodo: string;
  estrato_id: number;
  _estrato: string;
  _key: number;
}

// Service Note Type
export interface ServiceNote {
  id: string;
  serviceId: string;
  author: string;
  content: string;
  createdAt: string; // ISO format
}

// User Type for Auth
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'operator';
}

// Filter Types
export interface ServiceFilters {
  searchId: string;
  estado: string;
  fechaDesde: string;
  fechaHasta: string;
  tecnicoId: string;
}

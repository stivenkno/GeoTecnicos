'use client';

import { Technician, Service } from '@/types';
import { useAppDispatch, useAppSelector } from '../app/redux/store/hooks';
import { fetchServices } from '../app/redux/slices/servicesSlice';
import { RootState } from '@/app/redux/store/store';


// Colombian Districts
const distritos = [
  { id: 'BOG', name: 'Bogotá' },
  { id: 'MED', name: 'Medellín' },
  { id: 'CAL', name: 'Cali' },
  { id: 'BAQ', name: 'Barranquilla' },
  { id: 'CTG', name: 'Cartagena' },
];

// Mock Technicians (18 technicians with realistic Colombian data)
export const technicians: Technician[] = [
  {
    id: 'TEC001',
    nombre: 'Carlos Alberto Rodríguez Gómez',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1023456789',
    fecha_nacimiento: '1985-03-15',
    email: 'carlos.rodriguez@servicetech.co',
    distrito_id: 'BOG',
    estado: 'En Servicio',
    availability: 'Ocupado',
    location: { lat: 4.6534, lng: -74.0836 },
  },
  {
    id: 'TEC002',
    nombre: 'María Fernanda López Torres',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1098765432',
    fecha_nacimiento: '1990-07-22',
    email: 'maria.lopez@servicetech.co',
    distrito_id: 'BOG',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 4.6761, lng: -74.0486 },
  },
  {
    id: 'TEC003',
    nombre: 'Andrés Felipe Martínez Ruiz',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1034567890',
    fecha_nacimiento: '1988-11-08',
    email: 'andres.martinez@servicetech.co',
    distrito_id: 'MED',
    estado: 'En Servicio',
    availability: 'Ocupado',
    location: { lat: 6.2518, lng: -75.5636 },
  },
  {
    id: 'TEC004',
    nombre: 'Laura Camila García Pérez',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1045678901',
    fecha_nacimiento: '1992-04-30',
    email: 'laura.garcia@servicetech.co',
    distrito_id: 'MED',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 6.2086, lng: -75.5742 },
  },
  {
    id: 'TEC005',
    nombre: 'Juan David Hernández Sánchez',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1056789012',
    fecha_nacimiento: '1987-09-12',
    email: 'juan.hernandez@servicetech.co',
    distrito_id: 'CAL',
    estado: 'Descanso',
    availability: 'Fuera de Servicio',
    location: { lat: 3.4516, lng: -76.5320 },
  },
  {
    id: 'TEC006',
    nombre: 'Servicios Técnicos del Valle SAS',
    tipo_persona: 'Jurídica',
    identificacion_id: 'NIT',
    identificacion_numero: '900123456-7',
    fecha_nacimiento: '2015-01-20',
    email: 'contacto@stecvalle.co',
    distrito_id: 'CAL',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 3.4372, lng: -76.5225 },
  },
  {
    id: 'TEC007',
    nombre: 'Diego Alejandro Vargas Mesa',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1067890123',
    fecha_nacimiento: '1991-12-05',
    email: 'diego.vargas@servicetech.co',
    distrito_id: 'BAQ',
    estado: 'En Servicio',
    availability: 'Ocupado',
    location: { lat: 10.9878, lng: -74.7889 },
  },
  {
    id: 'TEC008',
    nombre: 'Ana Patricia Morales Díaz',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1078901234',
    fecha_nacimiento: '1989-06-18',
    email: 'ana.morales@servicetech.co',
    distrito_id: 'BAQ',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 10.9639, lng: -74.7964 },
  },
  {
    id: 'TEC009',
    nombre: 'Pedro José Castro Mendoza',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1089012345',
    fecha_nacimiento: '1986-02-28',
    email: 'pedro.castro@servicetech.co',
    distrito_id: 'CTG',
    estado: 'En Servicio',
    availability: 'Ocupado',
    location: { lat: 10.4195, lng: -75.5267 },
  },
  {
    id: 'TEC010',
    nombre: 'Soluciones Caribe SAS',
    tipo_persona: 'Jurídica',
    identificacion_id: 'NIT',
    identificacion_numero: '900234567-8',
    fecha_nacimiento: '2018-05-10',
    email: 'info@solucionescaribe.co',
    distrito_id: 'CTG',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 10.4236, lng: -75.5488 },
  },
  {
    id: 'TEC011',
    nombre: 'Santiago Ramírez Ortiz',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1090123456',
    fecha_nacimiento: '1993-08-14',
    email: 'santiago.ramirez@servicetech.co',
    distrito_id: 'BOG',
    estado: 'En Servicio',
    availability: 'Ocupado',
    location: { lat: 4.7110, lng: -74.0721 },
  },
  {
    id: 'TEC012',
    nombre: 'Valentina Restrepo Agudelo',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1001234567',
    fecha_nacimiento: '1994-10-25',
    email: 'valentina.restrepo@servicetech.co',
    distrito_id: 'MED',
    estado: 'Inactivo',
    availability: 'Fuera de Servicio',
    location: { lat: 6.2442, lng: -75.5812 },
  },
  {
    id: 'TEC013',
    nombre: 'Camilo Andrés Ospina Ríos',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1012345678',
    fecha_nacimiento: '1990-01-07',
    email: 'camilo.ospina@servicetech.co',
    distrito_id: 'BOG',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 4.6282, lng: -74.0647 },
  },
  {
    id: 'TEC014',
    nombre: 'Isabella Muñoz Cardona',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1023456780',
    fecha_nacimiento: '1996-05-19',
    email: 'isabella.munoz@servicetech.co',
    distrito_id: 'CAL',
    estado: 'En Servicio',
    availability: 'Ocupado',
    location: { lat: 3.4227, lng: -76.5432 },
  },
  {
    id: 'TEC015',
    nombre: 'Técnicos Asociados del Norte SAS',
    tipo_persona: 'Jurídica',
    identificacion_id: 'NIT',
    identificacion_numero: '900345678-9',
    fecha_nacimiento: '2020-03-15',
    email: 'contacto@tecnorte.co',
    distrito_id: 'BAQ',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 11.0041, lng: -74.8070 },
  },
  {
    id: 'TEC016',
    nombre: 'Julián Esteban Giraldo Zapata',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1034567891',
    fecha_nacimiento: '1988-07-03',
    email: 'julian.giraldo@servicetech.co',
    distrito_id: 'MED',
    estado: 'Descanso',
    availability: 'Fuera de Servicio',
    location: { lat: 6.2674, lng: -75.5676 },
  },
  {
    id: 'TEC017',
    nombre: 'Natalia Andrea Cárdenas Vega',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1045678902',
    fecha_nacimiento: '1991-11-28',
    email: 'natalia.cardenas@servicetech.co',
    distrito_id: 'CTG',
    estado: 'Activo',
    availability: 'Disponible',
    location: { lat: 10.4048, lng: -75.5138 },
  },
  {
    id: 'TEC018',
    nombre: 'Sebastián Felipe Rojas Luna',
    tipo_persona: 'Natural',
    identificacion_id: 'CC',
    identificacion_numero: '1056789013',
    fecha_nacimiento: '1995-04-10',
    email: 'sebastian.rojas@servicetech.co',
    distrito_id: 'BOG',
    estado: 'En Servicio',
    availability: 'Ocupado',
    location: { lat: 4.5981, lng: -74.0758 },
  },
];

// Helper to generate realistic dates
const generateDate = (daysAgo: number, hoursAgo: number = 0): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(date.getHours() - hoursAgo);
  return date.toISOString();
};

// Products and causes
const productos = [
  'Internet Fibra 100MB',
  'Internet Fibra 200MB',
  'Internet Fibra 500MB',
  'TV Digital Básico',
  'TV Digital Premium',
  'Combo Hogar Plus',
  'Telefonía Fija',
  'Internet Empresarial',
];

const causas = [
  'Sin servicio de internet',
  'Velocidad lenta',
  'Intermitencia en conexión',
  'Instalación nueva',
  'Cambio de equipo',
  'Sin señal de TV',
  'Problemas con router',
  'Revisión técnica programada',
  'Actualización de equipos',
  'Mudanza de servicio',
];

// Bogotá neighborhoods and coordinates
const bogotaLocations = [
  { barrio: 'Chapinero', direccion: 'Calle 57 #13-45', lat: 4.6534, lng: -74.0576 },
  { barrio: 'Usaquén', direccion: 'Carrera 7 #116-50', lat: 4.7017, lng: -74.0330 },
  { barrio: 'Suba', direccion: 'Calle 140 #91-35', lat: 4.7528, lng: -74.0836 },
  { barrio: 'Kennedy', direccion: 'Avenida 1° de Mayo #38-12', lat: 4.6298, lng: -74.1451 },
  { barrio: 'Teusaquillo', direccion: 'Calle 39 #14-22', lat: 4.6367, lng: -74.0682 },
  { barrio: 'Fontibón', direccion: 'Carrera 100 #22-45', lat: 4.6736, lng: -74.1444 },
  { barrio: 'Engativá', direccion: 'Calle 80 #69-15', lat: 4.6965, lng: -74.1095 },
  { barrio: 'La Candelaria', direccion: 'Carrera 4 #10-18', lat: 4.5969, lng: -74.0733 },
];

// Medellín neighborhoods and coordinates
const medellinLocations = [
  { barrio: 'El Poblado', direccion: 'Carrera 43A #14-85', lat: 6.2086, lng: -75.5659 },
  { barrio: 'Laureles', direccion: 'Circular 73 #39-45', lat: 6.2518, lng: -75.5906 },
  { barrio: 'Belén', direccion: 'Calle 30 #76-12', lat: 6.2310, lng: -75.6044 },
  { barrio: 'Envigado', direccion: 'Carrera 43 #38S-20', lat: 6.1686, lng: -75.5871 },
  { barrio: 'Sabaneta', direccion: 'Calle 75S #43A-52', lat: 6.1517, lng: -75.6159 },
];

// Cali neighborhoods and coordinates
const caliLocations = [
  { barrio: 'Ciudad Jardín', direccion: 'Calle 16 #100-45', lat: 3.3735, lng: -76.5400 },
  { barrio: 'Granada', direccion: 'Avenida 9N #12-30', lat: 3.4636, lng: -76.5225 },
  { barrio: 'San Antonio', direccion: 'Carrera 10 #2-15', lat: 3.4468, lng: -76.5388 },
  { barrio: 'El Peñón', direccion: 'Calle 3 Oeste #1-42', lat: 3.4540, lng: -76.5466 },
];

// Barranquilla neighborhoods and coordinates
const barranquillaLocations = [
  { barrio: 'El Prado', direccion: 'Carrera 54 #70-80', lat: 10.9878, lng: -74.7889 },
  { barrio: 'Alto Prado', direccion: 'Calle 84 #51-25', lat: 11.0041, lng: -74.8070 },
  { barrio: 'Villa Country', direccion: 'Calle 82 #42B-15', lat: 10.9975, lng: -74.8166 },
  { barrio: 'Riomar', direccion: 'Carrera 59 #79-45', lat: 11.0089, lng: -74.7994 },
];

// Cartagena neighborhoods and coordinates
const cartagenaLocations = [
  { barrio: 'Bocagrande', direccion: 'Avenida San Martín #8-35', lat: 10.4048, lng: -75.5533 },
  { barrio: 'Castillogrande', direccion: 'Calle 5 #3-22', lat: 10.3972, lng: -75.5637 },
  { barrio: 'Manga', direccion: 'Avenida Jiménez #25-18', lat: 10.4195, lng: -75.5267 },
  { barrio: 'Getsemaní', direccion: 'Calle del Arsenal #10-43', lat: 10.4236, lng: -75.5488 },
];

const allLocations = [
  ...bogotaLocations.map(l => ({ ...l, sucursal: 'Bogotá', nodo: 'BOG-' + Math.floor(Math.random() * 100).toString().padStart(3, '0') })),
  ...medellinLocations.map(l => ({ ...l, sucursal: 'Medellín', nodo: 'MED-' + Math.floor(Math.random() * 100).toString().padStart(3, '0') })),
  ...caliLocations.map(l => ({ ...l, sucursal: 'Cali', nodo: 'CAL-' + Math.floor(Math.random() * 100).toString().padStart(3, '0') })),
  ...barranquillaLocations.map(l => ({ ...l, sucursal: 'Barranquilla', nodo: 'BAQ-' + Math.floor(Math.random() * 100).toString().padStart(3, '0') })),
  ...cartagenaLocations.map(l => ({ ...l, sucursal: 'Cartagena', nodo: 'CTG-' + Math.floor(Math.random() * 100).toString().padStart(3, '0') })),
];

const nombresClientes = [
  'José Manuel García', 'Ana María Rodríguez', 'Luis Fernando Martínez', 'María del Carmen López',
  'Carlos Andrés Hernández', 'Patricia Elena Sánchez', 'Jorge Alberto Díaz', 'Sandra Milena Torres',
  'Ricardo Antonio Ramírez', 'Gloria Inés Morales', 'Fernando José Castro', 'Claudia Patricia Vargas',
  'Miguel Ángel Ortiz', 'Liliana Andrea Jiménez', 'Óscar Iván Restrepo', 'Diana Carolina Muñoz',
  'Alejandro José Ospina', 'Mónica Isabel Cardona', 'Gustavo Adolfo Giraldo', 'Adriana Lucía Zapata',
  'Hernando Jesús Pérez', 'Martha Cecilia Agudelo', 'Sergio Andrés Ríos', 'Luz Marina Cárdenas',
  'Javier Eduardo Rojas', 'Carmen Rosa Vega', 'Pablo Emilio Luna', 'Beatriz Helena Mejía',
  'Eduardo José Duque', 'Ángela María Arango', 'Fabio Andrés Valencia', 'Rosa Elvira Castaño',
];

const operadores = ['admin@servicetech.co', 'operador1@servicetech.co', 'operador2@servicetech.co'];

// Generate 65 services with realistic data
// export const services: Service[] = Array.from({ length: 65 }, (_, index) => {
//   const id = (3562033 + index).toString();
//   const location = allLocations[index % allLocations.length];
//   const cliente = nombresClientes[index % nombresClientes.length];
//   const producto = productos[index % productos.length];
//   const causa = causas[index % causas.length];
  
//   // Distribute states: 60% completed, 20% in progress, 20% pending
//   let estado: Service['estado'];
//   let tecnico: string | null = null;
//   let ejecutado_el: string | null = null;
  
//   const randomState = Math.random();
//   if (randomState < 0.15) {
//     estado = 'Pendiente';
//   } else if (randomState < 0.25) {
//     estado = 'Asignado';
//     tecnico = technicians[index % technicians.length].id;
//   } else if (randomState < 0.40) {
//     estado = 'En Progreso';
//     tecnico = technicians[index % technicians.length].id;
//   } else if (randomState < 0.95) {
//     estado = 'Completado';
//     tecnico = technicians[index % technicians.length].id;
//     ejecutado_el = generateDate(Math.floor(Math.random() * 30), Math.floor(Math.random() * 24));
//   } else {
//     estado = 'Cancelado';
//   }
  
//   const daysAgo = Math.floor(Math.random() * 90);
//   const solicitado_el = generateDate(daysAgo);
//   const creado_el = generateDate(daysAgo + 1);
  
//   return {
//     id,
//     sucursal: location.sucursal,
//     oficina: `Oficina ${location.sucursal} Centro`,
//     cliente_nombre: cliente,
//     cliente_telefonos: `+57 ${300 + Math.floor(Math.random() * 20)} ${Math.floor(Math.random() * 900) + 100} ${Math.floor(Math.random() * 9000) + 1000}`,
//     contrato: `CTR-${2024}${(index + 1).toString().padStart(6, '0')}`,
//     item_contrato: `ITEM-${(index + 1).toString().padStart(4, '0')}`,
//     producto,
//     solicitud: `SOL-${2024}${(index + 1).toString().padStart(8, '0')}`,
//     solicitado_el,
//     estado,
//     tecnico,
//     causa,
//     ejecutado_el,
//     direccion: location.direccion,
//     barrio: location.barrio,
//     nodo: location.nodo,
//     estrato: (Math.floor(Math.random() * 6) + 1).toString() as Service['estrato'],
//     latitud: location.lat + (Math.random() - 0.5) * 0.01,
//     longitud: location.lng + (Math.random() - 0.5) * 0.01,
//     creado_por: operadores[index % operadores.length],
//     creado_el,
//     actualizado_por: operadores[(index + 1) % operadores.length],
//     actualizado_el: generateDate(Math.max(0, daysAgo - 2)),
//   };
// });

// TEMPORAL: mientras se conecta el backend
export const services: Service[] = [];


export const getServices = (state: RootState): Service[] => {
  return state.services.services;
};


// Get district name by ID
export const getDistritoName = (id: string): string => {
  return distritos.find(d => d.id === id)?.name || id;
};

// Get technician by ID
export const getTechnicianById = (id: string): Technician | undefined => {
  return technicians.find(t => t.id === id);
};

// Get service by ID
export const getServiceById = (id: string): Service | undefined => {
  return services.find(s => s.id === id);
};

// Get services by technician ID
export const getServicesByTechnicianId = (technicianId: string): Service[] => {
  return services.filter(s => s.tecnico === technicianId);
};

// Get pending services (for assignment)
export const getPendingServices = (): Service[] => {
  return services.filter(s => s.estado === 'Pendiente');
};

// Get active technicians count
export const getActiveTechniciansCount = (): number => {
  return technicians.filter(t => t.estado === 'Activo' || t.estado === 'En Servicio').length;
};

// Get services by status
export const getServicesByStatus = (status: Service['estado']): Service[] => {
  return services.filter(s => s.estado === status);
};

// Get today's completed services
export const getTodayCompletedServices = (): Service[] => {
  const today = new Date().toISOString().split('T')[0];
  return services.filter(s => s.estado === 'Completado' && s.ejecutado_el?.startsWith(today));
};

// Get technicians in field
export const getTechniciansInField = (): Technician[] => {
  return technicians.filter(t => t.estado === 'En Servicio');
};

// Get recent services
export const getRecentServices = (limit: number = 10): Service[] => {
  return [...services]
    .sort((a, b) => new Date(b.solicitado_el).getTime() - new Date(a.solicitado_el).getTime())
    .slice(0, limit);
};

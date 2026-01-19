import { cn } from '@/lib/utils';
import { Service, Technician } from '@/types';

type ServiceStatus = Service['estado'];
type TechnicianStatus = Technician['estado'];
type TechnicianAvailability = Technician['availability'];

interface StatusBadgeProps {
  status: ServiceStatus | TechnicianStatus | TechnicianAvailability | string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const statusStyles: Record<string, string> = {
  // Service statuses
  'Pendiente': 'bg-amber-100 text-amber-800 border-amber-200',
  'Asignado': 'bg-blue-100 text-blue-800 border-blue-200',
  'En Progreso': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'Completado': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Cancelado': 'bg-red-100 text-red-800 border-red-200',
  
  // Technician statuses
  'Activo': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Inactivo': 'bg-gray-100 text-gray-800 border-gray-200',
  'En Servicio': 'bg-blue-100 text-blue-800 border-blue-200',
  'Descanso': 'bg-orange-100 text-orange-800 border-orange-200',
  
  // Availability
  'Disponible': 'bg-emerald-100 text-emerald-800 border-emerald-200',
  'Ocupado': 'bg-amber-100 text-amber-800 border-amber-200',
  'Fuera de Servicio': 'bg-gray-100 text-gray-800 border-gray-200',
};

const sizeStyles = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
  lg: 'text-sm px-3 py-1.5',
  xl: 'text-base px-4 py-2 font-semibold',
};

export function StatusBadge({ status, size = 'md', className }: StatusBadgeProps) {
  const style = statusStyles[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  
  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full border',
        style,
        sizeStyles[size],
        className
      )}
    >
      {status}
    </span>
  );
}

// Estrato badge component
interface EstratoBadgeProps {
  estrato: string;
  className?: string;
}

const estratoStyles: Record<string, string> = {
  '1': 'bg-slate-100 text-slate-800 border-slate-200',
  '2': 'bg-stone-100 text-stone-800 border-stone-200',
  '3': 'bg-zinc-100 text-zinc-800 border-zinc-200',
  '4': 'bg-sky-100 text-sky-800 border-sky-200',
  '5': 'bg-indigo-100 text-indigo-800 border-indigo-200',
  '6': 'bg-violet-100 text-violet-800 border-violet-200',
};

export function EstratoBadge({ estrato, className }: EstratoBadgeProps) {
  const style = estratoStyles[estrato] || 'bg-gray-100 text-gray-800 border-gray-200';
  
  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium rounded-full border px-2 py-0.5',
        style,
        className
      )}
    >
      Estrato {estrato}
    </span>
  );
}

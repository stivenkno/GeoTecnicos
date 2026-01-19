'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

const routeNames: Record<string, string> = {
  dashboard: 'Dashboard',
  technicians: 'Técnicos',
  services: 'Servicios',
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  const breadcrumbs = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/');
    const isLast = index === segments.length - 1;
    
    // Check if segment is an ID (numeric or alphanumeric with numbers)
    const isId = /^[A-Z]*\d+$/.test(segment) || /^\d+$/.test(segment);
    
    let label = routeNames[segment] || segment;
    if (isId) {
      // For IDs, show a shorter label
      if (segments[index - 1] === 'technicians') {
        label = `Técnico ${segment}`;
      } else if (segments[index - 1] === 'services') {
        label = `Servicio #${segment}`;
      }
    }

    return {
      label,
      href,
      isLast,
    };
  });

  if (breadcrumbs.length === 0) return null;

  return (
    <nav className="flex items-center text-sm">
      <Link
        href="/dashboard"
        className="flex items-center text-muted-foreground hover:text-foreground transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      {breadcrumbs.map((crumb, index) => (
        <div key={crumb.href} className="flex items-center">
          <ChevronRight className="h-4 w-4 mx-2 text-muted-foreground/50" />
          {crumb.isLast ? (
            <span className="font-medium text-foreground">{crumb.label}</span>
          ) : (
            <Link
              href={crumb.href}
              className={cn(
                "text-muted-foreground hover:text-foreground transition-colors",
                index === 0 && "hidden sm:inline"
              )}
            >
              {crumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}

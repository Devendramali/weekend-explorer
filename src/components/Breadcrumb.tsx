import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

interface BreadcrumbProps {
  items: { label: string; to?: string }[];
  light?: boolean;
}

export default function Breadcrumb({ items, light = false }: BreadcrumbProps) {
  return (
    <nav className={`flex flex-wrap items-center gap-2 text-sm ${light ? 'text-white/80' : 'text-primary/60'}`}>
      <Link to="/" className={`transition-colors hover:text-accent ${light ? 'hover:text-accent-light' : ''}`}>
        Home
      </Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <span className="opacity-40">/</span>
          {item.to ? (
            <Link
              to={item.to}
              className={`transition-colors hover:text-accent ${light ? 'hover:text-accent-light' : ''}`}
            >
              {item.label}
            </Link>
          ) : (
            <span className={`font-medium ${light ? 'text-white' : 'text-primary'}`}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function LocationPin({ label, light = false }: { label: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm ${light ? 'text-white/80' : 'text-primary/70'}`}>
      <MapPin className="h-4 w-4 text-accent" />
      {label}
    </span>
  );
}

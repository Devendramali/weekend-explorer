import { MapPin } from 'lucide-react';

interface MapViewProps {
  embed: string;
  title?: string;
  className?: string;
}

export default function MapView({ embed, title, className = '' }: MapViewProps) {
  return (
    <div className={`overflow-hidden rounded-3xl border border-primary/10 bg-white ${className}`}>
      <div className="flex items-center gap-2 border-b border-primary/10 px-5 py-3">
        <MapPin className="h-4 w-4 text-accent" />
        <span className="text-sm font-semibold text-primary">{title ?? 'Location'}</span>
      </div>
      <iframe
        title={title ?? 'Map'}
        src={embed}
        className="h-full min-h-[300px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

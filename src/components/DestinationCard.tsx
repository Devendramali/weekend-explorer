import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowUpRight, Route } from 'lucide-react';
import type { Destination } from '@/data/types';

const catColor: Record<string, string> = {
  Forts: 'bg-primary/90 text-white',
  Mountains: 'bg-emerald-800/90 text-white',
  Waterfalls: 'bg-sky-800/90 text-white',
  Beaches: 'bg-amber-700/90 text-white',
  Nature: 'bg-green-700/90 text-white',
  'Road Trips': 'bg-orange-800/90 text-white',
};

export default function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className="card-hover group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl"
    >
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/30 to-transparent" />

      <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
        <span className={`chip ${catColor[destination.category] ?? 'bg-white/90 text-primary'}`}>
          {destination.category}
        </span>
        <span className="chip bg-white/90 text-primary">
          <Star className="h-3 w-3 fill-accent text-accent" />
          {destination.rating.toFixed(1)}
        </span>
      </div>

      <div className="relative p-5">
        <p className="flex items-center gap-1.5 text-sm text-white/80">
          <MapPin className="h-3.5 w-3.5 text-accent-light" /> {destination.state}
        </p>
        <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-white">{destination.name}</h3>
        <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-sm text-white/80">
          <span className="inline-flex items-center gap-1.5">
            <Route className="h-3.5 w-3.5 text-accent-light" />
            {destination.distanceFromPuneKm} km
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-accent-light transition-all group-hover:gap-2">
            Explore <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

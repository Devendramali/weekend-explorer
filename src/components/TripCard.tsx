import { Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, Mountain, IndianRupee, Users } from 'lucide-react';
import type { Trip } from '@/data/types';

const diffColor: Record<string, string> = {
  Easy: 'bg-green-100 text-green-800',
  Moderate: 'bg-amber-100 text-amber-800',
  Challenging: 'bg-orange-100 text-orange-800',
  Expert: 'bg-red-100 text-red-800',
};

export default function TripCard({ trip }: { trip: Trip }) {
  const start = new Date(trip.startDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
  const end = new Date(trip.endDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Link
      to={`/trips/${trip.slug}`}
      className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={trip.image}
          alt={trip.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className={`chip absolute left-4 top-4 ${diffColor[trip.difficulty] ?? 'bg-white/90 text-primary'}`}>
          {trip.difficulty}
        </span>
        <span className="chip absolute right-4 top-4 bg-white/90 text-primary">
          <Calendar className="h-3.5 w-3.5" /> {start} – {end}
        </span>
        <div className="absolute inset-x-4 bottom-4">
          <span className="chip bg-white/15 text-white backdrop-blur-sm">
            <Mountain className="h-3.5 w-3.5" /> {trip.category}
          </span>
          <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-white drop-shadow">
            {trip.name}
          </h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-white/85">
            <MapPin className="h-3.5 w-3.5 text-accent-light" /> {trip.location}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl bg-sand px-2 py-3">
            <Clock className="mx-auto h-4 w-4 text-accent" />
            <p className="mt-1.5 font-semibold text-primary">{trip.durationDays}D</p>
            <p className="text-primary/50">Duration</p>
          </div>
          <div className="rounded-xl bg-sand px-2 py-3">
            <Users className="mx-auto h-4 w-4 text-accent" />
            <p className="mt-1.5 font-semibold text-primary">{trip.spotsLeft}</p>
            <p className="text-primary/50">Spots Left</p>
          </div>
          <div className="rounded-xl bg-sand px-2 py-3">
            <IndianRupee className="mx-auto h-4 w-4 text-accent" />
            <p className="mt-1.5 font-semibold text-primary">
              {(trip.budgetINR / 1000).toFixed(1)}k
            </p>
            <p className="text-primary/50">Per head</p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-primary/10 pt-4">
          <span className="text-sm font-semibold text-primary">
            ₹{trip.budgetINR.toLocaleString('en-IN')}
            <span className="text-xs font-normal text-primary/50"> /person</span>
          </span>
          <span className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors group-hover:text-accent-dark">
            View Details
            <span className="transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

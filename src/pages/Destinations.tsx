import { useMemo, useState } from 'react';
import PageHero from '@/components/PageHero';
import FilterBar from '@/components/FilterBar';
import DestinationCard from '@/components/DestinationCard';
import MapView from '@/components/MapView';
import { EmptyState } from '@/components/Loader';
import { DESTINATIONS } from '@/data';
import type { Category } from '@/data/types';

const CATEGORIES: Category[] = ['Forts', 'Mountains', 'Waterfalls', 'Beaches', 'Nature', 'Road Trips'];
const STATES = ['All', ...Array.from(new Set(DESTINATIONS.map((d) => d.state)))];

// Build a combined Google Maps embed url that pins every destination
const ALL_PIN = `https://www.google.com/maps?q=${DESTINATIONS.map((d) => `${d.coordinates.lat},${d.coordinates.lng}`).join('&q=')}&output=embed`;

export default function Destinations() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');
  const [state, setState] = useState('All');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return DESTINATIONS.filter((d) => {
      const cat = active === 'All' || d.category === active;
      const st = state === 'All' || d.state === state;
      const matches = !q || d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q) || d.category.toLowerCase().includes(q);
      return cat && st && matches;
    });
  }, [query, active, state]);

  return (
    <>
      <PageHero
        eyebrow="Destination Library"
        title="Explore destinations"
        subtitle="A curated discovery library of every place we’ve mapped — searchable, filterable, and pinned on an interactive map."
        image="https://img.magnific.com/premium-photo/vintage-world-map-library-setting-with-wooden-floors-shelves-full-books_547976-7340.jpg"
        crumb={[{ label: 'Destinations' }]}
      />

      <section className="container-x mt-24">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-5">
            <FilterBar
              query={query}
              onQuery={setQuery}
              categories={CATEGORIES}
              active={active}
              onCategory={setActive}
              placeholder="Search destinations…"
            />
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
              {STATES.map((s) => (
                <button
                  key={s}
                  onClick={() => setState(s)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    state === s
                      ? 'bg-accent text-white'
                      : 'border border-primary/15 bg-white text-primary/60 hover:border-accent hover:text-accent'
                  }`}
                >
                  {s === 'All' ? 'All States' : s}
                </button>
              ))}
            </div>
          </div>
          <MapView embed={ALL_PIN} title="All Destinations on Map" className="h-full min-h-[220px]" />
        </div>
      </section>

      <section className="container-x mt-10 pb-24">
        <p className="mb-6 text-sm text-primary/60">
          Showing <span className="font-semibold text-primary">{filtered.length}</span> of {DESTINATIONS.length} destinations
        </p>
        {filtered.length === 0 ? (
          <EmptyState
            title="No destinations found"
            message="Adjust your filters or search to discover more places."
          />
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

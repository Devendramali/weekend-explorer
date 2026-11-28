import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import FilterBar from '@/components/FilterBar';
import { EmptyState } from '@/components/Loader';
import { DESTINATIONS } from '@/data';
import type { Category } from '@/data/types';

const CATEGORIES: Category[] = ['Forts', 'Mountains', 'Waterfalls', 'Beaches', 'Nature', 'Road Trips'];

// pseudo-random masonry span pattern for visual rhythm
const SPAN = ['row-span-2', 'row-span-1', 'row-span-1', 'row-span-2', 'row-span-1', 'row-span-1'];

export default function ExploredPlaces() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');

  const items = useMemo(() => {
    const q = query.toLowerCase().trim();
    return DESTINATIONS.filter((d) => {
      const cat = active === 'All' || d.category === active;
      const matches = !q || d.name.toLowerCase().includes(q) || d.state.toLowerCase().includes(q) || d.category.toLowerCase().includes(q);
      return cat && matches;
    });
  }, [query, active]);

  return (
    <>
      <PageHero
        eyebrow="The Journey So Far"
        title="Explored places"
        subtitle="A growing gallery of every destination we’ve been to — with photos, dates and a full journey write-up for each."
        image="https://img.magnific.com/premium-photo/man-admiring-wall-nature-photography_980225-13632.jpg"
        crumb={[{ label: 'Explored Places' }]}
      />

      <section className="container-x mt-12">
        <FilterBar
          query={query}
          onQuery={setQuery}
          categories={CATEGORIES}
          active={active}
          onCategory={setActive}
          placeholder="Search by name, state or category…"
        />
      </section>

      <section className="container-x mt-10 pb-24">
        <p className="mb-6 text-sm text-primary/60">
          Showing <span className="font-semibold text-primary">{items.length}</span> of {DESTINATIONS.length} explored places
        </p>

        {items.length === 0 ? (
          <EmptyState
            title="No places match your search"
            message="Try another keyword or clear the filters to see the full gallery."
          />
        ) : (
          <div className="grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((d, i) => {
              const date = d.visitedDate
                ? new Date(d.visitedDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
                : '';
              return (
                <Link
                  key={d.slug}
                  to={`/destinations/${d.slug}`}
                  className={`card-hover group relative flex flex-col justify-end overflow-hidden rounded-3xl ${SPAN[i % SPAN.length]}`}
                >
                  <img
                    src={d.image}
                    alt={d.name}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent" />
                  <div className="relative p-5">
                    <span className="chip bg-white/90 text-primary">{d.category}</span>
                    <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-white">{d.name}</h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-white/75">
                      <MapPin className="h-3 w-3 text-accent-light" /> {d.state}
                    </p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-xs text-white/70">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3 w-3" /> {date}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-accent-light transition-all group-hover:gap-2">
                        View Journey <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}

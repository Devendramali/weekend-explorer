import { useMemo, useState } from 'react';
import PageHero from '@/components/PageHero';
import FilterBar from '@/components/FilterBar';
import TripCard from '@/components/TripCard';
import { EmptyState } from '@/components/Loader';
import { TRIPS } from '@/data';
import type { Category } from '@/data/types';

const CATEGORIES: Category[] = ['Mountains', 'Forts', 'Waterfalls', 'Beaches', 'Nature', 'Road Trips'];

export default function Trips() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return TRIPS.filter((t) => {
      const matchesCat = active === 'All' || t.category === active;
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.state.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, active]);

  return (
    <>
      <PageHero
        eyebrow="Upcoming Adventures"
        title="Trips that fill your weekends"
        subtitle="Every adventure runs in small groups with local guides, honest budgets and zero filler. Find your next one below."
        image="https://img.magnific.com/premium-photo/hikers-traverse-sunlit-rocky-creek-bed-lush-forest-gorge_1164361-8713.jpg"
        crumb={[{ label: 'Upcoming Trips' }]}
      />

      <section className="container-x mt-24">
        <FilterBar
          query={query}
          onQuery={setQuery}
          categories={CATEGORIES}
          active={active}
          onCategory={setActive}
          placeholder="Search trips by name, location or category…"
        />
      </section>

      <section className="container-x mt-10 pb-24">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-primary/60">
            Showing <span className="font-semibold text-primary">{filtered.length}</span> of {TRIPS.length} trips
          </p>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No trips match your search"
            message="Try a different keyword or clear the filters to see all upcoming adventures."
          />
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((t) => (
              <TripCard key={t.slug} trip={t} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

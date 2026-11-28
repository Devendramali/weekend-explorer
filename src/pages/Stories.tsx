import { useMemo, useState } from 'react';
import PageHero from '@/components/PageHero';
import FilterBar from '@/components/FilterBar';
import StoryCard from '@/components/StoryCard';
import { EmptyState } from '@/components/Loader';
import { STORIES } from '@/data';
import type { Category } from '@/data/types';

const CATEGORIES: Category[] = ['Mountains', 'Forts', 'Waterfalls', 'Beaches', 'Nature', 'Road Trips'];

export default function Stories() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState('All');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return STORIES.filter((s) => {
      const cat = active === 'All' || s.category === active;
      const matches = !q || s.title.toLowerCase().includes(q) || s.location.toLowerCase().includes(q) || s.category.toLowerCase().includes(q);
      return cat && matches;
    });
  }, [query, active]);

  const featured = STORIES[0];

  return (
    <>
      <PageHero
        eyebrow="From The Trail"
        title="Travel stories"
        subtitle="Long-form notes from the road — written by the people who led the trip, shot the photos and lived the weather."
        image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2400&q=80"
        crumb={[{ label: 'Travel Stories' }]}
      />

      <section className="container-x mt-24">
        <StoryCard story={featured} featured />
      </section>

      <section className="container-x mt-16">
        <FilterBar
          query={query}
          onQuery={setQuery}
          categories={CATEGORIES}
          active={active}
          onCategory={setActive}
          placeholder="Search stories by title, location or category…"
        />
      </section>

      <section className="container-x mt-10 pb-24">
        <p className="mb-6 text-sm text-primary/60">
          Showing <span className="font-semibold text-primary">{filtered.length}</span> of {STORIES.length} stories
        </p>
        {filtered.length === 0 ? (
          <EmptyState title="No stories found" message="Try a different search or clear the filters." />
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}

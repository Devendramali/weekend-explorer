import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import type { Story } from '@/data/types';

export default function StoryCard({ story, featured = false }: { story: Story; featured?: boolean }) {
  const date = new Date(story.date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  if (featured) {
    return (
      <Link
        to={`/stories/${story.slug}`}
        className="card-hover group relative grid overflow-hidden rounded-3xl md:grid-cols-2"
      >
        <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
          <img
            src={story.cover}
            alt={story.title}
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent md:bg-gradient-to-r" />
        </div>
        <div className="flex flex-col justify-center gap-4 bg-primary-dark p-8 text-white sm:p-10">
          <span className="section-eyebrow !text-accent-light">
            <span className="h-px w-6 bg-accent-light" /> Featured Story
          </span>
          <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">{story.title}</h3>
          <p className="text-white/70">{story.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/60">
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {date}</span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {story.readMins} min read</span>
            <span className="inline-flex items-center gap-1.5">· {story.location}</span>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-light transition-all group-hover:gap-3">
            Read the full story <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/stories/${story.slug}`}
      className="card-hover group flex flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={story.cover}
          alt={story.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        <span className="chip absolute left-4 top-4 bg-white/90 text-primary">{story.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-primary/50">
          <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {date}</span>
          <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {story.readMins} min</span>
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-primary-dark transition-colors group-hover:text-accent">
          {story.title}
        </h3>
        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-primary/65">{story.excerpt}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-all group-hover:gap-2.5">
          Read More <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

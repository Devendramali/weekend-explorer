import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Calendar, Clock, MapPin, Lightbulb, ArrowLeft, ArrowRight,
  Share2, Facebook, Twitter, Instagram, Link2,
} from 'lucide-react';
import { STORIES } from '@/data';
import StoryCard from '@/components/StoryCard';
import Breadcrumb from '@/components/Breadcrumb';
import { CtaStrip } from '@/components/PageHero';

export default function StoryDetails() {
  const { slug } = useParams();
  const story = STORIES.find((s) => s.slug === slug);

  if (!story) return <Navigate to="/stories" replace />;

  const related = STORIES.filter((s) => s.slug !== story.slug && s.category === story.category).slice(0, 3);
  const fillers = related.length < 3 ? STORIES.filter((s) => s.slug !== story.slug && !related.includes(s)).slice(0, 3 - related.length) : [];
  const finalRelated = [...related, ...fillers];

  const date = new Date(story.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      {/* Cover */}
      <section className="relative flex min-h-[62vh] items-end overflow-hidden pt-28">
        <img src={story.cover} alt={story.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/55 to-primary-dark/20" />
        <div className="container-x relative z-10 py-14">
          <Breadcrumb items={[{ label: 'Travel Stories', to: '/stories' }, { label: story.title }]} light />
          <div className="mt-6 max-w-3xl">
            <span className="chip bg-white/90 text-primary">{story.category}</span>
            <h1 className="mt-4 text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {story.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-white/80">
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-accent-light" /> {story.location}, {story.state}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> {date}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" /> {story.readMins} min read</span>
              <span className="text-white/60">· By {story.author}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article */}
      <article className="container-x mt-16 grid gap-12 lg:grid-cols-[1.7fr_1fr]">
        <div className="max-w-2xl">
          <p className="border-l-2 border-accent pl-5 font-display text-xl font-medium leading-relaxed text-primary-dark">
            {story.excerpt}
          </p>
          <div className="mt-8 space-y-6">
            {story.body.map((p, i) => (
              <p key={i} className="text-base leading-[1.85] text-primary/80">
                {i === 1 ? (
                  <>
                    <span className="float-left mr-3 mt-1 font-display text-6xl font-semibold leading-[0.8] text-accent">
                      {p.charAt(0)}
                    </span>
                    {p.slice(1)}
                  </>
                ) : (
                  p
                )}
              </p>
            ))}
          </div>

          {/* Gallery */}
          <h3 className="mt-14 font-display text-2xl font-semibold text-primary-dark">From the gallery</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {story.gallery.map((g, i) => (
              <div key={i} className={`overflow-hidden rounded-2xl ${i === 0 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-square'}`}>
                <img src={g} alt={`${story.title} ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
            ))}
          </div>

          {/* Tips */}
          <div className="mt-14 rounded-3xl border border-amber-200 bg-amber-50 p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-amber-900">
              <Lightbulb className="h-5 w-5" /> Travel tips from this story
            </h3>
            <ul className="mt-4 space-y-2.5">
              {story.tips.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm text-amber-900">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" /> {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Share */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-primary/10 pt-6">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <Share2 className="h-4 w-4 text-accent" /> Share this story
            </span>
            <div className="flex items-center gap-2">
              {[Facebook, Twitter, Instagram, Link2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/15 text-primary/70 transition-all hover:border-accent hover:bg-accent hover:text-white"
                  aria-label="Share"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-primary/10 bg-white p-6">
            <h4 className="font-display text-lg font-semibold text-primary-dark">Story details</h4>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <dt className="text-primary/55">Location</dt>
                <dd className="font-medium text-primary">{story.location}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-primary/55">Category</dt>
                <dd className="font-medium text-primary">{story.category}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-primary/55">Published</dt>
                <dd className="font-medium text-primary">{date}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-primary/55">Read time</dt>
                <dd className="font-medium text-primary">{story.readMins} min</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-primary/55">Author</dt>
                <dd className="font-medium text-primary">{story.author}</dd>
              </div>
            </dl>
            <Link to="/stories" className="btn-ghost mt-6 w-full"><ArrowLeft className="h-4 w-4" /> All stories</Link>
          </div>
        </aside>
      </article>

      {/* Related */}
      <section className="container-x mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-primary-dark">Related stories</h2>
          <Link to="/stories" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {finalRelated.map((s) => (
            <StoryCard key={s.slug} story={s} />
          ))}
        </div>
      </section>

      <div className="mt-24 mb-24">
        <CtaStrip
          title="Have a story of your own?"
          text="Join one of our trips and write about it for the journal — we feature the best entries every season."
          primary={{ label: 'Browse Trips', to: '/trips' }}
          secondary={{ label: 'Get In Touch', to: '/contact' }}
        />
      </div>
    </>
  );
}

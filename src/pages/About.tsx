import { Link } from 'react-router-dom';
import { Compass, Heart, Mountain, Users, Instagram, Youtube, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { CtaStrip } from '@/components/PageHero';
import { STATS, DESTINATIONS } from '@/data';

const PHILOSOPHY = [
  {
    icon: Heart,
    title: 'Why we explore',
    text: 'Because weekends are the only time most of us get, and they are too precious to spend in traffic. We turn two days into something worth remembering.',
  },
  {
    icon: Mountain,
    title: 'How we travel',
    text: 'Small groups, local guides, honest budgets. No buses of forty, no hidden costs, no rushed photo stops. The slow kind of travel that lets a place land.',
  },
  {
    icon: Compass,
    title: 'Where we go',
    text: 'The Sahyadris and the Konkan coast, mostly — forts, waterfalls, beaches and forest. Places close enough to reach, far enough to feel away.',
  },
];

const GALLERY = DESTINATIONS.slice(0, 8).map((d) => ({ src: d.image, name: d.name }));

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="About Weekend Explorer"
        subtitle="A Pune-based travel community that turns weekends into expeditions — and strangers into trail friends."
        image="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=2400&q=80"
        crumb={[{ label: 'About' }]}
      />

      {/* Story */}
      <section className="container-x mt-20 grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="section-eyebrow">
            <span className="h-px w-6 bg-accent" /> How it began
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-primary-dark sm:text-4xl">
            From five friends to a thousand explorers.
          </h2>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-primary/75">
            <p>
              Weekend Explorer started in 2019 with five friends, one borrowed car, and a sunrise
              trek up Sinhagad that nobody was quite fit enough for. We reached the top anyway, ate
              kanda bhaji at the summit, and decided this was a thing we should do more often.
            </p>
            <p>
              Seven years later, we’ve run 128 trips across Maharashtra — kayaking expeditions on
              the Shivsagar, monsoon treks in the Sahyadris, road trips down the Konkan coast — and
              welcomed over 1,800 explorers along the way. The mission hasn’t changed: make the kind
              of weekend we’d want for ourselves, and let others come along.
            </p>
          </div>
          <Link to="/trips" className="btn-primary mt-8">
            See upcoming trips <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {GALLERY.slice(3, 7).map((g, i) => (
            <div key={i} className={`overflow-hidden rounded-3xl ${i % 2 ? 'aspect-[4/4] mt-8' : 'aspect-[4/4]'}`}>
              <img src={g.src} alt={g.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="container-x mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">
            <span className="h-px w-6 bg-accent" /> Travel Philosophy
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold text-primary-dark sm:text-4xl">
            What we believe about travel
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PHILOSOPHY.map((p) => (
            <div key={p.title} className="card-hover rounded-3xl border border-primary/10 bg-white p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-accent">
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold text-primary-dark">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary/70">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="container-x mt-24">
        <div className="rounded-[2rem] bg-primary-dark px-8 py-14 text-center text-white sm:px-12">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Seven years on the trail</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/65">A few numbers that tell the story so far.</p>
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl font-semibold text-accent-light sm:text-5xl">
                  {s.value.toLocaleString('en-IN')}<span>{s.suffix}</span>
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest2 text-white/55">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="container-x mt-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow justify-center">
            <span className="h-px w-6 bg-accent" /> Travel Gallery
          </span>
          <h2 className="mt-5 font-display text-3xl font-semibold text-primary-dark sm:text-4xl">
            Moments from the road
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <div key={i} className={`overflow-hidden rounded-3xl ${i % 3 === 0 ? 'aspect-[4/4]' : 'aspect-square'}`}>
              <img src={g.src} alt={g.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
            </div>
          ))}
        </div>
      </section>

      {/* Social */}
      <section className="container-x mt-24 grid gap-6 lg:grid-cols-2">
        {[
         {
            tag: 'Instagram',
            handle: '@weekend_explorer__',
            desc: 'Daily frames from the Sahyadris and the Konkan coast.',
            icon: Instagram,
            img: 'https://www.mypunepulse.com/wp-content/uploads/2025/05/konkan-coast.jpg',
            cta: 'Follow on Instagram',
            href: 'https://www.instagram.com/weekend_explorer__/',
          },
          {
            tag: 'YouTube',
            handle: 'Weekend_Explorer',
            desc: 'Cinematic trip films, route guides and gear reviews.',
            icon: Youtube,
            img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
            cta: 'Subscribe on YouTube',
            href: 'https://www.youtube.com/@Weekend_Explorer',
          },
        ].map((s) => (
          <a key={s.tag} href={s.href} className="card-hover group relative flex aspect-[16/9] items-end overflow-hidden rounded-3xl">
            <img src={s.img} alt={s.tag} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 to-transparent" />
            <div className="relative p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white"><s.icon className="h-5 w-5" /></span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-white">{s.handle}</h3>
              <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-accent-light transition-all group-hover:gap-3">{s.cta} <ArrowRight className="h-4 w-4" /></span>
            </div>
          </a>
        ))}
      </section>

      <div className="mt-24 mb-24">
        <CtaStrip
          title="Come explore with us"
          text="Whether it’s your first trek or your fiftieth, there’s a weekend here with your name on it."
          primary={{ label: 'Browse Trips', to: '/trips' }}
          secondary={{ label: 'Say Hello', to: '/contact' }}
        />
      </div>
    </>
  );
}

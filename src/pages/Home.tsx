import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Instagram, Youtube, Compass } from 'lucide-react';
import { TRIPS, DESTINATIONS, STORIES, CATEGORIES, STATS } from '@/data';
import SectionHeading from '@/components/SectionHeading';
import TripCard from '@/components/TripCard';
import DestinationCard from '@/components/DestinationCard';
import StoryCard from '@/components/StoryCard';
import { CtaStrip } from '@/components/PageHero';
import TravelFinder from '@/components/TravelFinder';

const HERO_IMG =
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2400&q=80';

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img
        src={HERO_IMG}
        alt="Cinematic mountain landscape"
        className="absolute inset-0 h-full w-full animate-slowZoom object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/70 via-primary-dark/30 to-primary-dark/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/60 to-transparent" />

      <div className="container-x relative z-10 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <span className="section-eyebrow !text-accent-light">
            <span className="h-px w-8 bg-accent-light" />
            Weekend Explorer · Sahyadris & Konkan
          </span>
          <h1 className="mt-6 text-balance font-display text-5xl font-semibold leading-[1.05] text-white drop-shadow-sm sm:text-6xl lg:text-7xl">
            Explore More. Travel Further. Live Freely.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            We curate cinematic weekend adventures across the Western Ghats and the Konkan coast —
            small groups, local guides, and the slow kind of travel that stays with you long after
            you’re home.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/trips" className="btn-primary">
              Browse Upcoming Trips <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/explored-places" className="btn-outline">
              <Play className="h-4 w-4" /> See Where We’ve Been
            </Link>
          </div>
        </motion.div>

        {/* scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 lg:flex"
        >
          <span className="text-[10px] uppercase tracking-widest2">Scroll</span>
          <span className="h-12 w-px animate-pulse bg-white/40" />
        </motion.div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="container-x -mt-16 relative z-20">
      <div className="grid items-center gap-10 rounded-[2rem] border border-primary/10 bg-white p-8 shadow-xl shadow-primary/5 sm:p-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <span className="section-eyebrow">
            <span className="h-px w-6 bg-accent" /> Who We Are
          </span>
          <h2 className="mt-5 max-w-2xl text-balance font-display text-3xl font-semibold leading-tight text-primary-dark sm:text-4xl">
            A travel community built for people who run out of weekends.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary/70">
            Weekend Explorer began as a group of friends chasing sunrises from Pune. Today we design
            and run small-group adventures across Maharashtra — treks, beach trails, kayaking
            expeditions and road trips — with local guides, honest budgets, and zero filler. Every
            trip is a story; every destination, a return ticket.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Link to="/about" className="btn-ghost">Our Story</Link>
            <Link to="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark">
              Explore destinations <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white p-6 text-center">
              <p className="font-display text-3xl font-semibold text-primary-dark sm:text-4xl">
                {s.value.toLocaleString('en-IN')}
                <span className="text-accent">{s.suffix}</span>
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest2 text-primary/55">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedTrips() {
  const trips = TRIPS.slice(0, 3);
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Upcoming Adventures"
        title="Featured upcoming trips"
        subtitle="Hand-picked expeditions with open spots. Small groups, all-inclusive budgets, local guides."
        link={{ to: '/trips', label: 'See all trips' }}
      />
      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {trips.map((t) => (
          <TripCard key={t.slug} trip={t} />
        ))}
      </div>
    </section>
  );
}

function RecentDestinations() {
  const items = DESTINATIONS.slice(0, 4);
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Recently Explored"
        title="Places we just came back from"
        subtitle="Fresh notes, photos and route details from our latest expeditions."
        link={{ to: '/explored-places', label: 'All explored places' }}
      />
      <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((d) => (
          <DestinationCard key={d.slug} destination={d} />
        ))}
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="Travel Categories"
        title="Choose your kind of weekend"
        subtitle="From stonewalled forts to salt-air beaches — find the adventure that fits your mood."
        align="center"
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((c) => (
          <Link
            key={c.name}
            to="/destinations"
            className="card-hover group relative flex aspect-[16/10] items-end overflow-hidden rounded-3xl"
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent" />
            <div className="relative w-full p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">{c.name}</h3>
                  <p className="mt-1 text-sm text-white/70">{c.blurb}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-all group-hover:bg-accent">
                  <Compass className="h-5 w-5" />
                </span>
              </div>
              <span className="mt-4 block text-xs uppercase tracking-widest2 text-accent-light">
                {c.count} destinations
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function FeaturedStories() {
  const stories = STORIES.slice(0, 3);
  return (
    <section className="container-x mt-24">
      <SectionHeading
        eyebrow="From The Trail"
        title="Featured travel stories"
        subtitle="Long-form notes from the road — written by the people who led the trip."
        link={{ to: '/stories', label: 'Read all stories' }}
      />
      <div className="mt-10 grid gap-7 lg:grid-cols-3">
        {stories.map((s) => (
          <StoryCard key={s.slug} story={s} />
        ))}
      </div>
    </section>
  );
}

function SocialSection() {
  return (
    <section className="container-x mt-24">
      <div className="grid gap-6 lg:grid-cols-2">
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
          <a
            key={s.tag}
            href={s.href}
            className="card-hover group relative flex aspect-[16/10] items-end overflow-hidden rounded-3xl"
          >
            <img src={s.img} alt={s.tag} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/30 to-transparent" />
            <div className="relative p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
                <s.icon className="h-6 w-6" />
              </span>
              <p className="mt-4 text-xs uppercase tracking-widest2 text-accent-light">{s.tag}</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-white">{s.handle}</h3>
              <p className="mt-2 max-w-sm text-sm text-white/70">{s.desc}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition-all group-hover:gap-3">
                {s.cta} <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="container-x mt-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-sand-dark/60 bg-grain px-8 py-14 text-center sm:px-12 sm:py-20">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative mx-auto max-w-2xl">
          <span className="section-eyebrow justify-center">
            <span className="h-px w-6 bg-accent" /> Travel Updates
          </span>
          <h2 className="mt-5 text-balance font-display text-3xl font-semibold text-primary-dark sm:text-4xl">
            New trips and stories, once a month. No noise.
          </h2>
          <p className="mt-4 text-primary/70">
            Join 1,800+ explorers who get our curated newsletter — early trip alerts, route notes and
            a featured story in every edition.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="Your email address"
              className="input-field !rounded-full"
            />
            <button type="submit" className="btn-primary shrink-0">Subscribe</button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <TravelFinder />
      <FeaturedTrips />
      <RecentDestinations />
      <Categories />
      <FeaturedStories />
      <SocialSection />
      <Newsletter />
      <div className="mt-24 mb-24">
        <CtaStrip
          title="Ready for your next weekend?"
          text="Spots are limited on every trip we run. Lock yours in and let us handle the rest."
          primary={{ label: 'Browse Trips', to: '/trips' }}
          secondary={{ label: 'Talk to Us', to: '/contact' }}
        />
      </div>
    </>
  );
}

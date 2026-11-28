import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calendar, Clock, Mountain, IndianRupee, Users, MapPin, CheckCircle2,
  AlertTriangle, Backpack, Info, ArrowLeft, ArrowRight, Phone,
} from 'lucide-react';
import { TRIPS } from '@/data';
import TripCard from '@/components/TripCard';
import MapView from '@/components/MapView';
import Breadcrumb from '@/components/Breadcrumb';
import { CtaStrip } from '@/components/PageHero';

const diffColor: Record<string, string> = {
  Easy: 'bg-green-100 text-green-800',
  Moderate: 'bg-amber-100 text-amber-800',
  Challenging: 'bg-orange-100 text-orange-800',
  Expert: 'bg-red-100 text-red-800',
};

export default function TripDetails() {
  const { slug } = useParams();
  const trip = TRIPS.find((t) => t.slug === slug);

  if (!trip) return <Navigate to="/trips" replace />;

  const related = TRIPS.filter((t) => t.slug !== trip.slug && t.category === trip.category).slice(0, 3);
  const fillers = related.length < 3 ? TRIPS.filter((t) => t.slug !== trip.slug && !related.includes(t)).slice(0, 3 - related.length) : [];
  const finalRelated = [...related, ...fillers];

  const start = new Date(trip.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const end = new Date(trip.endDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  return (
    <>
      {/* Banner */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-28">
        <img src={trip.image} alt={trip.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/55 to-primary-dark/25" />
        <div className="container-x relative z-10 py-14">
          <Breadcrumb items={[{ label: 'Upcoming Trips', to: '/trips' }, { label: trip.name }]} light />
          <div className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`chip ${diffColor[trip.difficulty]}`}>{trip.difficulty}</span>
              <span className="chip bg-white/15 text-white backdrop-blur-sm">
                <Mountain className="h-3.5 w-3.5" /> {trip.category}
              </span>
              <span className="chip bg-white/15 text-white backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" /> {trip.location}
              </span>
            </div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-5 text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl"
            >
              {trip.name}
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Quick stats strip */}
      <section className="container-x -mt-10 relative z-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10 sm:grid-cols-4">
          {[
            { icon: Calendar, label: 'Dates', value: `${start} – ${end}` },
            { icon: Clock, label: 'Duration', value: `${trip.durationDays} days` },
            { icon: Users, label: 'Spots Left', value: `${trip.spotsLeft} of ${trip.groupSize}` },
            { icon: IndianRupee, label: 'Per Person', value: `₹${trip.budgetINR.toLocaleString('en-IN')}` },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-3 bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand text-accent">
                <s.icon className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-widest2 text-primary/50">{s.label}</p>
                <p className="truncate font-semibold text-primary-dark">{s.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Body grid */}
      <section className="container-x mt-16 grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-14">
          {/* Overview */}
          <Block title="Trip Overview">
            <p className="text-base leading-relaxed text-primary/75">{trip.overview}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {trip.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2.5 rounded-xl bg-sand/60 px-4 py-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span className="text-sm text-primary/80">{h}</span>
                </div>
              ))}
            </div>
          </Block>

          {/* Gallery */}
          <Block title="Gallery">
            <div className="grid gap-3 sm:grid-cols-3">
              {trip.gallery.map((g, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-2xl">
                  <img src={g} alt={`${trip.name} ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
              ))}
            </div>
          </Block>

          {/* Itinerary */}
          <Block title="Day-by-day Itinerary">
            <ol className="relative space-y-6 border-l-2 border-accent/30 pl-6">
              {trip.itinerary.map((d) => (
                <li key={d.day} className="relative">
                  <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full border-2 border-accent bg-white text-xs font-bold text-accent">
                    {d.day}
                  </span>
                  <h4 className="font-display text-lg font-semibold text-primary-dark">Day {d.day}: {d.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-primary/70">{d.description}</p>
                </li>
              ))}
            </ol>
          </Block>

          {/* Things to carry */}
          <Block title="Things to Carry" icon={<Backpack className="h-5 w-5 text-accent" />}>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {trip.carry.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-sm text-primary/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" /> {c}
                </li>
              ))}
            </ul>
          </Block>

          {/* Important instructions */}
          <Block title="Important Instructions" icon={<Info className="h-5 w-5 text-accent" />}>
            <ul className="space-y-3">
              {trip.instructions.map((c) => (
                <li key={c} className="flex items-start gap-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" /> {c}
                </li>
              ))}
            </ul>
          </Block>
        </div>

        {/* Sticky sidebar */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-lg shadow-primary/5">
            <div className="bg-primary-dark p-6 text-white">
              <p className="text-xs uppercase tracking-widest2 text-accent-light">Per Person</p>
              <p className="mt-1 font-display text-3xl font-semibold">₹{trip.budgetINR.toLocaleString('en-IN')}</p>
              <p className="mt-1 text-sm text-white/60">All-inclusive · transport, stay, meals</p>
            </div>
            <div className="space-y-3 p-6">
              {[
                { icon: Calendar, label: start + ' – ' + end },
                { icon: Clock, label: `${trip.durationDays} days, ${trip.difficulty}` },
                { icon: Users, label: `${trip.spotsLeft} spots left of ${trip.groupSize}` },
                { icon: MapPin, label: trip.location },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-3 text-sm text-primary/80">
                  <row.icon className="h-4 w-4 text-accent" /> {row.label}
                </div>
              ))}
              <Link to="/contact" className="btn-primary mt-3 w-full">
                <Phone className="h-4 w-4" /> Join This Trip
              </Link>
              <Link to="/trips" className="btn-ghost w-full">
                <ArrowLeft className="h-4 w-4" /> Back to all trips
              </Link>
            </div>
          </div>

          <div className="mt-6">
            <MapView embed={trip.mapEmbed} title="Meeting Point & Route" className="h-[320px]" />
          </div>
        </aside>
      </section>

      {/* Related */}
      <section className="container-x mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-primary-dark">Related trips</h2>
          <Link to="/trips" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {finalRelated.map((t) => (
            <TripCard key={t.slug} trip={t} />
          ))}
        </div>
      </section>

      <div className="mt-24 mb-24">
        <CtaStrip
          title={`Only ${trip.spotsLeft} spots left on this trip`}
          text="Send us a message and we’ll help you sign up, plan your travel and prep your gear."
          primary={{ label: 'Join This Trip', to: '/contact' }}
          secondary={{ label: 'Browse Other Trips', to: '/trips' }}
        />
      </div>
    </>
  );
}

function Block({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-primary-dark">
        {icon} {title}
      </h3>
      <div className="mt-5">{children}</div>
    </div>
  );
}

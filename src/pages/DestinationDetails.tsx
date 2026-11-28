import { useParams, Link, Navigate } from 'react-router-dom';
import {
  MapPin, Star, Calendar, Route, Clock, IndianRupee, Compass,
  Lightbulb, Landmark, ArrowRight, ArrowLeft,
} from 'lucide-react';
import { DESTINATIONS } from '@/data';
import Breadcrumb from '@/components/Breadcrumb';
import MapView from '@/components/MapView';
import DestinationCard from '@/components/DestinationCard';
import { CtaStrip } from '@/components/PageHero';

export default function DestinationDetails() {
  const { slug } = useParams();
  const dest = DESTINATIONS.find((d) => d.slug === slug);

  if (!dest) return <Navigate to="/destinations" replace />;

  const related = DESTINATIONS.filter((d) => d.slug !== dest.slug && d.category === dest.category).slice(0, 4);
  const fillers = related.length < 4 ? DESTINATIONS.filter((d) => d.slug !== dest.slug && !related.includes(d)).slice(0, 4 - related.length) : [];
  const finalRelated = [...related, ...fillers];

  const visited = dest.visitedDate
    ? new Date(dest.visitedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
    : null;

  return (
    <>
      {/* Cover */}
      <section className="relative flex min-h-[68vh] items-end overflow-hidden pt-28">
        <img src={dest.image} alt={dest.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/55 to-primary-dark/25" />
        <div className="container-x relative z-10 py-14">
          <Breadcrumb items={[{ label: 'Destinations', to: '/destinations' }, { label: dest.name }]} light />
          <div className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip bg-white/90 text-primary">{dest.category}</span>
              <span className="chip bg-white/15 text-white backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 fill-accent text-accent" /> {dest.rating.toFixed(1)}
              </span>
              <span className="chip bg-white/15 text-white backdrop-blur-sm">
                <MapPin className="h-3.5 w-3.5" /> {dest.state}
              </span>
            </div>
            <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {dest.name}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">{dest.overview}</p>
          </div>
        </div>
      </section>

      {/* Fact strip */}
      <section className="container-x -mt-10 relative z-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-primary/10 bg-primary/10 sm:grid-cols-4">
          {[
            { icon: Route, label: 'From Pune', value: `${dest.distanceFromPuneKm} km` },
            { icon: Clock, label: 'Travel Time', value: `${dest.travelTimeHours} hrs` },
            { icon: IndianRupee, label: 'Budget / head', value: `₹${dest.budgetINR.toLocaleString('en-IN')}` },
            { icon: Calendar, label: 'Best Time', value: dest.bestTime.split('—')[0].trim() },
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
          <Block title="Destination Overview">
            <p className="text-base leading-relaxed text-primary/75">{dest.overview}</p>
          </Block>

          {/* Gallery */}
          <Block title="Image Gallery">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl sm:col-span-2">
                <img src={dest.gallery[0]} alt={`${dest.name} 1`} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
              </div>
              {dest.gallery.slice(1).map((g, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-2xl">
                  <img src={g} alt={`${dest.name} ${i + 2}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
              ))}
            </div>
          </Block>

          {/* Things to explore */}
          <Block title="Things to Explore" icon={<Compass className="h-5 w-5 text-accent" />}>
            <div className="grid gap-3 sm:grid-cols-2">
              {dest.thingsToExplore.map((t) => (
                <div key={t} className="flex items-start gap-2.5 rounded-xl bg-sand/60 px-4 py-3 text-sm text-primary/80">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" /> {t}
                </div>
              ))}
            </div>
          </Block>

          {/* Travel tips */}
          <Block title="Travel Tips" icon={<Lightbulb className="h-5 w-5 text-accent" />}>
            <ul className="space-y-3">
              {dest.travelTips.map((t) => (
                <li key={t} className="flex items-start gap-3 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" /> {t}
                </li>
              ))}
            </ul>
          </Block>

          {/* Nearby */}
          <Block title="Nearby Attractions" icon={<Landmark className="h-5 w-5 text-accent" />}>
            <div className="flex flex-wrap gap-2.5">
              {dest.nearby.map((n) => (
                <span key={n} className="chip border border-primary/15 bg-white text-primary/80">
                  <MapPin className="h-3.5 w-3.5 text-accent" /> {n}
                </span>
              ))}
            </div>
          </Block>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-lg shadow-primary/5">
            <div className="bg-primary-dark p-6 text-white">
              <p className="text-xs uppercase tracking-widest2 text-accent-light">Quick Facts</p>
              <h3 className="mt-1 font-display text-2xl font-semibold">{dest.name}</h3>
              <p className="mt-1 text-sm text-white/60">{dest.state}{visited ? ` · Visited ${visited}` : ''}</p>
            </div>
            <dl className="divide-y divide-primary/10 px-6">
              {[
                { label: 'Best time to visit', value: dest.bestTime },
                { label: 'How to reach', value: dest.howToReach },
                { label: 'Distance from Pune', value: `${dest.distanceFromPuneKm} km` },
                { label: 'Est. travel time', value: `${dest.travelTimeHours} hours` },
                { label: 'Estimated budget', value: `₹${dest.budgetINR.toLocaleString('en-IN')} per head` },
              ].map((row) => (
                <div key={row.label} className="py-4">
                  <dt className="text-xs uppercase tracking-widest2 text-primary/50">{row.label}</dt>
                  <dd className="mt-1 text-sm text-primary/85">{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="p-6 pt-2">
              <Link to="/trips" className="btn-primary w-full">Find trips here <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/destinations" className="btn-ghost mt-3 w-full"><ArrowLeft className="h-4 w-4" /> All destinations</Link>
            </div>
          </div>

          <MapView embed={dest.mapEmbed} title="Location on Map" className="h-[320px]" />
        </aside>
      </section>

      {/* Related */}
      <section className="container-x mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-primary-dark">Related destinations</h2>
          <Link to="/destinations" className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {finalRelated.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>

      <div className="mt-24 mb-24">
        <CtaStrip
          title={`Want to visit ${dest.name}?`}
          text="We run guided trips to this region through the year. Check what’s coming up or plan a custom one with us."
          primary={{ label: 'See Upcoming Trips', to: '/trips' }}
          secondary={{ label: 'Plan With Us', to: '/contact' }}
        />
      </div>
    </>
  );
}

function Block({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-primary-dark">{icon} {title}</h3>
      <div className="mt-5">{children}</div>
    </div>
  );
}

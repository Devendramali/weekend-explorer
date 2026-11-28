import { Link } from 'react-router-dom';
import { Compass, Instagram, Youtube, Mail, MapPin, ArrowRight } from 'lucide-react';

const QUICK = [
  { label: 'Home', to: '/' },
  { label: 'Upcoming Trips', to: '/trips' },
  { label: 'Explored Places', to: '/explored-places' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Travel Stories', to: '/stories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

const POPULAR = [
  'Sinhagad Fort',
  'Kaas Plateau',
  'Ganpatipule Beach',
  'Thoseghar Waterfalls',
  'Tapola Lake',
  'Raigad Fort',
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function Footer() {
  return (
    <footer className="relative bg-primary-dark text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 text-accent">
              <Compass className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-lg font-semibold">Weekend Explorer</span>
              <span className="text-[10px] uppercase tracking-widest2 text-accent-light">Travel · Adventure</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Curated weekend adventures across the Sahyadris and the Konkan coast. Small groups,
            local guides, and the slow kind of travel that stays with you.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: Instagram, label: 'Instagram',link:"https://www.instagram.com/weekend_explorer__/" },
              { icon: Youtube, label: 'YouTube' ,link:"https://www.youtube.com/@Weekend_Explorer" },
              { icon: Mail, label: 'Email',link:"" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.link}
                target='_blank'
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <s.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-base font-semibold text-white">Quick Links</h4>
          <ul className="mt-5 space-y-3">
            {QUICK.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-accent-light"
                >
                  <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular destinations */}
        <div>
          <h4 className="font-display text-base font-semibold text-white">Popular Destinations</h4>
          <ul className="mt-5 space-y-3">
            {POPULAR.map((d) => (
              <li key={d}>
                <Link
                  to={`/destinations/${slugify(d)}`}
                  className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-accent-light"
                >
                  <MapPin className="h-3.5 w-3.5 text-accent/70" />
                  {d}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-display text-base font-semibold text-white">Travel Updates</h4>
          <p className="mt-5 text-sm text-white/60">
            New trips and stories, once a month. No noise.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="Your email"
              className="w-full rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 outline-none focus:border-accent"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
            >
              Subscribe
            </button>
          </form>
          <div className="mt-6 flex items-start gap-2 text-sm text-white/55">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>Pune, Maharashtra — exploring the Sahyadris & Konkan coast.</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center text-xs text-white/45 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} Weekend Explorer. All journeys reserved.</p>
          <p>Crafted for the slow traveler · Pune, India</p>
        </div>
      </div>
    </footer>
  );
}

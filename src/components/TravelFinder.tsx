import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mountain, Landmark, Droplets, Waves, Trees, Route as RouteIcon,
  Calendar, Gauge, Wallet, ArrowRight, Sparkles, RotateCcw, MapPin,
} from 'lucide-react';
import { TRIPS, CATEGORIES } from '@/data';
import type { Category, Difficulty } from '@/data/types';

const CAT_OPTIONS: { name: Category; icon: typeof Mountain }[] = [
  { name: 'Mountains', icon: Mountain },
  { name: 'Forts', icon: Landmark },
  { name: 'Waterfalls', icon: Droplets },
  { name: 'Beaches', icon: Waves },
  { name: 'Nature', icon: Trees },
  { name: 'Road Trips', icon: RouteIcon },
];

const DURATIONS = ['Weekend (1–2 days)', 'Short (3–4 days)', 'Long (5+ days)'] as const;
const LEVELS: Difficulty[] = ['Easy', 'Moderate', 'Challenging'];
const BUDGETS = [
  { label: 'Under ₹2,500', max: 2500 },
  { label: '₹2,500 – ₹5,000', max: 5000 },
  { label: '₹5,000+', max: Infinity },
];

export default function TravelFinder() {
  const [category, setCategory] = useState<Category | null>(null);
  const [duration, setDuration] = useState<string | null>(null);
  const [level, setLevel] = useState<Difficulty | null>(null);
  const [budget, setBudget] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const matches = useMemo(() => {
    return TRIPS.filter((t) => {
      if (category && t.category !== category) return false;
      if (level && t.difficulty !== level) return false;
      if (budget != null && t.budgetINR > budget) return false;
      if (duration) {
        if (duration.startsWith('Weekend') && t.durationDays > 2) return false;
        if (duration.startsWith('Short') && (t.durationDays < 3 || t.durationDays > 4)) return false;
        if (duration.startsWith('Long') && t.durationDays < 5) return false;
      }
      return true;
    });
  }, [category, level, budget, duration]);

  const canSubmit = category || duration || level || budget != null;

  const reset = () => {
    setCategory(null);
    setDuration(null);
    setLevel(null);
    setBudget(null);
    setSubmitted(false);
  };

  return (
    <section className="container-x mt-24 relative z-20">
      <div className="overflow-hidden rounded-[2rem] border border-primary/10 bg-white shadow-2xl shadow-primary/10">
        {/* Header band */}
        <div className="relative overflow-hidden bg-primary-dark px-6 py-8 text-center sm:px-10 sm:py-10">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />
          <div className="relative">
            <span className="section-eyebrow !text-accent-light justify-center">
              <span className="h-px w-6 bg-accent-light" />
              <Sparkles className="h-3.5 w-3.5" /> Tell us your vibe
            </span>
            <h2 className="mt-3 text-balance font-display text-3xl font-semibold text-white sm:text-4xl">
              What do you want to travel?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-white/70 sm:text-base">
              Pick your preferences and we'll match you with the perfect weekend adventure.
            </p>
          </div>
        </div>

        {/* Picker body */}
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-2">
          {/* Category */}
          <Picker label="What kind of adventure?" icon={<MapPin className="h-4 w-4 text-accent" />}>
            <div className="grid grid-cols-3 gap-2.5">
              {CAT_OPTIONS.map((c) => {
                const active = category === c.name;
                return (
                  <button
                    key={c.name}
                    onClick={() => setCategory(active ? null : c.name)}
                    className={`flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 text-center transition-all duration-300 ${
                      active
                        ? 'border-accent bg-accent/10 text-accent-dark shadow-sm'
                        : 'border-primary/12 bg-sand/40 text-primary/70 hover:border-accent/50 hover:bg-sand'
                    }`}
                  >
                    <c.icon className="h-6 w-6" />
                    <span className="text-xs font-semibold leading-tight">{c.name}</span>
                  </button>
                );
              })}
            </div>
          </Picker>

          {/* Duration */}
          <Picker label="How long?" icon={<Calendar className="h-4 w-4 text-accent" />}>
            <div className="flex flex-wrap gap-2.5">
              {DURATIONS.map((d) => (
                <Chip key={d} active={duration === d} onClick={() => setDuration(duration === d ? null : d)}>
                  {d}
                </Chip>
              ))}
            </div>
          </Picker>

          {/* Difficulty */}
          <Picker label="How hard?" icon={<Gauge className="h-4 w-4 text-accent" />}>
            <div className="flex flex-wrap gap-2.5">
              {LEVELS.map((l) => (
                <Chip key={l} active={level === l} onClick={() => setLevel(level === l ? null : l)}>
                  {l}
                </Chip>
              ))}
            </div>
          </Picker>

          {/* Budget */}
          <Picker label="What's your budget?" icon={<Wallet className="h-4 w-4 text-accent" />}>
            <div className="flex flex-wrap gap-2.5">
              {BUDGETS.map((b) => (
                <Chip
                  key={b.label}
                  active={budget === b.max}
                  onClick={() => setBudget(budget === b.max ? null : b.max)}
                >
                  {b.label}
                </Chip>
              ))}
            </div>
          </Picker>
        </div>

        {/* Action bar */}
        <div className="flex flex-col items-center gap-4 border-t border-primary/10 bg-sand/30 px-6 py-6 sm:flex-row sm:justify-between sm:px-10">
          <p className="text-sm text-primary/60">
            {submitted ? (
              <>Found <span className="font-semibold text-primary">{matches.length}</span> trip{matches.length !== 1 ? 's' : ''} matching your vibe</>
            ) : (
              <>Pick any combination — the more you choose, the sharper the match.</>
            )}
          </p>
          <div className="flex items-center gap-3">
            {(category || duration || level || budget != null) && (
              <button onClick={reset} className="inline-flex items-center gap-2 text-sm font-medium text-primary/60 transition-colors hover:text-primary">
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            )}
            <button
              onClick={() => setSubmitted(true)}
              disabled={!canSubmit}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Find My Trip <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Results */}
        <AnimatePresence>
          {submitted && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden border-t border-primary/10"
            >
              <div className="p-6 sm:p-10">
                {matches.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-primary/20 bg-sand/40 px-6 py-12 text-center">
                    <p className="font-display text-xl font-semibold text-primary-dark">No trips match that exact combo — yet.</p>
                    <p className="mx-auto mt-2 max-w-md text-sm text-primary/60">
                      We're always adding new adventures. Try loosening one filter, or let us plan
                      something custom for you.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <button onClick={reset} className="btn-ghost">Reset filters</button>
                      <Link to="/contact" className="btn-primary">Plan a custom trip <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {matches.map((t, i) => (
                      <motion.div
                        key={t.slug}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                      >
                        <Link
                          to={`/trips/${t.slug}`}
                          className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white"
                        >
                          <div className="relative aspect-[16/10] overflow-hidden">
                            <img src={t.image} alt={t.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/70 to-transparent" />
                            <span className="chip absolute left-3 top-3 bg-white/90 text-primary">{t.category}</span>
                            <div className="absolute inset-x-3 bottom-3">
                              <h4 className="font-display text-base font-semibold leading-snug text-white">{t.name}</h4>
                              <p className="mt-0.5 flex items-center gap-1 text-xs text-white/80"><MapPin className="h-3 w-3 text-accent-light" /> {t.location}</p>
                            </div>
                          </div>
                          <div className="flex flex-1 items-center justify-between gap-2 p-4 text-xs text-primary/70">
                            <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-accent" /> {t.durationDays} days</span>
                            <span className="inline-flex items-center gap-1"><Gauge className="h-3.5 w-3.5 text-accent" /> {t.difficulty}</span>
                            <span className="inline-flex items-center gap-1"><Wallet className="h-3.5 w-3.5 text-accent" /> ₹{(t.budgetINR / 1000).toFixed(1)}k</span>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                )}
                {matches.length > 0 && (
                  <div className="mt-8 text-center">
                    <Link to="/trips" className="btn-ghost">See all trips <ArrowRight className="h-4 w-4" /></Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Popular categories quick row */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
        <span className="text-sm text-primary/50">Popular:</span>
        {CATEGORIES.slice(0, 4).map((c) => (
          <button
            key={c.name}
            onClick={() => {
              setCategory(c.name as Category);
              setSubmitted(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="chip border border-primary/15 bg-white text-primary/70 transition-all hover:border-accent hover:text-accent"
          >
            {c.name}
          </button>
        ))}
      </div>
    </section>
  );
}

function Picker({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-2 text-sm font-semibold text-primary">
        {icon} {label}
      </h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
        active
          ? 'bg-primary text-white shadow-md shadow-primary/20'
          : 'border border-primary/15 bg-white text-primary/70 hover:border-primary hover:text-primary'
      }`}
    >
      {children}
    </button>
  );
}

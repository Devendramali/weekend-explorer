import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Compass, Instagram, Youtube, Mail, ArrowRight } from 'lucide-react';

const BG =
  'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=2400&q=80';

function Countdown() {
  const target = new Date('2026-12-31T00:00:00').getTime();
  const [time, setTime] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        mins: Math.floor((diff % 3600000) / 60000),
        secs: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: 'Days', value: time.days },
    { label: 'Hours', value: time.hours },
    { label: 'Minutes', value: time.mins },
    { label: 'Seconds', value: time.secs },
  ];

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-5">
      {units.map((u) => (
        <div
          key={u.label}
          className="rounded-2xl border border-white/15 bg-white/5 px-2 py-4 text-center backdrop-blur-md sm:px-5 sm:py-6"
        >
          <p className="font-display text-3xl font-semibold text-white sm:text-5xl">
            {String(u.value).padStart(2, '0')}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-widest2 text-white/60 sm:text-xs">
            {u.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function ComingSoon() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img
        src={BG}
        alt="Cinematic mountain landscape at dawn"
        className="absolute inset-0 h-full w-full animate-slowZoom object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/85 via-primary-dark/70 to-primary-dark/90" />

      <div className="container-x relative z-10 pt-[100px] py-20 text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-white/10 text-accent backdrop-blur-md"
        >
          <Compass className="h-8 w-8 animate-spin [animation-duration:6s]" />
        </motion.span>

        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest2 text-accent-light backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
          Coming Soon
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl"
        >
          Something wild is on the way.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
        >
          We're crafting a brand-new home for Weekend Explorer — curated trips, destination guides
          and travel stories from the Sahyadris and the Konkan coast. Hang tight, the trail opens
          soon.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="mx-auto mt-12 max-w-lg"
        >
          <Countdown />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            type="email"
            placeholder="Get notified at launch"
            className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/50 outline-none backdrop-blur-sm focus:border-accent focus:ring-2 focus:ring-accent/20"
          />
          <button className="btn-primary shrink-0">
            Notify Me <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12 flex items-center justify-center gap-3"
        >
          {[
            { icon: Instagram, label: 'Instagram',link:"https://www.instagram.com/weekend_explorer__/" },
            { icon: Youtube, label: 'YouTube',link:"https://www.youtube.com/@Weekend_Explorer" },
            { icon: Mail, label: 'Email' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.link}
              aria-label={s.label}
              target='_blank'
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white/80 backdrop-blur-sm transition-all hover:border-accent hover:bg-accent hover:text-white"
            >
              <s.icon className="h-5 w-5" />
            </a>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="mt-12 text-sm text-white/50"
        >
          Weekend Explorer · Pune, Maharashtra
        </motion.p>
      </div>
    </section>
  );
}

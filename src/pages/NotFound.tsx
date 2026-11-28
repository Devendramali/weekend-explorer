import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Home, ArrowLeft, Search } from 'lucide-react';

const BG =
  'https://images.unsplash.com/photo-1470770841072-032a3c0bdc4b?auto=format&fit=crop&w=2400&q=80';

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img src={BG} alt="Misty mountain road" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/80 via-primary-dark/60 to-primary-dark/85" />

      <div className="container-x relative z-10 py-24 text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-accent/40 bg-white/10 text-accent backdrop-blur-sm"
        >
          <Compass className="h-9 w-9 animate-spin [animation-duration:6s]" />
        </motion.span>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-8 font-display text-[7rem] font-semibold leading-none text-white sm:text-[10rem]"
        >
          404
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-2 text-balance font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Oops! You Lost Your Way.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mx-auto mt-4 max-w-md text-base leading-relaxed text-white/70"
        >
          The trail you're looking for doesn't exist — maybe it was never mapped, or maybe it's just
          one ridge over. Let's get you back on route.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Link to="/" className="btn-primary">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
          <Link to="/trips" className="btn-outline">
            <Search className="h-4 w-4" /> Browse Trips
          </Link>
        </motion.div>

        <Link
          to="/"
          className="mt-12 inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-accent-light"
        >
          <ArrowLeft className="h-4 w-4" /> Return to the trailhead
        </Link>
      </div>
    </section>
  );
}

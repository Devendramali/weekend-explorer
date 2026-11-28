import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Compass } from 'lucide-react';

interface NavItem {
  label: string;
  to: string;
  children?: { label: string; to: string }[];
}

const NAV: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Upcoming Trips', to: '/trips' },
  {
    label: 'Explore',
    to: '/destinations',
    children: [
      { label: 'Destinations', to: '/destinations' },
      { label: 'Explored Places', to: '/explored-places' },
    ],
  },
  { label: 'Travel Stories', to: '/stories' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const location = useLocation();

  // Transparent only on the home route top, solid elsewhere once scrolled
  const isHome = location.pathname === '/';
  const solid = scrolled || !isHome || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenDrop(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-primary-dark/95 shadow-lg shadow-primary-dark/20 backdrop-blur-md'
          : 'bg-gradient-to-b from-black/40 to-transparent'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Weekend Explorer home">
          <span
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
              solid ? 'border-accent/40 text-accent' : 'border-white/40 text-white'
            }`}
          >
            <Compass className="h-5 w-5 transition-transform duration-500 group-hover:rotate-90" />
          </span>
          <span className="flex flex-col leading-none">
            <span className={`font-display text-lg font-semibold tracking-tight ${solid ? 'text-white' : 'text-white'}`}>
              Weekend Explorer
            </span>
            <span className={`text-[10px] uppercase tracking-widest2 ${solid ? 'text-accent-light' : 'text-white/70'}`}>
              Travel · Adventure
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDrop(item.label)}
                onMouseLeave={() => setOpenDrop(null)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-accent-light' : solid ? 'text-white/85 hover:text-white' : 'text-white/90 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                </NavLink>
                <div
                  className={`absolute left-0 top-full pt-3 transition-all duration-200 ${
                    openDrop === item.label ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
                  }`}
                >
                  <div className="w-56 overflow-hidden rounded-2xl border border-white/10 bg-primary-dark p-2 shadow-2xl shadow-black/40">
                    {item.children.map((c) => (
                      <Link
                        key={c.to}
                        to={c.to}
                        className="block rounded-xl px-4 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/10 hover:text-accent-light"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-accent-light' : solid ? 'text-white/85 hover:text-white' : 'text-white/90 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden lg:block">
          <Link to="/trips" className="btn-primary !py-2.5">
            Join a Trip
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
            solid ? 'text-white hover:bg-white/10' : 'text-white hover:bg-white/15'
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`overflow-hidden bg-primary-dark transition-[max-height] duration-500 ease-in-out lg:hidden ${
          open ? 'max-h-[90vh] overflow-y-auto' : 'max-h-0'
        }`}
      >
        <nav className="container-x flex flex-col gap-1 py-6">
          {NAV.map((item) =>
            item.children ? (
              <div key={item.label} className="flex flex-col">
                <span className="px-4 py-3 text-xs font-semibold uppercase tracking-widest2 text-accent-light/80">
                  {item.label}
                </span>
                {item.children.map((c) => (
                  <Link
                    key={c.to}
                    to={c.to}
                    className="rounded-xl px-6 py-3 text-base text-white/85 transition-colors hover:bg-white/5 hover:text-accent-light"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-xl px-4 py-3 text-base text-white/90 transition-colors hover:bg-white/5 hover:text-accent-light"
              >
                {item.label}
              </Link>
            )
          )}
          <Link to="/trips" className="btn-primary mt-3 w-full">
            Join a Trip
          </Link>
        </nav>
      </div>
    </header>
  );
}

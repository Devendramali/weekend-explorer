import { Link } from 'react-router-dom';
import Breadcrumb from './Breadcrumb';

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
  crumb: { label: string; to?: string }[];
  align?: 'left' | 'center';
}

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumb,
  align = 'left',
}: PageHeroProps) {
  const isCenter = align === 'center';
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden pt-28">
      <img src={image} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/60 to-primary-dark/20" />
      <div className={`container-x relative z-10 py-14 ${isCenter ? 'mx-auto text-center' : ''}`}>
        <div className={isCenter ? 'flex flex-col items-center' : ''}>
          <Breadcrumb items={crumb} light />
          {eyebrow && (
            <span className="section-eyebrow mt-5 !text-accent-light">
              <span className="h-px w-6 bg-accent-light" /> {eyebrow}
            </span>
          )}
          <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{subtitle}</p>
          )}
        </div>
      </div>
    </section>
  );
}

export function CtaStrip({
  title,
  text,
  primary,
  secondary,
}: {
  title: string;
  text: string;
  primary: { label: string; to: string };
  secondary?: { label: string; to: string };
}) {
  return (
    <section className="container-x">
      <div className="relative overflow-hidden rounded-3xl bg-primary-dark px-8 py-12 text-center text-white sm:px-12 sm:py-16">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-balance font-display text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/70">{text}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to={primary.to} className="btn-primary">
              {primary.label}
            </Link>
            {secondary && (
              <Link to={secondary.to} className="btn-outline">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

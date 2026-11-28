import { Link } from 'react-router-dom';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
  link?: { to: string; label: string };
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
  link,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <div className={`flex flex-col gap-4 ${isCenter ? 'items-center text-center' : 'items-start'}`}>
      {eyebrow && (
        <span className="section-eyebrow">
          <span className="h-px w-6 bg-accent" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-2xl text-balance text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.7rem] ${
          light ? 'text-white' : 'text-primary-dark'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? 'text-white/70' : 'text-primary/70'
          }`}
        >
          {subtitle}
        </p>
      )}
      {link && (
        <Link
          to={link.to}
          className="group mt-2 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-dark"
        >
          {link.label}
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Link>
      )}
    </div>
  );
}

import { Compass } from 'lucide-react';

export default function Loader({ label = 'Loading the route…' }: { label?: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 text-center">
      <span className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full border-2 border-accent/40" />
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-accent">
          <Compass className="h-6 w-6 animate-spin [animation-duration:3s]" />
        </span>
      </span>
      <p className="text-sm font-medium uppercase tracking-widest2 text-primary/60">{label}</p>
    </div>
  );
}

export function EmptyState({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-primary/20 bg-white/50 px-6 py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sand text-accent">
        <Compass className="h-7 w-7" />
      </span>
      <h3 className="font-display text-xl font-semibold text-primary-dark">{title}</h3>
      <p className="max-w-sm text-sm text-primary/60">{message}</p>
    </div>
  );
}

import { MapPin, Mail, Phone, Clock, Instagram, Youtube, MessageCircle } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';

const CONTACT_INFO = [
  { icon: MapPin, label: 'Based in', value: 'Pune, Maharashtra, India', sub: 'Trips across the Sahyadris & Konkan coast' },
  { icon: Mail, label: 'Email', value: 'hello@weekendexplorer.in', sub: 'We reply within 24 hours' },
  { icon: Phone, label: 'Phone', value: '+91 90000 00000', sub: 'Mon–Sat, 9 AM – 7 PM IST' },
  { icon: Clock, label: 'Office hours', value: '9:00 AM – 7:00 PM', sub: 'Closed on national holidays' },
];

export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Let's Talk"
        title="Get in touch"
        subtitle="Planning a trip, need a custom itinerary, or just want to say hello? We'd love to hear from you."
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2400&q=80"
        crumb={[{ label: 'Contact' }]}
      />

      <section className="container-x mt-16 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        {/* Info column */}
        <div className="space-y-6">
          <div>
            <span className="section-eyebrow">
              <span className="h-px w-6 bg-accent" /> Contact Information
            </span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-primary-dark">
              We're here to help you plan your next weekend.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-primary/70">
              Whether it's a question about a trip, a custom group booking, or a partnership — drop
              us a line and we'll get back within a day.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {CONTACT_INFO.map((c) => (
              <div key={c.label} className="rounded-2xl border border-primary/10 bg-white p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sand text-accent">
                  <c.icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs uppercase tracking-widest2 text-primary/50">{c.label}</p>
                <p className="mt-1 font-semibold text-primary-dark">{c.value}</p>
                <p className="mt-1 text-xs text-primary/55">{c.sub}</p>
              </div>
            ))}
          </div>

          {/* WhatsApp */}
          <a
            href="https://wa.me/8698396653"
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover flex items-center gap-4 rounded-2xl bg-[#25D366]/10 border border-[#25D366]/30 p-5"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white">
              <MessageCircle className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <p className="font-semibold text-primary-dark">Chat on WhatsApp</p>
              <p className="text-sm text-primary/60">Fastest way to reach us — usually under an hour.</p>
            </div>
            <span className="text-[#25D366] transition-transform group-hover:translate-x-1">→</span>
          </a>

          {/* Socials */}
          <div className="rounded-2xl border border-primary/10 bg-white p-6">
            <p className="font-display text-lg font-semibold text-primary-dark">Follow the journey</p>
            <p className="mt-1 text-sm text-primary/60">Daily frames and trip films from the road.</p>
            <div className="mt-4 flex items-center gap-3">
              {[
                { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/weekend_explorer__/' },
                { icon: Youtube, label: 'YouTube', href: 'https://www.youtube.com/@Weekend_Explorer' },
                { icon: Mail, label: 'Email', href: '#' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/15 text-primary/70 transition-all hover:border-accent hover:bg-accent hover:text-white"
                >
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Form column */}
        <div>
          <div className="mb-5">
            <h2 className="font-display text-2xl font-semibold text-primary-dark">Send us a message</h2>
            <p className="mt-1.5 text-sm text-primary/60">Fields marked are required. We never share your details.</p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Map */}
      <section className="container-x mt-20 mb-24">
        <div className="overflow-hidden rounded-3xl border border-primary/10">
          <iframe
            title="Pune location"
            src="https://www.google.com/maps?q=Pune+Maharashtra&output=embed"
            className="h-[360px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}

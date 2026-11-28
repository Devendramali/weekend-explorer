# Project memory

## Product intent & audience

- **Weekend Explorer** — premium travel and adventure brand for weekend trip-goers and nature explorers.
- True multipage website (React Router), not single-page scroll; each route has its own layout.
- Content is real travel writing; no lorem ipsum allowed.

## Brand personality & voice

- Cinematic, premium, adventurous, editorial (travel-magazine quality).
- Inspirational but practical — couples imagery with trip logistics (budget, difficulty, duration, itinerary).

## Visual design & UX direction

- **Palette:** Primary `#183D32`, Dark `#102820`, Background `#F5F0E6`, White `#FFFFFF`, Accent `#D88B45`.
- **Typography:** Fraunces (display) + Plus Jakarta Sans (body).
- **Aesthetic:** Large landscape imagery, elegant cards, smooth transitions, subtle hover effects, Framer Motion entrance animations.
- **Header:** Sticky, transparent over heroes → solid on scroll; dropdown for Explore; active-route highlight; mobile hamburger drawer; "Join a Trip" CTA.
- **Footer:** Branding, quick links, popular destinations, newsletter, socials on every page.
- **Patterns:** Lazy-loaded routes, centralized data files, reusable cards (Trip/Destination/Story), masonry galleries, sticky booking sidebars, interactive maps with destination pins.
- **Responsive + accessibility:** Required across all pages; loading and empty states included.

## Decisions, constraints & rationale

- **Stack:** React + TypeScript + Vite, React Router DOM, Tailwind CSS (per `.bolt/prompt`), Lucide React icons, Framer Motion. Bootstrap mentioned in request but Tailwind is the template default — Tailwind used.
- **Path alias:** `@/` → `src/`.
- **Routing:** 11 routes — `/`, `/trips`, `/trips/:slug`, `/explored-places`, `/destinations`, `/destinations/:slug`, `/stories`, `/stories/:slug`, `/about`, `/contact`, `*`.
- **Data:** Centralized in `src/data/` (`trips.ts`, `destinations.ts`, `stories.ts`).
- **Folder structure:** `src/{components,pages,data,routes,assets,styles}` with per-page folders under `pages/`.
- **Maps:** Google Maps embeds for destination/trip locations.
- **Contact form:** Client-side validation with success/error states; contact details are editable placeholders, no real info invented.
- **Build:** Production build passes cleanly with no errors.

## Open questions & assumptions

- Google Maps API key handling not specified — likely using embed URLs or placeholder integration; verify if real key needed.
- Contact details, social links, and newsletter endpoint are placeholders — to be supplied by owner.
- Trip/destination/story data is sample but realistic — real content may replace it later.
- Framer Motion and Google Maps are additional packages beyond `.bolt/prompt` defaults; kept as requested by user despite "no extra packages" guidance.
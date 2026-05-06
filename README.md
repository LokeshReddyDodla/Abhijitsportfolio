# Dr. Abhijit Bhograj — Single-Page Portfolio Site

A single-page React rebuild of [drabhijitbhograj.com](https://drabhijitbhograj.com/). Everything lives on one continuously-scrolling page; the navigation uses smooth-scroll anchors, not routing.

**Tech stack:** Vite 5 + React 19 + TypeScript + Tailwind CSS v3 + Lucide icons. No router.

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
npm run preview  # preview the production build
```

If you're upgrading from a previous version of this repo, run a clean install first:

```bash
rm -rf node_modules package-lock.json
npm install
```

## Page structure

The whole site is `App.tsx` composing every section in order:

```
src/App.tsx
  └─ Header (sticky, anchor links, active-section indicator)
  └─ <main>
      ├─ Hero               #home
      ├─ Specialities       #specialities  (4 condition cards)
      ├─ GLP-1 Outcomes     #glp1          (chart + protocol)
      ├─ About + Timeline   #about         (bio, qualifications, career)
      ├─ Numbers            (canonical stat row)
      ├─ AI Platform        #ai            (3 pillars + live MMIQ card)
      ├─ Research           #research      (trials + publications)
      ├─ Press              (outlet logos)
      ├─ Awards             (3 awards)
      ├─ FAQ                #faq           (filterable + searchable)
      ├─ Booking form       #book          (validated, a11y-complete)
      └─ Contact            #contact       (dark CTA band)
  └─ Footer (anchor links + contact)
  └─ StickyMobileCta (appears between Hero exit and Booking entry)
```

## Project structure

```
src/
├── App.tsx                       Single-page composition
├── main.tsx                      Bootstrap (no router)
├── index.css                     Tailwind directives + base + utilities
├── lib/
│   └── scroll.ts                 scrollTo(id) helper
├── data/
│   └── profile.ts                Single source of truth for all content
├── components/
│   ├── Header.tsx                Sticky nav with active-section observer
│   ├── Footer.tsx                Anchor-link footer
│   ├── StickyMobileCta.tsx       Hero-exit / Booking-enter aware
│   ├── Section.tsx               Reusable section wrapper
│   └── icons/LinkedinGlyph.tsx   Inline LinkedIn SVG
└── sections/                     One file per visible page section
    ├── Hero.tsx
    ├── Specialities.tsx
    ├── Glp1Outcomes.tsx
    ├── AboutSection.tsx
    ├── Numbers.tsx
    ├── AIPlatformSection.tsx
    ├── ResearchSection.tsx
    ├── Press.tsx
    ├── Awards.tsx
    ├── FaqSection.tsx
    ├── BookingSection.tsx
    └── ContactSection.tsx
```

## Design system

Tailwind theme tokens in `tailwind.config.js`:

- **Colours** — `brand` (teal-700 #0F766E), `brand-hover` (#0B5650), `brand-soft` (#CCFBF1), `brand-tint` (#F0FDFA), `brand-ink` (#042F2E), `warm-50/100/accent/gold` for human sections, ink scale, surface 0/50/100, semantic success/warning/danger.
- **Typography** — Inter (UI/body) + Source Serif 4 italic (editorial accent only).
- **Radii** — `sm` 6 px, `md` 12 px, `lg` 20 px, `xl` 28 px.
- **Shadows** — `sm`, `md`, `lg`, `focus` (4 px brand ring).
- **Motion** — 120/200/400 ms tiers, honours `prefers-reduced-motion`.
- **Component classes** — `.btn-primary / .btn-secondary / .btn-on-dark / .btn-ghost-light / .card / .card-clickable / .eyebrow / .eyebrow-on-dark / .eyebrow-on-warm` so consistency is enforced at the class level.

## Navigation behaviour

- Sticky header.
- `<a href="#section-id">` everywhere; clicks call `scrollIntoView({ behaviour: 'smooth' })` and update the URL hash without jumping.
- Header tracks the in-view section via IntersectionObserver and highlights the active nav item.
- `scroll-padding-top: 88px` on `<html>` so anchors don't hide behind the sticky header.
- Mobile CTA bar uses two observers — appears once Hero exits the viewport, hides once Booking enters.

## Accessibility

- Single H1 (the hero).
- Skip-to-content link, focusable on Tab.
- Global `:focus-visible` ring (brand on light surfaces, brand-soft on `.on-dark`).
- All form inputs have real `<label for>`, `aria-invalid`, `aria-describedby` for errors; errors carry `role="alert"`.
- Booking form's location radios wrapped in `<fieldset><legend>`.
- Date picker constrained to today through today + 14 days.
- `prefers-reduced-motion` honoured.
- `lang="en-IN"` on `<html>`.

## SEO

- Title, meta description, OG, Twitter, canonical all set in `index.html`.
- Two `application/ld+json` scripts: `@type Physician` (credentials, awards, address, sameAs) and `@type MedicalClinic` (clinic with opening hours + geo).

## Production build

```
dist/index.html        ~1.5 KB gzipped
dist/assets/index.css  ~6.5 KB gzipped
dist/assets/index.js   ~78 KB gzipped
```

Well under the original handoff budget (≤30 KB CSS, ≤120 KB JS).

## What's mocked

- The booking form simulates submission (600 ms) and shows the success state. To wire in production, POST from the `onSubmit` handler in `src/sections/BookingSection.tsx` to a serverless endpoint (Vercel function, Resend, Formspree).
- The doctor portrait is a polished SVG composition (CGM trace + abstract silhouette). Replace the SVG block with an `<img>` once real photography is available.
- Press outlet logos are styled serif-italic text. Swap for real wordmark SVGs when image rights are confirmed.

---

All editable content lives in `src/data/profile.ts` — phones, addresses, fees, awards, FAQs, publications, timeline. Update one file and every section updates automatically.

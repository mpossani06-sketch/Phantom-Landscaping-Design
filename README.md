# Phantom Landscaping and Design

A bold, modern marketing site for **Phantom Landscaping and Design** — a premium
California outdoor-transformation brand (artificial turf, concrete hardscapes,
pavers, and landscape design).

Built with **Next.js (App Router) + TypeScript**, **Tailwind CSS**, and
**Framer Motion**.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | What it does                          |
| --------------- | ------------------------------------- |
| `npm run dev`   | Start the dev server                  |
| `npm run build` | Production build                      |
| `npm start`     | Run the production build              |
| `npm run lint`  | Lint with `eslint-config-next`        |

## Project structure

```
app/
  layout.tsx        # Fonts, SEO + OpenGraph metadata
  page.tsx          # Single landing page — assembles all sections
  globals.css       # Tailwind layers + brand component classes
  icon.png          # Favicon (generated from the logo)
components/
  Navbar.tsx        # Sticky nav, transparent→charcoal on scroll, mobile menu
  Hero.tsx          # Full-viewport hero with entrance animation
  Services.tsx      # Bold services card grid
  Process.tsx       # Consult → Design → Build → Reveal
  Work.tsx          # Before/after sliders + hover-zoom gallery
  WhyPhantom.tsx    # Value props
  Testimonials.tsx  # 3 review cards
  CTABand.tsx       # Full-width green call-to-action
  Contact.tsx       # Quote form (placeholder handler) + contact details
  Footer.tsx        # Logo, nav, services, socials
  Logo.tsx          # Reusable brand lockup (uses public/logo.png)
  ui/
    BeforeAfterSlider.tsx  # Draggable before/after comparison
    Reveal.tsx             # Scroll-triggered fade/slide-up
    icons.tsx              # Inline SVG icon set
lib/
  data.ts           # All copy, services, testimonials, contact info
public/
  logo.png          # Your brand badge
```

## What to customize

Most edits live in **`lib/data.ts`** (copy, services, testimonials, phone/email)
and the brand colors/fonts in **`tailwind.config.ts`**. Beyond that:

- **Photos** — placeholders pull from Unsplash. Search for `images.unsplash.com`
  and the `// swap in real photo` comments. Drop your own (e.g. Higgsfield)
  shots in `public/images/` and point `next/image` at the local paths.
  Then remove the `remotePatterns` block in `next.config.mjs`.
- **Before/after pairs** — edit the `beforeAfter` array in `components/Work.tsx`
  with matched same-angle photos.
- **Contact form endpoint** — see the `TODO` in `components/Contact.tsx`
  (`handleSubmit`). Wire it to a Route Handler, Formspree, Resend, or a CRM.
- **Phone, email, service area** — `contact` in `lib/data.ts`.
- **Social links** — the `socials` placeholders in `components/Footer.tsx`.
- **Domain / OG image** — `siteUrl` and the OpenGraph image in `app/layout.tsx`.

## Brand

| Token       | Value     | Use                         |
| ----------- | --------- | --------------------------- |
| `charcoal`  | `#161616` | Concrete / near-black       |
| `bone`      | `#F5F2EC` | Off-white background        |
| `turf`      | `#1F7A3D` | Primary accent (turf green) |
| `sand`      | `#C9A66B` | Secondary accent            |

Display font: **Bricolage Grotesque** (with **Anton** for max-impact numerals).
Body font: **Inter**. All loaded via `next/font` — no extra setup.

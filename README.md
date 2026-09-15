# Phantom Supply Co.

A bold, modern marketing + catalog site for **Phantom Supply Co.** — a
commercial **plumbing and construction materials** supplier serving contractors
(pipe, fittings, valves, water heaters, fixtures, drainage, fire protection,
water works, and more).

Built with **Next.js (App Router) + TypeScript**, **Tailwind CSS**, and
**Framer Motion**. Image-light by design: the UI is inline SVG icons, type, and
CSS — no external image hosts, no broken stock photos.

> **Note:** This project started from a landscaping starter template and was
> rebuilt into a supply-company site. It is an **original** work — structure and
> industry-standard product categories only; no copy, branding, or design is
> copied from any other supplier's website.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Production build                 |
| `npm start`     | Run the production build         |
| `npm run lint`  | Lint with `eslint-config-next`   |

## Project structure

```
app/
  layout.tsx              # Fonts, SEO + OpenGraph metadata
  page.tsx                # Home — hero, capabilities, category preview, etc.
  globals.css             # Tailwind layers + brand component classes
  materials/
    page.tsx              # Full catalog (all categories)
    [slug]/page.tsx       # One page per category (statically generated)
  about/page.tsx          # About + who we serve + service area
  contact/page.tsx        # Contact + quote form (reads ?category= to prefill)
  api/contact/route.ts    # Optional server-side notification path (Resend)
components/
  Navbar.tsx              # Sticky multi-page nav (transparent→white on scroll)
  Hero.tsx                # Blueprint-grid hero
  Marquee.tsx             # Scrolling materials strip
  Capabilities.tsx        # How we supply (delivery, will-call, accounts…)
  CategoryGrid.tsx        # Reusable category card grid
  WhyUs.tsx               # Value props (dark section)
  OrderProcess.tsx        # How to order — 4 steps
  Testimonials.tsx        # Contractor reviews
  CTABand.tsx             # Full-width call-to-action
  Contact.tsx             # Quote form (Web3Forms) + counter details
  PageHeader.tsx          # Reusable dark subpage header + breadcrumbs
  Footer.tsx              # Brand, nav, materials, contact
  Logo.tsx                # Inline-SVG brand lockup (no image dependency)
  ui/
    Reveal.tsx            # Scroll-triggered fade/slide-up
    icons.tsx             # Trade line-icon set
lib/
  data.ts                 # ALL copy, categories, capabilities, contact info
```

## What to customize

Almost everything lives in **`lib/data.ts`** — brand name, tagline, the 12
material categories (and the product lines under each), capabilities, value
props, testimonials, and contact details.

- **Business details** — `contact` in `lib/data.ts` currently holds
  **placeholder** phone, email, address, and hours. Replace them with the real
  ones (search for `TODO`).
- **Brand name** — `brand` in `lib/data.ts` (`Phantom Supply Co.`).
- **Quote-form inbox** — `WEB3FORMS_KEY` in `components/Contact.tsx`. See
  `NOTIFICATIONS.md`. The committed key is a placeholder — swap it.
- **Colors / fonts** — `tailwind.config.ts` (palette) and `app/layout.tsx`
  (fonts).
- **Domain / SEO** — `siteUrl` and OpenGraph in `app/layout.tsx`; add a branded
  `/public/og.png`.
- **Favicon** — `app/icon.png` is still the starter mark; replace it.

## Brand

| Token      | Value     | Use                          |
| ---------- | --------- | ---------------------------- |
| `ink`      | `#14181D` | Steel near-black surfaces    |
| `concrete` | `#F4F3EF` | Off-white background         |
| `steel`    | `#0E5C9C` | Primary accent (trade blue)  |
| `safety`   | `#EE6C1A` | Secondary accent (orange)    |

Display font: **Bricolage Grotesque** (with **Anton** for max-impact numerals).
Body font: **Inter**. All loaded via `next/font` — no extra setup.

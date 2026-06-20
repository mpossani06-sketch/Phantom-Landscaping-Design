/**
 * ───────────────────────────────────────────────────────────────────────────
 *  CENTRAL IMAGE CONFIG  —  this is the ONE place to swap in your real photos.
 * ───────────────────────────────────────────────────────────────────────────
 *  Right now every image is a premium stock placeholder. To use your own
 *  (or Higgsfield-generated) photos:
 *
 *   1. Drop the files in  /public/images/   (e.g. driveway-after.jpg)
 *   2. Replace the URL strings below with the local path, e.g. "/images/driveway-after.jpg"
 *   3. For the BEFORE/AFTER sliders, use TWO photos shot from the SAME angle
 *      (one before construction, one after) — that's what makes them line up.
 *
 *  See PHOTOS.md in the project root for the exact shot list.
 *  Once everything is local you can delete the `remotePatterns` block in
 *  next.config.mjs.
 * ───────────────────────────────────────────────────────────────────────────
 */

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

// Builds a washed-out "before" from the same photo so the slider lines up
// perfectly. Replace with a REAL before photo (same angle) when you have one.
const worn = (id: string, w = 1200) => `${unsplash(id, w)}&sat=-100&exp=-16&con=-12`;

export const heroImage = unsplash("1600585154526-990dced4db0d", 2000);
export const aboutImage = unsplash("1600585154340-be6161a56a0c", 1100);

export type BeforeAfter = {
  label: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
};

// NOTE: before == after photo (washed out) so the demo lines up. Swap the
// `beforeSrc` for a real "before" shot of the same space.
export const beforeAfter: BeforeAfter[] = [
  {
    label: "Backyard Rebuild — Northern California",
    afterSrc: unsplash("1600585154340-be6161a56a0c"),
    beforeSrc: worn("1600585154340-be6161a56a0c"),
    beforeAlt: "Backyard before — tired, worn, and dated",
    afterAlt: "Backyard after — new concrete patio and clean modern design",
  },
  {
    label: "Front Exterior — Northern California",
    afterSrc: unsplash("1600585154526-990dced4db0d"),
    beforeSrc: worn("1600585154526-990dced4db0d"),
    beforeAlt: "Front of home before — cracked, faded surfaces",
    afterAlt: "Front of home after — fresh concrete driveway and walkway",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  label: string;
  tall?: boolean;
};

// Replace each src + label with a real project photo.
export const gallery: GalleryItem[] = [
  {
    src: unsplash("1600585154340-be6161a56a0c"),
    alt: "Modern backyard with concrete patio and clean lines",
    label: "Backyard Living — Northern California",
    tall: true,
  },
  {
    src: unsplash("1600585154526-990dced4db0d"),
    alt: "Modern home exterior with concrete driveway at dusk",
    label: "Driveway & Exterior — Northern California",
  },
  {
    src: unsplash("1558904541-efa843a96f01"),
    alt: "Outdoor patio space with greenery",
    label: "Patio & Turf — Northern California",
  },
  {
    src: unsplash("1597211833712-5e41faa202ea"),
    alt: "Designed front yard with hardscape and planting",
    label: "Front Yard Rebuild — Northern California",
    tall: true,
  },
  {
    src: unsplash("1605146769289-440113cc3d00"),
    alt: "Walkway through a designed garden",
    label: "Walkway & Landscape — Northern California",
  },
  {
    src: unsplash("1416879595882-3373a0480b5b"),
    alt: "Layered modern garden and hardscape design",
    label: "Landscape Design — Northern California",
  },
];

// Real before/after project photos (each image already shows both states).
// Shown in the Work carousel. Add/remove freely — drop files in /public/images.
export const beforeAfterImages = [
  { src: "/images/ba-1.webp", alt: "Phantom project — before and after" },
  { src: "/images/ba-2.webp", alt: "Phantom project — before and after" },
  { src: "/images/ba-3.jpg", alt: "Phantom project — before and after" },
  { src: "/images/ba-4.webp", alt: "Phantom project — before and after" },
  { src: "/images/ba-5.webp", alt: "Phantom project — before and after" },
  { src: "/images/ba-6.jpeg", alt: "Phantom project — before and after" },
];

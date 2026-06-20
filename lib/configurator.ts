/**
 * Data + pricing engine for the "Build Your Project" configurator.
 * Modeled on a car configurator (Mercedes "Build Your Vehicle"): the customer
 * picks a project type, then finish → color → size → add-ons, watching a live
 * preview and an estimated price update, then sends the build as a quote.
 *
 * Prices here are ROUGH placeholders so the experience works — tune every
 * number to your real pricing. All previews are CSS-rendered for now; drop a
 * real photo per finish in `finishes[].photo` later (see PHOTOS.md).
 */

export type Pattern = "broom" | "smooth" | "stamped" | "exposed" | "stained" | "pavers";

export type ProjectType = {
  id: string;
  name: string;
  icon: string; // lucide-style key handled in the component
  blurb: string;
  /** Multiplier on the finish price (more complex shapes cost more) */
  mod: number;
};

export const projectTypes: ProjectType[] = [
  { id: "driveway", name: "Driveway", icon: "driveway", blurb: "The first impression of your home.", mod: 1.0 },
  { id: "patio", name: "Patio", icon: "patio", blurb: "Your outdoor living room.", mod: 1.05 },
  { id: "walkway", name: "Walkway", icon: "walkway", blurb: "Tie the whole property together.", mod: 1.12 },
  { id: "backyard", name: "Backyard", icon: "backyard", blurb: "A full transformation.", mod: 1.18 },
];

export type Finish = {
  id: string;
  name: string;
  blurb: string;
  perSqft: number;
  pattern: Pattern;
  /** Real photo — overrides the CSS pattern in the preview when set. */
  photo?: string;
  /** Customer-described finish — shows a text box and prices as "custom". */
  custom?: boolean;
};

export const finishes: Finish[] = [
  { id: "broom", name: "Broom finish", blurb: "Classic, slip-resistant, clean.", perSqft: 8, pattern: "broom", photo: "/images/finish-broom.jpg" },
  { id: "smooth", name: "Smooth trowel", blurb: "Sleek and modern.", perSqft: 9, pattern: "smooth", photo: "/images/finish-smooth.jpg" },
  { id: "stained", name: "Stained", blurb: "Rich, custom color.", perSqft: 12, pattern: "stained", photo: "/images/finish-stained.jpg" },
  { id: "exposed", name: "Exposed aggregate", blurb: "Natural pebble texture.", perSqft: 13, pattern: "exposed", photo: "/images/finish-exposed.jpg" },
  { id: "stamped", name: "Stamped", blurb: "Looks like stone or brick.", perSqft: 15, pattern: "stamped", photo: "/images/finish-stamped.webp" },
  { id: "pavers", name: "Pavers", blurb: "Premium interlocking stone.", perSqft: 18, pattern: "pavers", photo: "/images/finish-pavers.webp" },
  { id: "custom", name: "Custom concrete", blurb: "Have something else in mind? Describe it.", perSqft: 12, pattern: "smooth", custom: true },
];

export type SurfaceColor = {
  id: string;
  name: string;
  hex: string;
  /** A slightly darker tone used for joints/edges in the preview */
  joint: string;
};

export const colors: SurfaceColor[] = [
  { id: "gray", name: "Natural gray", hex: "#B4B2A9", joint: "#8c8a82" },
  { id: "charcoal", name: "Charcoal", hex: "#46443f", joint: "#2f2d2a" },
  { id: "sand", name: "Sand", hex: "#C9A66B", joint: "#a9874e" },
  { id: "terracotta", name: "Terracotta", hex: "#9c5a3c", joint: "#74402a" },
  { id: "slate", name: "Slate", hex: "#6b7280", joint: "#4b5563" },
];

export type SizeOption = {
  id: string;
  name: string;
  blurb: string;
  sqft: number; // 0 == custom / measure on site
};

export const sizes: SizeOption[] = [
  { id: "sm", name: "Small", blurb: "~200 sq ft · 1-car / small patio", sqft: 200 },
  { id: "md", name: "Medium", blurb: "~450 sq ft · 2-car / standard patio", sqft: 450 },
  { id: "lg", name: "Large", blurb: "~800 sq ft · extended / large yard", sqft: 800 },
  { id: "custom", name: "Custom", blurb: "We'll measure on site", sqft: 0 },
];

export type AddOn = {
  id: string;
  name: string;
  blurb: string;
  icon: string;
  flat?: number;
  perSqft?: number;
};

export const addOns: AddOn[] = [
  { id: "seal", name: "Seal & protect", blurb: "Adds years of life and shine.", icon: "shield", perSqft: 1.5 },
  { id: "lighting", name: "Landscape lighting", blurb: "Low-voltage path & accent lights.", icon: "bulb", flat: 1200 },
  { id: "drainage", name: "Drainage system", blurb: "Keep water where it belongs.", icon: "droplet", flat: 1800 },
  { id: "removal", name: "Remove old surface", blurb: "Demo & haul-away of what's there.", icon: "truck", perSqft: 3 },
];

export type BuildState = {
  type: ProjectType;
  finish: Finish;
  color: SurfaceColor;
  size: SizeOption;
  addOnIds: string[];
  /** Free-text description when the "Custom concrete" finish is chosen */
  customNote: string;
};

export const defaultBuild: BuildState = {
  type: projectTypes[0],
  finish: finishes[0],
  color: colors[0],
  size: sizes[1],
  addOnIds: [],
  customNote: "",
};

export type Price = { custom: boolean; low: number; high: number };

const round = (n: number) => Math.round(n / 50) * 50;

export function priceFor(b: BuildState): Price {
  // Custom finish or custom size → can't auto-estimate; quote on site.
  if (b.finish.custom || b.size.sqft === 0) return { custom: true, low: 0, high: 0 };

  const surface = b.size.sqft * b.finish.perSqft * b.type.mod;
  const extras = addOns
    .filter((a) => b.addOnIds.includes(a.id))
    .reduce((sum, a) => sum + (a.flat || 0) + (a.perSqft || 0) * b.size.sqft, 0);

  const base = surface + extras;
  return { custom: false, low: round(base * 0.9), high: round(base * 1.15) };
}

export function priceLabel(p: Price): string {
  if (p.custom) return "Custom — get exact quote";
  const fmt = (n: number) => "$" + n.toLocaleString();
  return `${fmt(p.low)} – ${fmt(p.high)}`;
}

/** Plain-English summary of a build, used in the quote message. */
export function buildSummary(b: BuildState): string {
  const extras = addOns.filter((a) => b.addOnIds.includes(a.id)).map((a) => a.name);
  const lines = [
    `${b.size.name} ${b.finish.name.toLowerCase()} ${b.type.name.toLowerCase()}`,
  ];
  if (b.finish.custom && b.customNote.trim()) {
    lines.push(`Custom finish: ${b.customNote.trim()}`);
  }
  lines.push(`Color: ${b.color.name}`);
  lines.push(extras.length ? `Add-ons: ${extras.join(", ")}` : "Add-ons: none");
  lines.push(`Estimate: ${priceLabel(priceFor(b))}`);
  return lines.join(" · ");
}

export const steps = ["type", "finish", "color", "size", "extras", "summary"] as const;
export type StepId = (typeof steps)[number];

export const stepMeta: Record<StepId, { label: string; title: string }> = {
  type: { label: "Project", title: "What are we building?" },
  finish: { label: "Finish", title: "Pick your finish" },
  color: { label: "Color", title: "Choose a color" },
  size: { label: "Size", title: "How big is the space?" },
  extras: { label: "Add-ons", title: "Add the extras" },
  summary: { label: "Summary", title: "Your build" },
};

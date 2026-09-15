import type { ComponentType, SVGProps } from "react";
import {
  PipeIcon,
  FittingIcon,
  ValveIcon,
  WaterHeaterIcon,
  FaucetIcon,
  DrainIcon,
  HangerIcon,
  GasIcon,
  ToolsIcon,
  SprinklerIcon,
  HydrantIcon,
  InsulationIcon,
  TruckIcon,
  CounterIcon,
  AccountIcon,
  DocIcon,
  ClockIcon,
  ShieldIcon,
} from "@/components/ui/icons";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR SITE COPY.
 *  Edit wording, categories, and contact details here — components read from
 *  this file so you never have to touch the layout to rebrand or reprice.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const brand = {
  name: "Phantom Supply Co.",
  short: "Phantom",
  legal: "Phantom Supply Co.",
  tagline: "Built for the trade.",
  blurb:
    "A commercial plumbing and construction materials supplier. Deep local inventory, trade pricing, and on-time job-site delivery — so your crew is never waiting on parts.",
};

/**
 * Product categories — the catalog backbone. Each becomes a card on the
 * Materials page and its own detail page at /materials/[slug].
 * `items` are the product lines shown on the detail page.
 */
export type Category = {
  slug: string;
  name: string;
  tagline: string;
  blurb: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  items: string[];
  featured?: boolean;
};

export const categories: Category[] = [
  {
    slug: "pipe",
    name: "Pipe & Tube",
    tagline: "Water, gas, and DWV in every diameter.",
    blurb:
      "Full lengths and cut-to-order runs across the materials your job calls out — pressure, drain-waste-vent, and process. Stocked deep so a multi-story rough-in never stalls on a back-ordered size.",
    icon: PipeIcon,
    featured: true,
    items: [
      "PVC & CPVC (Sch 40 / Sch 80)",
      "Copper — Type L, M & K",
      "PEX-A and PEX-B",
      "Black iron & galvanized steel",
      "ABS & cast-iron no-hub (DWV)",
      "Stainless & process tube",
    ],
  },
  {
    slug: "fittings",
    name: "Fittings & Connectors",
    tagline: "The joint that ties the run together.",
    blurb:
      "Elbows, tees, couplings, unions, and transitions to match every pipe we carry. Solvent-weld, sweat, press, crimp, and threaded — pulled by the box or the each.",
    icon: FittingIcon,
    featured: true,
    items: [
      "PVC / CPVC solvent-weld fittings",
      "Copper sweat & press fittings",
      "PEX crimp & expansion fittings",
      "Brass compression & flare",
      "No-hub couplings, bands & clamps",
      "Dielectric & transition fittings",
    ],
  },
  {
    slug: "valves-backflow",
    name: "Valves & Backflow",
    tagline: "Control, isolate, and protect the system.",
    blurb:
      "Shutoff, control, and safety valves for potable, process, and fire-service lines — plus code-compliant backflow assemblies for commercial water service.",
    icon: ValveIcon,
    items: [
      "Ball, gate & globe valves",
      "Check & swing valves",
      "Pressure-reducing valves (PRV)",
      "Backflow preventers (RPZ / DCVA)",
      "Angle stops & straight stops",
      "Mixing & tempering valves",
    ],
  },
  {
    slug: "water-heaters",
    name: "Water Heaters",
    tagline: "Residential to high-demand commercial.",
    blurb:
      "Tank, tankless, and commercial heating with the expansion tanks, pumps, and venting to complete the install. Sized for single-family through multi-unit and light commercial.",
    icon: WaterHeaterIcon,
    featured: true,
    items: [
      "Gas & electric tank heaters",
      "Tankless (gas & electric)",
      "Commercial & high-capacity",
      "Thermal expansion tanks",
      "Recirculation pumps",
      "Venting & connector kits",
    ],
  },
  {
    slug: "fixtures-faucets",
    name: "Fixtures & Faucets",
    tagline: "Finish-out for kitchens, baths & commercial.",
    blurb:
      "Everything the finish plumber sets — from residential trim to commercial and ADA-compliant fixtures — with the supplies, stops, and connectors to hang them.",
    icon: FaucetIcon,
    items: [
      "Kitchen & lavatory faucets",
      "Toilets, urinals & flush valves",
      "Sinks & lavatories",
      "Tubs, showers & valves",
      "Commercial & ADA fixtures",
      "Drinking fountains & bottle fillers",
    ],
  },
  {
    slug: "drainage-dwv",
    name: "Drainage & DWV",
    tagline: "Where the water goes when it's done.",
    blurb:
      "Drains, traps, cleanouts, and interceptors for floors, roofs, and site drainage — cast iron, PVC, and stainless to match the spec and the load.",
    icon: DrainIcon,
    items: [
      "Floor drains & floor sinks",
      "Cleanouts & access covers",
      "P-traps & trap primers",
      "Roof, area & trench drains",
      "Grease & oil interceptors",
      "Backwater valves",
    ],
  },
  {
    slug: "pipe-support",
    name: "Pipe Support & Hangers",
    tagline: "Keep the run where the plans put it.",
    blurb:
      "Hangers, strut, clamps, and seismic bracing to carry pipe to code — with the rod, fasteners, and inserts to land it fast.",
    icon: HangerIcon,
    items: [
      "Clevis & split-ring hangers",
      "Strut, channel & fittings",
      "Riser & extension clamps",
      "Seismic bracing & restraints",
      "Beam clamps & rod couplings",
      "Pipe straps & cushion clamps",
    ],
  },
  {
    slug: "gas",
    name: "Gas & CSST",
    tagline: "Fuel-gas piping, valves & connectors.",
    blurb:
      "Black iron and flexible CSST systems with the valves, regulators, and connectors to finish appliance and rooftop gas runs safely.",
    icon: GasIcon,
    items: [
      "Black gas pipe & pre-cut nipples",
      "CSST tubing & fittings",
      "Gas cocks & shutoff valves",
      "Regulators & meters",
      "Appliance flex connectors",
      "Leak-detection & pipe-joint compound",
    ],
  },
  {
    slug: "tools-consumables",
    name: "Tools & Consumables",
    tagline: "The truck-stock that burns down first.",
    blurb:
      "Solder, cement, sealant, blades, and torches — the daily consumables and hand tools that keep a crew moving without a mid-day supply-house run.",
    icon: ToolsIcon,
    items: [
      "Solder, flux & MAPP fuel",
      "PVC primer & cement",
      "Thread sealant & PTFE tape",
      "Cutters, reamers & deburring tools",
      "Torches & tips",
      "Test plugs, gauges & abrasives",
    ],
  },
  {
    slug: "fire-protection",
    name: "Fire Protection",
    tagline: "Sprinkler pipe, fittings & devices.",
    blurb:
      "Grooved and threaded fire-sprinkler materials for commercial construction — pipe, couplings, heads, and riser trim to keep the fire contractor supplied.",
    icon: SprinklerIcon,
    items: [
      "Sprinkler pipe (Sch 10 / Sch 40)",
      "Grooved fittings & couplings",
      "Sprinkler heads & escutcheons",
      "Riser & alarm valves",
      "Hangers, rods & restraints",
      "Inspector's test & drain trim",
    ],
  },
  {
    slug: "water-works",
    name: "Water Works & Underground",
    tagline: "From the main to the meter.",
    blurb:
      "Utility and site materials for water service, sewer, and storm — the underground line between the street and the building.",
    icon: HydrantIcon,
    items: [
      "Meters, boxes & setters",
      "C900 & service tubing",
      "Fire hydrants & valves",
      "Tapping saddles & sleeves",
      "Corp stops & curb stops",
      "Fusion & mechanical joint fittings",
    ],
  },
  {
    slug: "insulation-firestop",
    name: "Insulation & Firestop",
    tagline: "Protect the pipe and the penetration.",
    blurb:
      "Pipe insulation, fitting covers, and firestop systems to hold rated assemblies and pass inspection.",
    icon: InsulationIcon,
    items: [
      "Fiberglass & elastomeric insulation",
      "Pre-formed fitting covers",
      "Firestop sleeves & devices",
      "Intumescent caulk & wrap",
      "Pipe wrap & heat tape",
      "Jacketing & tape",
    ],
  },
];

/** How the counter serves contractors — shown on the home page. */
export type Capability = {
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export const capabilities: Capability[] = [
  {
    title: "Job-Site Delivery",
    description:
      "Our trucks stage material where you need it — on the floor it's going on, not stacked at the gate. Scheduled drops and hot-shots when the schedule slips.",
    icon: TruckIcon,
  },
  {
    title: "Will-Call & Counter",
    description:
      "Call or send a list ahead and it's pulled and staged for a two-minute pickup. Counter techs who know the difference between what you asked for and what you need.",
    icon: CounterIcon,
  },
  {
    title: "Contractor Accounts",
    description:
      "Open terms, per-job billing, and pricing that reflects what you actually buy. One statement, clean POs, no surprises at month-end.",
    icon: AccountIcon,
  },
  {
    title: "Take-Offs & Submittals",
    description:
      "Send the plans or the spec section — we return a priced take-off and the submittal package your GC and engineer need to approve.",
    icon: DocIcon,
  },
  {
    title: "Deep Local Stock",
    description:
      "The everyday sizes and materials are on the shelf, not on a truck three states away. Same-day on stock items keeps the rough-in moving.",
    icon: ClockIcon,
  },
  {
    title: "Code-Right, Every Time",
    description:
      "We stock to the local code and the inspector's expectations. If a substitution is coming, you hear it from us before it's a red tag.",
    icon: ShieldIcon,
  },
];

/** Why buy from Phantom — value props. */
export type ValueProp = {
  title: string;
  description: string;
};

export const valueProps: ValueProp[] = [
  {
    title: "Trade pricing, honestly",
    description:
      "Contractor pricing that reflects your volume — quoted up front, held for the job, and the same at the counter as it was on the take-off.",
  },
  {
    title: "Inventory that shows up",
    description:
      "We stock to real local demand, so the common sizes are here today. When something's long-lead, you know the date before you commit the crew.",
  },
  {
    title: "On the schedule, on the site",
    description:
      "Delivery windows we actually hit, staged where the work is. A missed drop is a missed day for your crew — we treat it that way.",
  },
  {
    title: "People who know the material",
    description:
      "Counter and outside staff who've been on the tools. Ask for the right fitting and you'll get it — plus the two you forgot.",
  },
];

/** How ordering works — the process strip. */
export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Send the list",
    description:
      "Drop a take-off, a spec section, or a photo of the fitting. Phone, email, or the quote form — however's fastest for your crew.",
  },
  {
    number: "02",
    title: "We quote & confirm",
    description:
      "You get itemized pricing and real availability — what's on the shelf, what ships today, and any long-lead we should order now.",
  },
  {
    number: "03",
    title: "Pick up or we deliver",
    description:
      "Grab it staged at will-call, or we run it to the job site on a scheduled drop. Your call, your window.",
  },
  {
    number: "04",
    title: "Reorder in seconds",
    description:
      "On account, a reorder is a text away. We keep your job's history so the second floor buys as fast as the first.",
  },
];

/** Contractor testimonials. */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "They stage every delivery on the right floor and the count is always right. That's the whole game on a fast-track job — we stopped double-checking.",
    name: "Marcus D.",
    role: "Project Manager, mechanical GC",
  },
  {
    quote:
      "Sent a plan set Tuesday, had a priced take-off and submittals Wednesday. Their counter caught a valve spec my own guy missed.",
    name: "Priya R.",
    role: "Owner, commercial plumbing contractor",
  },
  {
    quote:
      "One statement, clean POs per job, and pricing that doesn't move between the quote and the counter. Accounting actually likes them.",
    name: "Tony L.",
    role: "Estimator, multifamily developer",
  },
];

/** Category options for the quote-form dropdown. */
export const categoryOptions = [
  ...categories.map((c) => c.name),
  "Multiple categories",
  "Not sure — need help",
];

/** Primary navigation — real routes (multi-page site). */
export const nav = [
  { label: "Materials", href: "/materials" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Business details — PLACEHOLDERS. Replace with the real company info before
 * launch. Phone/email/address currently point at stand-in values.
 */
export const contact = {
  phone: "(916) 776-3726", // TODO: replace with the real counter number
  email: "quotes@phantomsupplyco.com", // TODO: replace with a real inbox
  address: {
    line1: "1200 Industrial Way", // TODO: real counter / will-call address
    city: "Sacramento",
    state: "CA",
    zip: "95811",
  },
  hours: [
    { days: "Mon – Fri", time: "6:30 AM – 4:30 PM" },
    { days: "Saturday", time: "7:00 AM – 12:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  serviceArea:
    "Serving contractors across Northern California and the greater Bay Area",
};

export const socials = ["Instagram", "Facebook", "LinkedIn", "Google"];

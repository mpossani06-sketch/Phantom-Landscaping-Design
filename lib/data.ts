import type { ComponentType, SVGProps } from "react";
import {
  DrivewayIcon,
  PatioIcon,
  WalkwayIcon,
  SlabIcon,
  BackyardIcon,
  DesignIcon,
} from "@/components/ui/icons";

/**
 * Single source of truth for page COPY (text).
 * Photos live in lib/images.ts. Swap wording here without touching components.
 */

export type Service = {
  title: string;
  benefit: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  featured?: boolean;
};

// Concrete-led. Driveways + patios are the money-makers (featured).
export const services: Service[] = [
  {
    title: "Concrete Driveways",
    benefit:
      "A first impression poured to perfection — and built to outlast the decades.",
    icon: DrivewayIcon,
    featured: true,
  },
  {
    title: "Custom Patios",
    benefit:
      "Outdoor living rooms in stamped, broom, or smooth-finish concrete.",
    icon: PatioIcon,
    featured: true,
  },
  {
    title: "Walkways & Pathways",
    benefit: "Clean, durable paths that tie your whole property together.",
    icon: WalkwayIcon,
  },
  {
    title: "Concrete Slabs & Pads",
    benefit: "Level, lasting foundations for patios, sheds, RVs, and more.",
    icon: SlabIcon,
  },
  {
    title: "Backyard Transformations",
    benefit: "Concrete, turf, and design combined into one cohesive space.",
    icon: BackyardIcon,
  },
  {
    title: "Landscape Design",
    benefit: "A modern, cohesive plan for your entire outdoor space.",
    icon: DesignIcon,
  },
];

// Kept on as secondary options (incl. artificial turf) — shown as a strip.
export const alsoOffering = [
  "Artificial Turf",
  "Paver Installation",
  "Retaining Walls",
  "Stamped Concrete",
  "Outdoor Lighting",
  "Drainage Solutions",
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Consult",
    description:
      "We walk your space, learn how you want to live outdoors, and talk transparent numbers — no guesswork, no pressure.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "You get a clear layout and finish plan so you can see the finished space before a single yard of concrete is poured.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Our crews handle demo, grading, forms, and the pour with clean job sites and craftsmanship you can stand on.",
  },
  {
    number: "04",
    title: "Reveal",
    description:
      "We hand back a transformed space that's ready to enjoy from day one — and built to look this good for years.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  city: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Our cracked old driveway is now the nicest one on the block. The finish is flawless and they nailed every line.",
    name: "Marcus D.",
    city: "Northern California",
  },
  {
    quote:
      "Phantom designed and poured our whole backyard patio. Real plan, real price up front, and the crew left it spotless every day.",
    name: "Priya R.",
    city: "Northern California",
  },
  {
    quote:
      "We've had three neighbors ask who did our walkway and front concrete. Completely changed how the house looks from the street.",
    name: "Tony & Sara L.",
    city: "Northern California",
  },
];

export type ValueProp = {
  title: string;
  description: string;
};

export const valueProps: ValueProp[] = [
  {
    title: "Licensed & Insured-Ready",
    description:
      "Professional crews and processes built around proper licensing and insurance — so you're covered, start to finish.",
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear, itemized quotes before we pour. No surprise change orders, no vague estimates.",
  },
  {
    title: "Built To Last",
    description:
      "Proper base prep, reinforcement, and finishing — concrete done right the first time, not redone in five years.",
  },
  {
    title: "Northern California Local",
    description:
      "Building across Northern California — we know the soil, the climate, and the permits.",
  },
];

export const projectTypes = [
  "Concrete Driveway",
  "Custom Patio",
  "Walkway / Pathway",
  "Concrete Slab / Pad",
  "Backyard Transformation",
  "Landscape Design",
  "Artificial Turf",
  "Not sure yet",
];

export const nav = [
  { label: "Build", href: "#build" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const contact = {
  phone: "(916) 776-3726",
  email: "phantomlandscapingdesign@gmail.com",
  serviceArea: "Serving Northern California",
};

export const brand = {
  name: "Phantom Landscaping and Design",
  short: "Phantom",
  tagline: "Built beautiful. Built to last.",
};

import type { SVGProps } from "react";

/**
 * Lightweight, consistent line icons for the trade catalog.
 * 24x24 viewport, 1.6 stroke, currentColor — color them with text-* classes.
 */
const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

/* ── Category icons ──────────────────────────────────────────────────── */

export function PipeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="2" y="8.5" width="20" height="7" rx="1.5" />
      <path d="M7 8.5v7M17 8.5v7" />
      <path d="M2 12h5M17 12h5" />
    </svg>
  );
}

export function FittingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5 21v-7a9 9 0 0 1 9-9h5" />
      <path d="M2 21h6M16 2v6" />
      <path d="M5 14h5" />
    </svg>
  );
}

export function ValveIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 9l8 4-8 4V9zM20 9l-8 4 8 4V9z" />
      <path d="M12 13V6" />
      <path d="M9 5h6" />
      <circle cx="12" cy="4.2" r="1.4" />
    </svg>
  );
}

export function WaterHeaterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="6" y="3" width="12" height="16" rx="3" />
      <path d="M9 3V1.5M15 3V1.5" />
      <path d="M8 19v2M16 19v2" />
      <circle cx="12" cy="14" r="1.6" />
    </svg>
  );
}

export function FaucetIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M11 8V6a2 2 0 0 1 4 0" />
      <rect x="6" y="8" width="7" height="4" rx="1" />
      <path d="M13 9h3a2 2 0 0 1 2 2v1" />
      <path d="M7 12v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3" />
      <path d="M18 15v2" />
    </svg>
  );
}

export function DrainIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function HangerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h12" />
      <path d="M12 3v6" />
      <path d="M7.5 9a4.5 4.5 0 0 0 9 0" />
      <circle cx="12" cy="14.5" r="3.2" />
    </svg>
  );
}

export function GasIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c.4 2.6 3.5 4 3.5 8.2A3.5 3.5 0 0 1 12 15a3.5 3.5 0 0 1-3.5-3.8c0-1.7.9-2.8 1.9-3.7.2 1.2.7 1.8 1.4 2.2.1-2.3-.3-4.4.7-6.7z" />
      <path d="M7 15a5 5 0 0 0 10 0" />
      <path d="M9 20h6" />
    </svg>
  );
}

export function ToolsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M14.7 5.3a3.5 3.5 0 0 0-4.6 4.6L4 16l4 4 6.1-6.1a3.5 3.5 0 0 0 4.6-4.6l-2.4 2.4-2-2 2.4-2.4z" />
    </svg>
  );
}

export function SprinklerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v6" />
      <path d="M8 9h8M9 9v3M15 9v3" />
      <path d="M8 13h8" />
      <path d="M7 16l-1 2.5M12 16.5V19M17 16l1 2.5" />
    </svg>
  );
}

export function HydrantIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="9" y="6.5" width="6" height="11" rx="2" />
      <path d="M9.5 5h5M12 5V3.6" />
      <circle cx="12" cy="2.8" r="1" />
      <path d="M7.5 10.5H9M15 10.5h1.5" />
      <circle cx="12" cy="11.5" r="1.3" />
      <path d="M7 20h10M9.5 17.5V20M14.5 17.5V20" />
    </svg>
  );
}

export function InsulationIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21" />
    </svg>
  );
}

/* ── Capability / utility icons ──────────────────────────────────────── */

export function TruckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M2 6h11v10H2z" />
      <path d="M13 9h4l3 3v4h-7z" />
      <circle cx="6" cy="18" r="1.8" />
      <circle cx="17" cy="18" r="1.8" />
      <path d="M8 18h6" />
    </svg>
  );
}

export function CounterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 9l1.6-4h14.8L21 9" />
      <path d="M4 9v10h16V9" />
      <path d="M3 9h18" />
      <path d="M10 19v-5h4v5" />
    </svg>
  );
}

export function AccountIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="8" cy="11" r="2" />
      <path d="M5 16c.4-1.8 1.6-2.6 3-2.6s2.6.8 3 2.6" />
      <path d="M14 10h4M14 13.5h4" />
    </svg>
  );
}

export function DocIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
      <path d="M9 12h6M9 15h6M9 18h4" />
    </svg>
  );
}

export function ClockIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function ShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

/* ── General UI icons ────────────────────────────────────────────────── */

export function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L19 13l2 5v3a2 2 0 01-2 2 16 16 0 01-15-15 2 2 0 012-2z" />
    </svg>
  );
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function PinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s-6-5.2-6-10a6 6 0 1112 0c0 4.8-6 10-6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

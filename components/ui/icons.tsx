import type { SVGProps } from "react";

/**
 * Lightweight, consistent line icons for the services grid.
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

export function TurfIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 20h18" />
      <path d="M5 20v-4M5 16c0-2 .8-3.5 2-4M9 20v-6M9 14c0-2.4 1-4.2 2.5-5.2M13 20v-7M17 20v-5M17 15c0-2 .8-3.5 2-4" />
      <path d="M9 14c-1.6-.6-2.6-2-3-3.6M13 13c1.8-.4 3-1.6 3.6-3.2" />
    </svg>
  );
}

export function ConcreteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 11h18M11 5v6M16 11v8M7 11v8" />
    </svg>
  );
}

export function PaverIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4" width="7" height="7" rx="1" />
      <rect x="14" y="4" width="7" height="7" rx="1" />
      <rect x="3" y="13" width="7" height="7" rx="1" />
      <rect x="14" y="13" width="7" height="7" rx="1" />
    </svg>
  );
}

export function DesignIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20l4.5-12 4.5 6 2-3 5 9z" />
      <circle cx="17" cy="6" r="2" />
    </svg>
  );
}

export function MaintenanceIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 21h18" />
      <path d="M6 21v-5M6 16l9-9" />
      <path d="M13 4l3 3-2.5 2.5-3-3z" />
      <path d="M16.5 7.5l2.5-1-1 2.5" />
    </svg>
  );
}

export function DrivewayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 21l5-15h6l5 15" />
      <path d="M7 13h10M9 8h6" />
    </svg>
  );
}

export function PatioIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v18" />
      <path d="M4.5 10a7.5 7.5 0 0115 0z" />
      <path d="M8 21h8" />
    </svg>
  );
}

export function WalkwayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20h5" />
      <path d="M8 15h5" />
      <path d="M12 10h5" />
      <path d="M16 5h4" />
    </svg>
  );
}

export function SlabIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="8" width="18" height="9" rx="1" />
      <path d="M9 8v9M15 8v9M3 12.5h18" />
    </svg>
  );
}

export function BackyardIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M3 21h18" />
      <path d="M4 21v-8l5-4 5 4v8" />
      <path d="M8.5 21v-4h2v4" />
      <path d="M18 21c-1.8 0-3-1.4-3-3.3s1.2-3.2 3-3.2 3 1.3 3 3.2-1.2 3.3-3 3.3z" />
      <path d="M18 21v-6" />
    </svg>
  );
}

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

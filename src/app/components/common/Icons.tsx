import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const defaults: IconProps = {
  width: 18,
  height: 18,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

export function IconDashboard(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <rect x="1.5" y="1.5" width="6" height="6" rx="0.5" />
      <rect x="10.5" y="1.5" width="6" height="6" rx="0.5" />
      <rect x="1.5" y="10.5" width="6" height="6" rx="0.5" />
      <rect x="10.5" y="10.5" width="6" height="6" rx="0.5" />
    </svg>
  );
}

export function IconPayments(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <rect x="1.5" y="4" width="15" height="10" rx="1" />
      <path d="M1.5 7.5h15" />
      <path d="M4.5 11.5h4" />
    </svg>
  );
}

export function IconAudit(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M4.5 2.5h9l3 3v10a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1z" />
      <path d="M6 9.5h6M6 12h4" />
    </svg>
  );
}

export function IconDlq(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M9 2.5v9" />
      <path d="M6.5 11.5 9 14l2.5-2.5" />
      <path d="M3.5 15.5h11" />
    </svg>
  );
}

export function IconMonitoring(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M2 14.5 6.5 9l3 3.5L12 8l4 6.5" />
      <circle cx="14.5" cy="4" r="1.5" />
    </svg>
  );
}

export function IconSun(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <circle cx="9" cy="9" r="3" />
      <path d="M9 1.5v1.5M9 15v1.5M1.5 9H3M15 9h1.5M3.4 3.4l1.1 1.1M13.5 13.5l1.1 1.1M3.4 14.6l1.1-1.1M13.5 4.5l1.1-1.1" />
    </svg>
  );
}

export function IconMoon(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M14.5 10a5.5 5.5 0 1 1-6.5-6.5A4.5 4.5 0 0 0 14.5 10z" />
    </svg>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M11 4.5 6.5 9 11 13.5" />
    </svg>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M7 4.5 11.5 9 7 13.5" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M4 9.5 7.5 13 14 5.5" />
    </svg>
  );
}

export function IconX(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="m5 5 8 8M13 5l-8 8" />
    </svg>
  );
}

export function IconCircle(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <circle cx="9" cy="9" r="5" />
    </svg>
  );
}

export function IconMinus(props: IconProps) {
  return (
    <svg {...defaults} {...props} viewBox="0 0 18 18">
      <path d="M4.5 9h9" />
    </svg>
  );
}

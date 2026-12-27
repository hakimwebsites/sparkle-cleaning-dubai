// Central SVG icon set. All icons are inline so they inherit `currentColor`
// and no external icon dependency is required.

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: 'icon',
};

export function IconCalendar(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="4.5" width="18" height="16" rx="3" />
      <path d="M8 2.5v4M16 2.5v4M3 9.5h18" />
    </svg>
  );
}

export function IconQuote(props) {
  return (
    <svg {...base} {...props}>
      <path d="M7 7.5h10a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5.5" />
      <path d="M7 7.5a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h1" />
      <path d="M9.5 12h5M9.5 15h3" />
    </svg>
  );
}

export function IconBuilding(props) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="3.5" width="12" height="17" rx="2" />
      <path d="M16 9h3.5a1 1 0 0 1 1 1v10.5" />
      <path d="M2.5 20.5h19" />
      <path d="M7.5 7h2M11 7h2M7.5 11h2M11 11h2M7.5 15h2M11 15h2" />
    </svg>
  );
}

export function IconChat(props) {
  return (
    <svg {...base} {...props}>
      <path d="M20.5 12.5c0 4-3.6 7-8 7-1 0-2-.2-2.9-.5L5 20.5l1.2-3.6A6.8 6.8 0 0 1 3.5 12.5c0-4 3.6-7 8-7s8 3 8 7Z" />
      <path d="M9 11.5h6" />
    </svg>
  );
}

export function IconBadge(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.8 13.5-1.3 7 4.5-2.6 4.5 2.6-1.3-7" />
      <path d="m10.2 8.9 1.3 1.3 2.3-2.4" />
    </svg>
  );
}

export function IconSparkle(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5c.7 3.9 2.6 5.8 6.5 6.5-3.9.7-5.8 2.6-6.5 6.5-.7-3.9-2.6-5.8-6.5-6.5 3.9-.7 5.8-2.6 6.5-6.5Z" />
      <path d="M18.5 15.5c.3 1.7 1.1 2.5 2.8 2.8-1.7.3-2.5 1.1-2.8 2.8-.3-1.7-1.1-2.5-2.8-2.8 1.7-.3 2.5-1.1 2.8-2.8Z" />
    </svg>
  );
}

export function IconHome(props) {
  return (
    <svg {...base} {...props}>
      <path d="m4 10.5 8-6.5 8 6.5" />
      <path d="M6 9.5v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-10" />
      <path d="M10 20.5v-5.5h4v5.5" />
    </svg>
  );
}

export function IconPin(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function IconCheck(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.2 12.4 2.6 2.6 5-5.4" />
    </svg>
  );
}

export function IconAlert(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.4h.01" />
    </svg>
  );
}

export function IconArrowRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 12h15M13.5 6l6 6-6 6" />
    </svg>
  );
}

export function IconChevronRight(props) {
  return (
    <svg {...base} {...props}>
      <path d="m9 5.5 6.5 6.5L9 18.5" />
    </svg>
  );
}

export function IconMenu(props) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function IconPlus(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 5.5v13M5.5 12h13" />
    </svg>
  );
}

export function IconPhone(props) {
  return (
    <svg {...base} {...props}>
      <path d="M6.8 3.8h2.7l1.4 3.8-1.8 1.4a12.5 12.5 0 0 0 5.9 5.9l1.4-1.8 3.8 1.4v2.7a2 2 0 0 1-2.1 2A16.8 16.8 0 0 1 4.8 5.9a2 2 0 0 1 2-2.1Z" />
    </svg>
  );
}

export function IconMail(props) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconClock(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.2 1.9" />
    </svg>
  );
}

export function IconShield(props) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.2 5 6v5.4c0 4.2 2.9 7.6 7 9.4 4.1-1.8 7-5.2 7-9.4V6l-7-2.8Z" />
      <path d="m9 12 2.2 2.2 4-4.2" />
    </svg>
  );
}

export function IconSend(props) {
  return (
    <svg {...base} {...props}>
      <path d="M20.5 3.5 3.8 10.2l6.7 2.5 2.5 6.7 7.5-15.9Z" />
      <path d="M10.5 12.7 20.5 3.5" />
    </svg>
  );
}

export function IconInfo(props) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5M12 7.6h.01" />
    </svg>
  );
}

export function IconWhatsApp({ className = '', ...props }) {
  // Official-style WhatsApp glyph (filled).
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12.04 2.5c-5.23 0-9.48 4.23-9.48 9.45 0 1.67.44 3.3 1.27 4.74L2.5 21.5l4.95-1.3a9.5 9.5 0 0 0 4.59 1.23h.01c5.22 0 9.47-4.23 9.47-9.45 0-2.52-.98-4.89-2.76-6.67a9.4 9.4 0 0 0-6.72-2.81Zm0 17.28h-.01a7.9 7.9 0 0 1-4.02-1.1l-.29-.17-2.94.77.79-2.87-.19-.3a7.86 7.86 0 0 1-1.2-4.19c0-4.35 3.55-7.89 7.92-7.89 2.11 0 4.09.82 5.58 2.31a7.83 7.83 0 0 1 2.31 5.59c0 4.35-3.55 7.87-7.95 7.87Zm4.36-5.9c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.41l-.46-.01c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
    </svg>
  );
}

export const ICON_MAP = {
  calendar: IconCalendar,
  quote: IconQuote,
  building: IconBuilding,
  chat: IconChat,
  badge: IconBadge,
  sparkle: IconSparkle,
  home: IconHome,
  pin: IconPin,
  shield: IconShield,
  clock: IconClock,
};

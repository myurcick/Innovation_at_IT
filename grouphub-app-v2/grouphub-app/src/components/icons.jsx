const base = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const GripIcon = () => (
  <svg {...base} width="18" height="18">
    <path d="M5 9h14M5 15h14" />
  </svg>
);

export const ResizeIcon = () => (
  <svg {...base} width="16" height="16">
    <path d="M20 10 10 20M20 16l-4 4" />
  </svg>
);

export const SunIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const MoonIcon = () => (
  <svg {...base}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </svg>
);

export const DocIcon = () => (
  <svg {...base} width="16" height="16">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h6" />
  </svg>
);

export const VideoIcon = () => (
  <svg {...base} width="18" height="18">
    <rect x="2" y="6" width="13" height="12" rx="2" />
    <path d="m15 10 7-4v12l-7-4z" />
  </svg>
);

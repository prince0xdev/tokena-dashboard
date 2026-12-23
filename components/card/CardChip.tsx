/** The metal contacts of the card. */
export function CardChip({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 50 38" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="chip" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c9" />
          <stop offset="0.45" stopColor="#d9b25a" />
          <stop offset="1" stopColor="#8f6a22" />
        </linearGradient>
      </defs>
      <rect width="50" height="38" rx="7" fill="url(#chip)" />
      <path
        d="M0 13h15M0 25h15M35 13h15M35 25h15M15 0v10q0 3 3 3h14q3 0 3-3V0M15 38V28q0-3 3-3h14q3 0 3 3v10M15 13v12M35 13v12"
        fill="none"
        stroke="#6b4e17"
        strokeOpacity="0.65"
        strokeWidth="1.2"
      />
    </svg>
  );
}

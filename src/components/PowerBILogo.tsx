export function PowerBILogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pbi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2C811" />
          <stop offset="1" stopColor="#E8A317" />
        </linearGradient>
      </defs>
      <rect x="4" y="14" width="6" height="14" rx="1" fill="url(#pbi)" opacity="0.85" />
      <rect x="13" y="8" width="6" height="20" rx="1" fill="url(#pbi)" />
      <rect x="22" y="3" width="6" height="25" rx="1" fill="url(#pbi)" opacity="0.7" />
    </svg>
  );
}

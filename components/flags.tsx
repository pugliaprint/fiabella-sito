type FlagProps = { className?: string };

export function FlagIT({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      <rect width="10" height="20" fill="#008C45" />
      <rect x="10" width="10" height="20" fill="#F4F5F0" />
      <rect x="20" width="10" height="20" fill="#CD212A" />
    </svg>
  );
}

export function FlagGB({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      <rect width="30" height="20" fill="#00247D" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" strokeWidth="4.4" />
      <path d="M0,0 L30,20 M30,0 L0,20" stroke="#CF142B" strokeWidth="2.2" />
      <rect x="12" width="6" height="20" fill="#fff" />
      <rect y="7" width="30" height="6" fill="#fff" />
      <rect x="13.3" width="3.4" height="20" fill="#CF142B" />
      <rect y="8.3" width="30" height="3.4" fill="#CF142B" />
    </svg>
  );
}

export function FlagFR({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      <rect width="10" height="20" fill="#0055A4" />
      <rect x="10" width="10" height="20" fill="#fff" />
      <rect x="20" width="10" height="20" fill="#EF4135" />
    </svg>
  );
}

export function FlagES({ className }: FlagProps) {
  return (
    <svg className={className} viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      <rect width="30" height="20" fill="#AA151B" />
      <rect y="5" width="30" height="10" fill="#F1BF00" />
    </svg>
  );
}

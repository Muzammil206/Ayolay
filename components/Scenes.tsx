/**
 * Enhanced illustrations with photos and animations inspired by modern design.
 */
const f = (n: number) => n.toFixed(1);

export function FieldScene({ id = 'field' }: { id?: string }) {
  return (
    <svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Sunlit farm with crops">
      <defs>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B2A1A" stopOpacity="0" />
          <stop offset="0.6" stopColor="#0B2A1A" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0B2A1A" stopOpacity="0.6" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect width="1200" height="640" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <image href="/field.jpg" width="1200" height="640" preserveAspectRatio="xMidYMid slice" />
        <rect width="1200" height="640" fill={`url(#${id}-shade)`} />
      </g>
    </svg>
  );
}

export function LabScene({ id = 'lab' }: { id?: string }) {
  return (
    <svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Modern laboratory with scientific equipment">
      <defs>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06183A" stopOpacity="0" />
          <stop offset="0.6" stopColor="#06183A" stopOpacity="0.3" />
          <stop offset="1" stopColor="#06183A" stopOpacity="0.6" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <rect width="1200" height="640" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <image href="/lab-bg.jpg" width="1200" height="640" preserveAspectRatio="xMidYMid slice" />
        <rect width="1200" height="640" fill={`url(#${id}-shade)`} />
      </g>
    </svg>
  );
}

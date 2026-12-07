import { useId } from 'react';

/** Detailed globe-and-leaf interpretation of the supplied brand reference. */
export function Logo({ size = 38 }: { size?: number }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-globe`} x1="13" y1="9" x2="50" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#42A9E8" />
          <stop offset="1" stopColor="#07539B" />
        </linearGradient>
        <clipPath id={`${id}-globe-clip`}><circle cx="32" cy="31" r="23" /></clipPath>
      </defs>
      <circle cx="32" cy="31" r="28" fill="#fff" />
      <circle cx="32" cy="31" r="26.5" fill="none" stroke="#26733E" strokeWidth="3" />
      <circle cx="32" cy="31" r="23" fill={`url(#${id}-globe)`} />
      <g clipPath={`url(#${id}-globe-clip)`} fill="none" stroke="#D9F1FF" strokeOpacity=".62" strokeWidth=".9">
        <path d="M9 31h46M12 22c12 6 28 6 40 0M12 40c12-6 28-6 40 0" />
        <ellipse cx="32" cy="31" rx="10" ry="23" />
        <ellipse cx="32" cy="31" rx="19" ry="23" />
      </g>
      <g fill="#72C768">
        <path d="M15 22c2-5 7-7 12-6-1 5-5 9-11 9l-1-3Z" />
        <path d="M43 39c5-3 10-2 13 2-4 4-9 5-14 2l1-4Z" />
      </g>
      <path d="m18 46 14-31 14 31h-6l-8-19-8 19h-6Z" fill="#fff" stroke="#0E3762" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M27 38h10" stroke="#0E3762" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M8 45c4 9 13 15 24 15 9 0 17-4 22-11" stroke="#26733E" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M43 48c3-5 8-6 12-4-2 5-6 8-12 7v-3Z" fill="#41A85B" />
    </svg>
  );
}

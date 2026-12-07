'use client';

import { useEffect, useState } from 'react';

export function FloatingElements() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="floating-elements">
      <div className="float-dot float-dot-1" />
      <div className="float-dot float-dot-2" />
      <div className="float-dot float-dot-3" />
      <div className="float-orb float-orb-1" />
      <div className="float-orb float-orb-2" />
    </div>
  );
}

'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { SmartLink } from './SmartLink';
import { companyUrl, groupUrl } from '@/lib/site';

export function Header() {
  const [mobile, setMobile] = useState(false);
  const close = () => setMobile(false);

  return (
    <header className="site-header">
      <div className="container navbar">
        <Link href={groupUrl('/')} className="brand" onClick={close}>
          <Logo />
          <span className="brand-text">
            <strong>Ayolay</strong>
            <small>Global Services</small>
          </span>
        </Link>

        <nav className={`nav ${mobile ? 'is-open' : ''}`} aria-label="Primary">
          <SmartLink className="nav-link" href={companyUrl('crestlynk')} onClick={close}>Crestlynk</SmartLink>
          <SmartLink className="nav-link" href={companyUrl('pulsecrest')} onClick={close}>Pulsecrest</SmartLink>
          <Link className="nav-link" href={groupUrl('/#focus')} onClick={close}>Focus areas</Link>
          <Link className="nav-link" href={groupUrl('/#mission')} onClick={close}>About</Link>
          <Link className="nav-link" href={groupUrl('/contact')} onClick={close}>Contact</Link>
        </nav>

        <div className="nav-actions">
          <Link className="btn btn-primary btn-sm" href={groupUrl('/contact')} onClick={close}>Get in touch</Link>
          <button className="burger" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => setMobile((v) => !v)}>
            {mobile ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}

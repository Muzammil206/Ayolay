'use client';

import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, FlaskConical, Leaf, Sprout } from 'lucide-react';
import { SmartLink } from './SmartLink';
import { companyUrl } from '@/lib/site';

const HERO_BACKGROUNDS = [
  { src: '/field.jpg', alt: 'Golden light across cultivated farm fields', label: 'Food systems' },
  { src: '/agriculture.jpg', alt: 'Rows of crops growing in a productive field', label: 'Crop production' },
  { src: '/farm-bg.jpg', alt: 'Aerial view of a green working farm', label: 'Sustainable agriculture' },
  { src: '/lab.jpg', alt: 'Laboratory glassware used for scientific testing', label: 'Environmental science' },
  { src: '/lab-bg.jpg', alt: 'Environmental laboratory equipment', label: 'Testing and analysis' },
  { src: 'https://images.pexels.com/photos/39256646/pexels-photo-39256646.jpeg?auto=compress&cs=tinysrgb&w=1800', alt: 'Modern building with reflective glass in Delft', label: 'Architecture & infrastructure' },
];

const capabilities = [
  { icon: FlaskConical, label: 'Environmental testing', tone: 'blue' },
  { icon: Leaf, label: 'Climate resilience', tone: 'green' },
  { icon: Sprout, label: 'Food production', tone: 'gold' },
];

export function Hero({ mission }: { mission: string }) {
  const [activeBackground, setActiveBackground] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveBackground((current) => (current + 1) % HERO_BACKGROUNDS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-feature">
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="hero-kicker"><span /> PEOPLE <i /> ENVIRONMENT <i /> AGRICULTURE <i /> INNOVATION</p>
            <h1 id="hero-title" className="hero-title">
              Better science.<br />
              <span>Stronger food</span><br />
              <span>systems.</span>
            </h1>
            <p className="hero-lede">{mission}</p>

            <div className="hero-cta">
              <a className="btn btn-primary" href="#companies">Explore Ayolay <ArrowDown size={17} aria-hidden="true" /></a>
              <SmartLink className="hero-contact" href="/contact">Talk to our team <ArrowUpRight size={17} aria-hidden="true" /></SmartLink>
            </div>

            <div className="hero-capabilities" aria-label="Areas of work">
              {capabilities.map(({ icon: Icon, label, tone }) => (
                <span className={`hero-capability ${tone}`} key={label}><i><Icon size={16} aria-hidden="true" /></i>{label}</span>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo-main">
              {HERO_BACKGROUNDS.map((photo, index) => (
                <div
                  key={photo.src}
                  className={`hero-slide ${activeBackground === index ? 'is-active' : ''}`}
                  role={activeBackground === index ? 'img' : undefined}
                  aria-label={activeBackground === index ? photo.alt : undefined}
                  aria-hidden={activeBackground !== index}
                  style={{ backgroundImage: `url('${photo.src}')` }}
                />
              ))}
              <div className="hero-photo-caption">
                <span className="hero-caption-mark"><Leaf size={17} aria-hidden="true" /></span>
                <span><small>One group. Two specialists.</small><strong>{HERO_BACKGROUNDS[activeBackground].label}</strong></span>
              </div>
              <div className="hero-slide-count"><span>0{activeBackground + 1}</span><i />0{HERO_BACKGROUNDS.length}</div>
            </div>

            <div className="hero-photo-inset" aria-label="Crestlynk environmental laboratory">
              <img src="/lab.jpg" alt="Laboratory glassware for environmental testing" />
              <span><FlaskConical size={15} aria-hidden="true" /> Science</span>
            </div>

            <div className="hero-photo-note"><span className="hero-note-dot" />Solutions grounded in people, place and purpose</div>

            <div className="hero-companies" aria-label="Our companies">
              <SmartLink className="hero-company" href={companyUrl('crestlynk')}>
                <span className="hero-company-icon"><FlaskConical size={19} aria-hidden="true" /></span>
                <span><small>Environmental science</small><strong>Crestlynk</strong></span>
                <ArrowUpRight className="hero-company-arrow" size={18} aria-hidden="true" />
              </SmartLink>
              <SmartLink className="hero-company" href={companyUrl('pulsecrest')}>
                <span className="hero-company-icon farm"><Sprout size={19} aria-hidden="true" /></span>
                <span><small>Agriculture &amp; food security</small><strong>Pulsecrest</strong></span>
                <ArrowUpRight className="hero-company-arrow" size={18} aria-hidden="true" />
              </SmartLink>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-proof-strip" aria-label="Ayolay's shared priorities">
        <div className="container hero-proof-inner">
          <span className="hero-proof-title">A shared commitment to</span>
          <span><i className="proof-leaf" />Healthy environments</span>
          <span><i className="proof-sun" />Food security</span>
          <span><i className="proof-blue" />Resilient communities</span>
          <span className="hero-proof-location">Abuja, Nigeria <b>·</b> National and West African reach</span>
        </div>
      </div>
    </section>
  );
}

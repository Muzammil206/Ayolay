'use client';

import { useState } from 'react';
import { FieldScene, LabScene } from './Scenes';
import { Icon } from './Icon';
import type { Company } from '@/lib/content';

export function Explorer({ companies }: { companies: Company[] }) {
  const [ci, setCi] = useState(0);
  const [si, setSi] = useState(0);
  const company = companies[ci];
  const service = company.services[Math.min(si, company.services.length - 1)];

  return (
    <div className="explorer" data-theme={company.theme}>
      <div className="explorer-list">
        <div className="seg" style={{ ['--i' as string]: ci }} role="tablist" aria-label="Company">
          <span className="seg-thumb" aria-hidden="true" />
          {companies.map((c, i) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={ci === i}
              onClick={() => { setCi(i); setSi(0); }}
            >
              {c.short}
            </button>
          ))}
        </div>

        <ul className="svc-list">
          {company.services.map((s, i) => (
            <li key={s.key} className={i === si ? 'is-active' : ''}>
              <button onClick={() => setSi(i)} aria-expanded={i === si}>
                <span className="svc-icon"><Icon name={s.icon} /></span>
                <span className="svc-title">{s.title}</span>
              </button>
              <div className="svc-more"><p>{s.blurb}</p></div>
            </li>
          ))}
        </ul>
      </div>

      <div className="explorer-panel" aria-live="polite">
        <div className={`panel-scene ${company.theme === 'farm' ? 'on' : ''}`}><FieldScene id="exp-field" /></div>
        <div className={`panel-scene ${company.theme === 'lab' ? 'on' : ''}`}><LabScene id="exp-lab" /></div>
        <div className="panel-copy">
          <span className="panel-icon"><Icon name={service.icon} size={28} /></span>
          <h3>{service.title}</h3>
          <p>{service.blurb}</p>
        </div>
      </div>
    </div>
  );
}

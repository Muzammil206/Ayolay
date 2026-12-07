import { ArrowUpRight } from 'lucide-react';
import { Hero } from '@/components/Hero';
import { Explorer } from '@/components/Explorer';
import { MissionReveal } from '@/components/MissionReveal';
import { CtaBand } from '@/components/CtaBand';
import { FieldScene, LabScene } from '@/components/Scenes';
import { SmartLink } from '@/components/SmartLink';
import { Icon } from '@/components/Icon';
import { companyList, focusAreas, mission, outcomes } from '@/lib/content';
import { companyUrl } from '@/lib/site';
import { ScrollReveal } from '@/components/ScrollReveal';

export default function Home() {
  return (
    <>
      <Hero mission={mission} />

      <section className="work-gallery" aria-labelledby="work-gallery-title">
        <div className="container">
          <div className="work-gallery-head">
            <div>
              <p className="work-gallery-kicker">From field to laboratory</p>
              <h2 id="work-gallery-title">Many disciplines. One shared purpose.</h2>
            </div>
            <p>Environmental science and agriculture working together for people, places and a more resilient future.</p>
          </div>
          <div className="work-gallery-grid">
            <figure className="work-gallery-card gallery-lab">
              <img src="/lab.jpg" alt="Laboratory glassware used in scientific testing" loading="lazy" />
              <figcaption><span className="gallery-icon gallery-blue"><Icon name="flask" size={18} /></span><span><strong>Testing &amp; analysis</strong><small>Crestlynk Environmental Laboratories</small></span></figcaption>
            </figure>
            <figure className="work-gallery-card gallery-field">
              <img src="/field.jpg" alt="Sunlit cultivated fields at the end of the day" loading="lazy" />
              <figcaption><span className="gallery-icon gallery-green"><Icon name="leaf" size={18} /></span><span><strong>Environmental solutions</strong><small>Science for healthier environments</small></span></figcaption>
            </figure>
            <figure className="work-gallery-card gallery-crops">
              <img src="/agriculture.jpg" alt="Green crop rows growing across a farm" loading="lazy" />
              <figcaption><span className="gallery-icon gallery-gold"><Icon name="wheat" size={18} /></span><span><strong>Crop production</strong><small>Pulsecrest Farms and Agro Allied</small></span></figcaption>
            </figure>
            <figure className="work-gallery-card gallery-farm">
              <img src="/farm-bg.jpg" alt="Aerial view of cultivated farmland" loading="lazy" />
              <figcaption><span className="gallery-icon gallery-brown"><Icon name="sprout" size={18} /></span><span><strong>Food systems</strong><small>Growing with care and purpose</small></span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="outcomes" aria-label="What we aim for">
        <div className="container outcomes-row">
          {outcomes.map((o, i) => (
            <div key={o.label} className="outcome">
              <span className={`outcome-icon outcome-icon-${i}`}><Icon name={o.icon} size={20} /></span>
              <span>{o.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section" id="companies">
        <div className="container">
          <ScrollReveal>
            <div className="section-head">
              <h2>Two companies, one standard of work.</h2>
              <p>Ayolay Global Services brings science and agriculture under one roof. Each company has its own site, team and customers.</p>
            </div>
          </ScrollReveal>
          <div className="company-grid">
            {companyList.map((c, i) => (
              <ScrollReveal key={c.slug} delay={i * 0.1}>
                <SmartLink href={companyUrl(c.slug)} className="company-card" data-theme={c.theme}>
                  <div className="company-scene">
                    {c.theme === 'farm' ? <FieldScene id={`card-${c.slug}`} /> : <LabScene id={`card-${c.slug}`} />}
                  </div>
                  <div className="company-body">
                    <h3>{c.short}</h3>
                    <p className="company-name">{c.name}</p>
                    <p>{c.tagline}</p>
                    <span className="company-go">Visit site <ArrowUpRight size={18} aria-hidden="true" /></span>
                  </div>
                </SmartLink>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface">
        <div className="container">
          <ScrollReveal>
            <div className="section-head">
              <h2>What each company does.</h2>
              <p>Pick a company, then a service.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Explorer companies={companyList} />
          </ScrollReveal>
        </div>
      </section>

      <section className="section" id="focus">
        <div className="container">
          <ScrollReveal>
            <div className="section-head">
              <h2>Six areas of focus.</h2>
              <p>Everything the group does sits under one of these.</p>
            </div>
          </ScrollReveal>
          <div className="focus">
            {focusAreas.map((f, i) => (
              <ScrollReveal key={f.title} delay={i * 0.05}>
                <article className="focus-tile" style={{ background: f.bg, color: f.fg }}>
                  <Icon name={f.icon} size={26} />
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.blurb}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section mission" id="mission">
        <div className="container">
          <MissionReveal text={mission} />
        </div>
      </section>

      <ScrollReveal>
        <CtaBand />
      </ScrollReveal>
    </>
  );
}

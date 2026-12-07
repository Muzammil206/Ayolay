import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FieldScene, LabScene } from '@/components/Scenes';
import { Icon } from '@/components/Icon';
import { SmartLink } from '@/components/SmartLink';
import { CtaBand } from '@/components/CtaBand';
import { companies } from '@/lib/content';
import { companyUrl, groupUrl, type CompanySlug } from '@/lib/site';

export function generateStaticParams() {
  return Object.keys(companies).map((company) => ({ company }));
}

type Props = { params: Promise<{ company: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { company } = await params;
  const c = companies[company as CompanySlug];
  return c ? { title: c.short, description: `${c.name}. ${c.tagline}` } : {};
}

export default async function CompanyPage({ params }: Props) {
  const { company } = await params;
  const c = companies[company as CompanySlug];
  if (!c) notFound();
  const sibling = companies[c.slug === 'crestlynk' ? 'pulsecrest' : 'crestlynk'];

  return (
    <div data-theme={c.theme}>
      <section className="co-hero-wrap">
        <div className="container">
          <div className="co-hero">
            <div className="co-scene">{c.theme === 'farm' ? <FieldScene id="co-field" /> : <LabScene id="co-lab" />}</div>
            <div className="co-copy">
              <p className="co-parent">A company of <SmartLink href={groupUrl('/')}>Ayolay Global Services</SmartLink></p>
              <h1>{c.short}</h1>
              <p className="co-tag">{c.tagline}</p>
              <div className="hero-cta">
                <Link className="btn btn-light" href={`/contact?topic=${c.cta.topic}`}>{c.cta.label}</Link>
                <a className="btn btn-outline-light" href="#services">See services</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container intro-grid">
          <p className="lead">{c.intro}</p>
          <p className="co-legal">{c.name}</p>
        </div>
      </section>

      <section className="section-tight" id="services">
        <div className="container">
          <div className="section-head"><h2>Services.</h2></div>
          <div className="svc-grid">
            {c.services.map((s) => (
              <article key={s.key} className="svc-card">
                <span className="svc-icon"><Icon name={s.icon} /></span>
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container sibling">
          <p>Also from Ayolay Global Services: <strong>{sibling.short}</strong>. {sibling.tagline}</p>
          <SmartLink className="btn btn-ghost" href={companyUrl(sibling.slug)}>Visit {sibling.short}</SmartLink>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}

import Link from 'next/link';
import { Logo } from './Logo';
import { SmartLink } from './SmartLink';
import { companyUrl, groupUrl } from '@/lib/site';
import { contact, focusAreas } from '@/lib/content';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href={groupUrl('/')} className="brand"><Logo /><span className="brand-text"><strong>Ayolay</strong><small>Global Services Limited</small></span></Link>
          <p>People, environment, food security and a sustainable tomorrow.</p>
        </div>
        <div>
          <h4>Companies</h4>
          <ul>
            <li><SmartLink href={companyUrl('pulsecrest')}>Pulsecrest Farms and Agro Allied</SmartLink></li>
            <li><SmartLink href={companyUrl('crestlynk')}>Crestlynk Environmental Laboratories</SmartLink></li>
          </ul>
        </div>
        <div>
          <h4>Focus areas</h4>
          <ul>
            {focusAreas.slice(0, 4).map((f) => (<li key={f.title}><Link href={groupUrl('/#focus')}>{f.title}</Link></li>))}
          </ul>
        </div>
        <div>
          <h4>Head office</h4>
          <ul>
            <li>{contact.address}</li>
            <li>{contact.reach}</li>
            <li><a href={contact.phoneHref}>{contact.phone}</a></li>
            <li><Link href={groupUrl('/contact')}>Send an enquiry</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {new Date().getFullYear()} Ayolay Global Services Limited</span>
      </div>
      <div className="footer-mark" aria-hidden="true">Ayolay</div>
    </footer>
  );
}

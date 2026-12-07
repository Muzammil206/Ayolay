import type { Metadata } from 'next';
import { Phone, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { contact } from '@/lib/content';

export const metadata: Metadata = { title: 'Contact' };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams;
  return (
    <section className="section-tight contact">
      <div className="container contact-grid">
        <div className="contact-side">
          <h1>Tell us what you need.</h1>
          <p>Choose the topic that fits and we will route your enquiry to the right company.</p>
          <ul>
            <li><MapPin size={20} aria-hidden="true" /><span><strong>Head office</strong><br />{contact.address}<br />{contact.reach}</span></li>
            <li><Phone size={20} aria-hidden="true" /><span><strong>Phone</strong><br /><a href={contact.phoneHref}>{contact.phone}</a></span></li>
          </ul>
        </div>
        <div className="contact-card">
          <ContactForm initialTopic={topic ?? 'group'} />
        </div>
      </div>
    </section>
  );
}

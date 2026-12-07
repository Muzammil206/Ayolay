'use client';

import { useState } from 'react';

const topics = [
  { v: 'lab', l: 'Laboratory testing or environmental consulting (Crestlynk)' },
  { v: 'farm', l: 'Farm produce, supply or partnership (Pulsecrest)' },
  { v: 'group', l: 'Partnership or general enquiry (Ayolay Group)' },
];

export function ContactForm({ initialTopic }: { initialTopic: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [msg, setMsg] = useState('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setState('done');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Something went wrong.');
      setState('error');
    }
  }

  if (state === 'done') {
    return (
      <div className="form-done" role="status">
        <h3>Enquiry sent</h3>
        <p>Thank you. The right team will reply to the email address you gave.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="form" noValidate={false}>
      <label>
        What do you need help with?
        <select name="topic" defaultValue={topics.some((t) => t.v === initialTopic) ? initialTopic : 'group'}>
          {topics.map((t) => <option key={t.v} value={t.v}>{t.l}</option>)}
        </select>
      </label>
      <div className="form-row">
        <label>Full name<input name="name" required autoComplete="name" /></label>
        <label>Organisation<input name="organisation" autoComplete="organization" /></label>
      </div>
      <div className="form-row">
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
      </div>
      <label>
        Message
        <textarea name="message" rows={5} required minLength={10} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {state === 'error' && <p className="form-error" role="alert">{msg}</p>}
      <button className="btn btn-primary" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending...' : 'Send enquiry'}
      </button>
    </form>
  );
}

import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });

  // Honeypot: bots fill the hidden field.
  if (body.website) return NextResponse.json({ ok: true });

  const { name, email, message, topic } = body as Record<string, string>;
  if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email ?? '') || (message ?? '').trim().length < 10) {
    return NextResponse.json({ error: 'Please add your name, a valid email and a message.' }, { status: 400 });
  }

  // TODO: deliver the enquiry (Resend, SMTP or CRM). Route by `topic`: lab -> Crestlynk, farm -> Pulsecrest, group -> Ayolay.
  console.log('[enquiry]', { topic, name, email });
  return NextResponse.json({ ok: true });
}

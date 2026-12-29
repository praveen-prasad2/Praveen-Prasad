import { NextResponse } from 'next/server';

/**
 * Contact form endpoint. Sends the enquiry by email through Resend (https://resend.com) when these
 * environment variables are set in Vercel:
 *   RESEND_API_KEY   – your Resend API key
 *   CONTACT_TO       – where enquiries go (e.g. your Gmail)
 *   CONTACT_FROM     – a sender on a domain verified in Resend, e.g. "Website <hello@praveenprasad.in>"
 * Without them it answers 503, and the form falls back to opening the visitor's email app.
 */

const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot filled in: pretend it worked and drop it.
  if (clean(body.company_website, 200)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 120),
    phone: clean(body.phone, 40),
    service: clean(body.service, 120),
    budget: clean(body.budget, 60),
    message: clean(body.message, 5000),
  };
  if (!lead.name || !lead.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: 'Please fill in your name, a valid email and a message.' }, { status: 422 });
  }

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    return NextResponse.json({ error: 'Email is not configured' }, { status: 503 });
  }

  const rows = Object.entries(lead)
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0">${escape(v || '-').replace(/\n/g, '<br>')}</td></tr>`)
    .join('');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      reply_to: lead.email,
      subject: `New connection: ${lead.name}${lead.company ? ` (${lead.company})` : ''}`,
      html: `<h2>New enquiry from praveenprasad.in</h2><table>${rows}</table>`,
    }),
  });

  if (!res.ok) return NextResponse.json({ error: 'Could not send' }, { status: 502 });
  return NextResponse.json({ ok: true });
}

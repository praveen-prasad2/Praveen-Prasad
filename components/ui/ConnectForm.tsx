'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { COPY, PERSON } from '@/data/network';
import { useNetwork } from '@/lib/store';
import MagneticButton from './MagneticButton';

const C = COPY.contact;
type State = 'idle' | 'sending' | 'done' | 'mail' | 'error';

const field = 'h-12 w-full rounded-panel border border-line bg-void px-3.5 text-[15px] text-ink placeholder:text-ink-faint transition-colors focus:border-ink-muted focus:outline-none';

/** The visitor's node joins the network: a connection draws to Praveen and a signal runs along it. */
function Connection({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 320 90" className="mt-6 w-full max-w-sm" role="img" aria-label={C.success}>
      <motion.line x1="40" y1="45" x2="280" y2="45" stroke="#FB923C" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, ease: 'easeInOut' }} />
      <motion.circle r="3.5" cy="45" fill="#fff" initial={{ cx: 40, opacity: 0 }} animate={{ cx: [40, 280], opacity: [0, 1, 1, 0] }} transition={{ delay: 0.9, duration: 1.1, repeat: 2, repeatDelay: 0.6 }} />
      <circle cx="40" cy="45" r="7" fill="#FB923C" />
      <circle cx="40" cy="45" r="12" fill="none" stroke="#FB923C" strokeOpacity="0.5" />
      <circle cx="280" cy="45" r="9" fill="#F5F5F4" />
      <circle cx="280" cy="45" r="15" fill="none" stroke="#F5F5F4" strokeOpacity="0.4" />
      <text x="40" y="80" textAnchor="middle" className="fill-ink-muted font-mono text-[10px] uppercase">
        {name.length > 14 ? `${name.slice(0, 13)}…` : name}
      </text>
      <text x="280" y="80" textAnchor="middle" className="fill-ink-muted font-mono text-[10px] uppercase">
        {PERSON.name}
      </text>
    </svg>
  );
}

/** "Add yourself to the network": the contact form. Sends through /api/contact (Resend). */
export default function ConnectForm() {
  const [state, setState] = useState<State>('idle');
  const [name, setName] = useState('');
  const set = useNetwork((s) => s.set);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState('sending');
    const visitor = data.name?.trim().split(/\s+/)[0] || C.visitor;
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (res.ok) {
        setName(visitor);
        set({ visitor });
        setState('done');
        form.reset();
      } else if (res.status === 503) {
        // Email sending is not configured: hand the message to the visitor's mail app instead.
        const body = `${data.message}\n\n${data.name}${data.company ? `, ${data.company}` : ''}\n${data.email}`;
        window.location.href = `mailto:${PERSON.email}?subject=${encodeURIComponent(`Hello from ${data.name}`)}&body=${encodeURIComponent(body)}`;
        setName(visitor);
        set({ visitor });
        setState('mail');
      } else setState('error');
    } catch {
      setState('error');
    }
  }

  return (
    <AnimatePresence mode="wait">
      {state === 'done' || state === 'mail' ? (
        <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="panel p-6 md:p-8" role="status">
          <p className="label !text-ai">{state === 'mail' ? C.mailFallback : C.success}</p>
          <p className="mt-3 font-display text-3xl leading-tight">{C.success}</p>
          <Connection name={name} />
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -10 }} className="panel grid gap-4 p-6 md:grid-cols-2 md:p-8">
          <label className="grid gap-2">
            <span className="label">{C.name}</span>
            <input name="name" required autoComplete="name" maxLength={120} className={field} />
          </label>
          <label className="grid gap-2">
            <span className="label">{C.email}</span>
            <input name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="label">{C.company}</span>
            <input name="company" autoComplete="organization" maxLength={120} className={field} />
          </label>
          <label className="grid gap-2 md:col-span-2">
            <span className="label">{C.message}</span>
            <textarea name="message" required rows={5} maxLength={5000} className={`${field} h-auto py-3`} />
          </label>
          {/* Spam trap: people never see or fill this. */}
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div className="flex flex-wrap items-center gap-4 md:col-span-2">
            <MagneticButton type="submit" disabled={state === 'sending'}>
              {state === 'sending' ? C.sending : C.submit} <ArrowRight size={17} aria-hidden="true" />
            </MagneticButton>
            {state === 'error' && (
              <p role="alert" className="text-sm text-ai">
                {C.error}{' '}
                <a className="link-underline" href={`mailto:${PERSON.email}`}>
                  {PERSON.email}
                </a>
              </p>
            )}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

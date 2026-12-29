'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp, X } from 'lucide-react';
import { COPY } from '@/data/network';
import { network, useNetwork } from '@/lib/store';
import { cn } from '@/lib/cn';

const C = COPY.ask;

type Source = { id: string; label: string; href: string };
type Message = { role: 'user' | 'assistant'; text: string; sources?: Source[]; error?: boolean; done?: boolean };

/** Messages streamed by /api/ask, one JSON object per line. */
type Chunk = { type: 'sources'; sources: Source[]; nodes: string[] } | { type: 'text'; text: string } | { type: 'done' } | { type: 'error'; message: string };

/**
 * "Ask the network": a small RAG chat. While it answers, the nodes it is reading from light up in the
 * network, and the answer ends with source chips. "/" opens it from anywhere; Esc closes it.
 */
export default function AskTheNetwork() {
  const open = useNetwork((s) => s.chatOpen);
  const selected = useNetwork((s) => s.selected);
  const set = useNetwork((s) => s.set);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const home = usePathname() === '/';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        set({ chatOpen: true });
      } else if (e.key === 'Escape' && network().chatOpen) {
        set({ chatOpen: false });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [set]);

  useEffect(() => {
    if (open) setTimeout(() => field.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages]);

  const update = (fn: (m: Message) => Message) => setMessages((all) => [...all.slice(0, -1), fn(all[all.length - 1])]);

  async function ask(question: string) {
    const q = question.trim();
    if (busy) return;
    if (q.length < 3) {
      setMessages((m) => [...m, { role: 'assistant', text: C.errors.short, error: true, done: true }]);
      return;
    }
    setInput('');
    setBusy(true);
    setMessages((m) => [...m, { role: 'user', text: q }, { role: 'assistant', text: '' }]);
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q }) });
      if (!res.ok || !res.body) throw new Error(res.status === 429 ? 'rate' : 'failed');
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          if (!line.trim()) continue;
          const chunk = JSON.parse(line) as Chunk;
          if (chunk.type === 'sources') {
            set({ thinking: chunk.nodes });
            update((m) => ({ ...m, sources: chunk.sources }));
          } else if (chunk.type === 'text') {
            update((m) => ({ ...m, text: m.text + chunk.text }));
          } else if (chunk.type === 'error') {
            update((m) => ({ ...m, text: m.text || C.errors.failed, error: !m.text }));
          }
        }
      }
      update((m) => ({ ...m, done: true, text: m.text || C.errors.failed }));
    } catch (error) {
      update((m) => ({ ...m, text: (error as Error).message === 'rate' ? C.errors.rate : C.errors.failed, error: true, done: true }));
    } finally {
      setBusy(false);
      // Let the lit nodes linger for a moment after the answer.
      setTimeout(() => set({ thinking: [] }), 2500);
    }
  }

  const openSource = (s: Source) => {
    if (home && network().view === 'network') {
      set({ chatOpen: false });
      network().select(s.id);
    } else router.push(s.href);
  };

  return (
    <>
      <AnimatePresence>
        {!open && !selected && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            onClick={() => set({ chatOpen: true })}
            data-print-hide
            className="group fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-full border border-line bg-fog py-2 pl-2 pr-4 shadow-[0_10px_40px_rgba(0,0,0,0.5)] transition-colors hover:border-ai/60"
            aria-keyshortcuts="/"
          >
            <span aria-hidden="true" className="relative grid h-8 w-8 place-items-center">
              <span className="slow-pulse absolute inset-0 rounded-full bg-ai/25" />
              <span className="h-3 w-3 rounded-full bg-ai shadow-[0_0_16px_#FB923C]" />
            </span>
            <span className="text-sm font-medium">{C.button}</span>
            <kbd className="hidden rounded border border-line px-1.5 font-mono text-[10px] text-ink-faint md:inline">/</kbd>
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-modal="false"
            aria-labelledby="ask-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="panel fixed inset-x-3 bottom-3 z-[60] flex h-[min(600px,calc(100svh-96px))] flex-col overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:inset-x-auto sm:right-5 sm:w-[400px]"
          >
            <header className="flex items-center justify-between border-b border-line px-4 py-3">
              <h2 id="ask-title" className="flex items-center gap-2.5 font-display text-lg">
                <span aria-hidden="true" className={cn('h-2.5 w-2.5 rounded-full bg-ai', busy && 'slow-pulse')} />
                {C.title}
              </h2>
              <button type="button" onClick={() => set({ chatOpen: false })} aria-label={C.close} className="grid h-8 w-8 place-items-center rounded-panel border border-line text-ink-muted hover:text-ink">
                <X size={16} aria-hidden="true" />
              </button>
            </header>

            <div ref={log} className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4" aria-live="polite" data-lenis-prevent>
              {!messages.length && (
                <>
                  <p className="text-sm leading-relaxed text-ink-muted">{C.intro}</p>
                  <ul aria-label={COPY.labels.suggestions} className="space-y-2">
                    {C.suggestions.map((s) => (
                      <li key={s}>
                        <button type="button" onClick={() => ask(s)} className="w-full rounded-panel border border-line px-3 py-2.5 text-left text-sm text-ink transition-colors hover:border-ink-muted">
                          {s}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {messages.map((m, i) =>
                m.role === 'user' ? (
                  <p key={i} className="ml-auto w-fit max-w-[85%] rounded-panel bg-ink px-3 py-2 text-sm text-void">
                    {m.text}
                  </p>
                ) : (
                  <div key={i} className="max-w-[92%]">
                    {m.text ? (
                      <p className={cn('whitespace-pre-line text-sm leading-relaxed', m.error ? 'text-ai' : 'text-ink')}>{m.text}</p>
                    ) : (
                      <p className="label flex items-center gap-2">
                        <span className="slow-pulse h-1.5 w-1.5 rounded-full bg-ai" /> {C.thinking}
                      </p>
                    )}
                    {m.sources && m.sources.length > 0 && m.done && (
                      <ul aria-label={COPY.labels.sources} className="mt-2.5 flex flex-wrap gap-1.5">
                        {m.sources.map((s) => (
                          <li key={s.id}>
                            <button type="button" onClick={() => openSource(s)} className="chip !text-[10px] transition-colors hover:border-ink-muted hover:text-ink">
                              {C.from}: {s.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )
              )}
            </div>

            <form
              className="border-t border-line p-3"
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
            >
              <div className="flex gap-2">
                <label htmlFor="ask-input" className="sr-only">
                  {C.title}
                </label>
                <input
                  id="ask-input"
                  ref={field}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={300}
                  placeholder={C.placeholder}
                  className="h-11 min-w-0 flex-1 rounded-panel border border-line bg-void px-3 text-sm text-ink placeholder:text-ink-faint focus:border-ink-muted focus:outline-none"
                />
                <button type="submit" disabled={busy || !input.trim()} aria-label={C.send} className="grid h-11 w-11 place-items-center rounded-panel bg-ink text-void disabled:opacity-40">
                  <ArrowUp size={17} aria-hidden="true" />
                </button>
              </div>
              <p className="mt-2 text-[11px] text-ink-faint">{C.disclaimer}</p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

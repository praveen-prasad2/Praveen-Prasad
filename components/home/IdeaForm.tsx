'use client';

import { useRef, useState } from 'react';
import type { HOME } from '@/content/content';
import Bubble from '@/components/story/Bubble';

/** The empty bubble. Text comes in as props, so the content file stays out of the browser bundle. Send opens a prefilled email; without JavaScript the plain mailto form still works. */
export default function IdeaForm({ copy: C, email, buttonClassName }: { copy: typeof HOME.contact; email: string; buttonClassName: string }) {
  const field = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState<string>(C.hint);
  const [error, setError] = useState(false);

  return (
    <form
      action={`mailto:${email}`}
      method="get"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const idea = field.current?.value.trim();
        setError(!idea);
        setStatus(idea ? C.sent : C.empty);
        if (!idea) return field.current?.focus();
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(C.subject)}&body=${encodeURIComponent(idea)}`;
      }}
    >
      <input type="hidden" name="subject" value={C.subject} />
      <Bubble contentClassName="p-5 sm:p-8">
        <label htmlFor="idea" className="sr-only">
          {C.fieldLabel}
        </label>
        <div className="relative font-display text-[1.7rem] leading-[1.2] sm:text-[2.6rem]">
          <textarea
            ref={field}
            id="idea"
            name="body"
            rows={3}
            required
            aria-describedby="idea-status"
            aria-invalid={error}
            placeholder={C.placeholder}
            className="block w-full resize-y rounded-lg bg-transparent font-display text-[1.7rem] font-medium leading-[1.2] tracking-[-0.025em] text-ink caret-ink placeholder:text-[#5C4A12] placeholder:opacity-100 sm:text-[2.6rem]"
          />
          <span className="idea-cursor" aria-hidden="true" />
        </div>
        <div className="mt-4 flex justify-end">
          <button type="submit" className={buttonClassName}>
            {C.send}
          </button>
        </div>
      </Bubble>
      <p id="idea-status" role="status" className={`pt-3 ${error ? 'font-semibold' : 'text-ink-muted'}`}>
        {status}
      </p>
    </form>
  );
}

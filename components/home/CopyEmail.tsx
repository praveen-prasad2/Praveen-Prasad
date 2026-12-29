'use client';

import { useState } from 'react';
import { HOME, PERSON } from '@/content/content';
import { buttonClass } from '@/components/ui/button';

const C = HOME.contact;

export default function CopyEmail() {
  const [label, setLabel] = useState<string>(C.copy);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setLabel(C.copied);
    } catch {
      setLabel(C.copyFailed);
    }
    setTimeout(() => setLabel(C.copy), 2500);
  };
  return (
    <button type="button" onClick={copy} aria-live="polite" className={buttonClass('secondary', 'h-11 px-4 text-[16px]')}>
      {label}
      {label === C.copy && <span className="sr-only"> {PERSON.email}</span>}
    </button>
  );
}

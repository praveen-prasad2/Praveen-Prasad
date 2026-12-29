'use client';

import { useState } from 'react';
type Labels = { copy: string; copied: string; copyFailed: string };

export default function CopyEmail({ labels: C, email, className }: { labels: Labels; email: string; className: string }) {
  const [label, setLabel] = useState<string>(C.copy);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel(C.copied);
    } catch {
      setLabel(C.copyFailed);
    }
    setTimeout(() => setLabel(C.copy), 2500);
  };
  return (
    <button type="button" onClick={copy} aria-live="polite" className={className}>
      {label}
      {label === C.copy && <span className="sr-only"> {email}</span>}
    </button>
  );
}

'use client';

import { Printer } from 'lucide-react';
import { buttonClass } from './button';

/** Opens the browser's print dialog, where "Save as PDF" downloads the résumé. */
export default function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={buttonClass('primary')} data-print-hide>
      <Printer size={17} aria-hidden="true" /> {label}
    </button>
  );
}

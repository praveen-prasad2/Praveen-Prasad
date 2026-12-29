import { Download } from 'lucide-react';
import { PERSON } from '@/content/content';
import { buttonClass } from './button';

/** Downloads public/resume.pdf, which is printed from /resume (see README). */
export default function ResumeDownload({ label }: { label: string }) {
  return (
    <a href={PERSON.resume} download className={buttonClass('primary')} data-print-hide>
      <Download size={18} aria-hidden="true" /> {label}
    </a>
  );
}

import { cn } from '@/lib/cn';
import './story.css';

/** The bubble: a coloured sheet with a tail. Everything it turns into is drawn on top of that sheet. */
export default function Bubble({ live, panel, className, contentClassName, children }: { live?: boolean; panel?: boolean; className?: string; contentClassName?: string; children: React.ReactNode }) {
  return (
    <div className={cn('bubble', live && 'is-live', panel && 'bubble-panel', className)}>
      <span className="bubble-sheet" aria-hidden="true" />
      <svg className="bubble-tail" viewBox="0 0 62 46" aria-hidden="true">
        <path d="M0 0H62V1C44 1 22 23 9 41 5 47 0 45 0 38Z" />
      </svg>
      <div className={cn('bubble-content', contentClassName)}>{children}</div>
    </div>
  );
}

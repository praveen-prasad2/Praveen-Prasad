import { cn } from '@/lib/cn';

/** Button styles, shared by server and client components. */
export const buttonClass = (variant: 'primary' | 'secondary' = 'primary', className?: string) =>
  cn(
    'inline-flex h-12 items-center justify-center gap-2 rounded-panel px-6 text-[15px] font-medium transition-colors duration-200 disabled:opacity-50',
    variant === 'primary' ? 'bg-ink text-void hover:bg-white' : 'border border-line-strong text-ink hover:border-ink hover:bg-fog',
    className
  );

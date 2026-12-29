import { cn } from '@/lib/cn';

/** Button styles, shared by server and client components. */
export const buttonClass = (variant: 'primary' | 'secondary' = 'primary', className?: string) =>
  cn(
    'inline-flex h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-control px-6 text-[17px] font-semibold transition-colors duration-200',
    variant === 'primary' ? 'bg-ink text-white hover:bg-ink-soft' : 'border-[1.5px] border-line-strong bg-surface text-ink hover:border-ink',
    className
  );

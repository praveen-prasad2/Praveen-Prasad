import Image from 'next/image';
import type { NetworkNode } from '@/data/network';
import { COPY } from '@/data/network';
import { cn } from '@/lib/cn';

/** A project's screenshot, in a thin browser frame. Placeholders are labelled as such. */
export default function ProjectShot({ node, className, priority, sizes = '(min-width: 1024px) 440px, 100vw' }: { node: NetworkNode; className?: string; priority?: boolean; sizes?: string }) {
  if (!node.image) return null;
  const svg = node.image.endsWith('.svg');
  return (
    <figure className={cn('overflow-hidden rounded-panel border border-line bg-void', className)}>
      <div aria-hidden="true" className="flex h-6 items-center gap-1.5 border-b border-line px-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
        <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
        <span className="h-1.5 w-1.5 rounded-full bg-line-strong" />
      </div>
      <div className="relative aspect-[16/10]">
        {svg ? (
          // Placeholder drawings are plain SVG files: no optimisation needed.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={node.image} alt={node.imageAlt ?? node.label} className="absolute inset-0 h-full w-full object-cover" loading={priority ? 'eager' : 'lazy'} />
        ) : (
          <Image src={node.image} alt={node.imageAlt ?? node.label} fill priority={priority} sizes={sizes} className="object-cover object-top" />
        )}
      </div>
      {node.placeholder && <figcaption className="label border-t border-line px-3 py-2 !text-[10px] !text-ink-faint">{COPY.panel.placeholder}</figcaption>}
    </figure>
  );
}

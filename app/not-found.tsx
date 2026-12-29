import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { COPY } from '@/data/network';
import { buttonClass } from '@/components/ui/button';

const C = COPY.pages.notFound;

export default function NotFound() {
  return (
    <section className="container flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <p className="label flex items-center gap-3">
        <span aria-hidden="true" className="slow-pulse h-2 w-2 rounded-full border border-dashed border-ai" /> 404
      </p>
      <h1 className="mt-5 text-6xl md:text-8xl">{C.title}</h1>
      <p className="lead mt-5">{C.text}</p>
      <Link href="/" className={`${buttonClass('primary')} mt-10`}>
        <ArrowLeft size={17} aria-hidden="true" /> {C.back}
      </Link>
    </section>
  );
}

import Link from 'next/link';
import { PAGES } from '@/content/content';
import { buttonClass } from '@/components/ui/button';

const C = PAGES.notFound;

export default function NotFound() {
  return (
    <section className="container flex min-h-[70svh] flex-col items-start justify-center py-20">
      <h1 className="text-[2.6rem] leading-[1.05] md:text-[4.25rem]">{C.title}</h1>
      <p className="lead mt-5">{C.text}</p>
      <Link href="/" className={buttonClass('primary', 'mt-8')}>
        {C.back}
      </Link>
    </section>
  );
}

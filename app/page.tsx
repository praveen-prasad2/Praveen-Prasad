import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { HOME, JOBS, PERSON, SOCIALS, STACK, TESTIMONIALS } from '@/content/content';
import { buttonClass } from '@/components/ui/button';
import CopyEmail from '@/components/home/CopyEmail';
import IdeaForm from '@/components/home/IdeaForm';
import Offers from '@/components/home/Offers';
import Work from '@/components/home/Work';
import Bubble from '@/components/story/Bubble';
import HeroBubble from '@/components/story/HeroBubble';
import HowMotion from '@/components/story/HowMotion';
import Story from '@/components/story/Story';
import InView from '@/components/ui/InView';
import { Stage } from '@/components/story/Stages';

const { cta, hero, proof, how, ventures, about, testimonials, contact } = HOME;

export default function Home() {
  return (
    <>
      <section className="container grid items-center gap-9 pb-14 pt-8 sm:gap-12 md:pt-16 lg:min-h-[calc(88svh-68px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:py-12">
        <div>
          <h1 className="text-[2.6rem] leading-[1.02] sm:text-[3.6rem] xl:text-[4.5rem]">
            {hero.title.map((line) => (
              <span key={line} className="block">
                {line}{' '}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-[46ch] text-[18px] text-ink-muted md:mt-7 md:text-[20px]">{hero.text}</p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-9">
            <Link href={cta.primary.href} className={buttonClass('primary', 'px-4 sm:px-6')}>
              {cta.primary.label}
            </Link>
            <Link href={cta.secondary.href} className={buttonClass('secondary', 'px-4 sm:px-6')}>
              {cta.secondary.label}
            </Link>
          </div>
        </div>
        <div role="img" aria-label={hero.visualLabel}>
          <div aria-hidden="true">
            <HeroBubble />
          </div>
        </div>
      </section>

      <section aria-label={proof.label} className="border-y border-line">
        <ul className="container flex flex-col gap-1 py-6 sm:flex-row sm:flex-wrap sm:gap-x-14">
          {proof.items.map((p) => (
            <li key={p.text} className="text-ink-muted">
              <strong className="font-semibold text-ink">{p.strong}</strong> {p.text}
            </li>
          ))}
        </ul>
      </section>

      <HowMotion id={how.id} className="section" aria-labelledby="how-title">
        <div className="container">
          <h2 id="how-title" className="h2 max-w-3xl">
            {how.title}
          </h2>
          <p className="lead mt-4">{how.text}</p>
          <div className="how-track mt-14 md:mt-20">
            <div className="how-pin">
              <div>
                <p className="how-names" aria-hidden="true">
                  {how.steps.map((s) => (
                    <span key={s.name}>{s.name}</span>
                  ))}
                </p>
                <ol className="how-steps space-y-20 md:space-y-32">
                  {how.steps.map((s) => (
                    <li key={s.name} className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
                      <div>
                        <h3 className="text-[1.9rem] leading-tight md:text-[2.5rem]">{s.name}</h3>
                        <p className="mt-3 text-[1.2rem] font-semibold leading-snug md:text-[1.35rem]">{s.line}</p>
                        <p className="mt-3 max-w-[44ch] text-ink-muted">{s.text}</p>
                      </div>
                      <div className="step-visual w-full max-w-[640px] lg:justify-self-end">
                        <Stage visual={s.visual} alt={s.alt} />
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <Story />
            </div>
          </div>
        </div>
      </HowMotion>

      <div className="border-t border-line">
        <Work />
      </div>

      <Offers />

      <section id={ventures.id} className="section border-t border-line" aria-labelledby="ventures-title">
        <div className="container">
          <h2 id="ventures-title" className="h2">
            {ventures.title}
          </h2>
          <ul className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-12">
            {ventures.items.map((v) => (
              <li key={v.name} className="flex flex-col">
                <div className="flex-1 border-t border-line-strong pt-5">
                  <h3 className="text-[1.6rem]">{v.name}</h3>
                  <p className="font-medium">{v.role}</p>
                  <p className="mt-2 text-ink-muted">{v.text}</p>
                  {!v.url && (
                    <InView className="orbit">
                      <Bubble className="mt-5 w-fit [--radius:24px]" contentClassName="px-7 py-4">
                        <span aria-hidden="true" className="typing-dots">
                          <i />
                          <i />
                          <i />
                        </span>
                      </Bubble>
                    </InView>
                  )}
                  {v.url && (
                    <a href={v.url} target="_blank" rel="noopener noreferrer" className="link mt-2 inline-flex items-center gap-1 py-2 font-semibold">
                      {v.linkLabel} <ArrowUpRight size={18} aria-hidden="true" />
                      <span className="sr-only">{HOME.work.labels.newTab}</span>
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={about.id} className="section border-t border-line bg-surface" aria-labelledby="about-title">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-20">
          <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-panel bg-slate-1">
            {PERSON.photo ? (
              <Image src={PERSON.photo} alt={PERSON.photoAlt} fill sizes="360px" className="object-cover" />
            ) : (
              <p className="absolute inset-3 grid place-items-center rounded-lg border-2 border-dashed border-slate-3 p-6 text-center">{about.photoMissing}</p>
            )}
          </div>
          <div>
            <h2 id="about-title" className="h2">
              {about.title}
            </h2>
            <p className="mt-6 max-w-read text-[18px] md:text-[20px]">{about.text}</p>
            <h3 className="sr-only">{about.timelineLabel}</h3>
            <ul className="mt-9 border-y border-line">
              {JOBS.map((j) => (
                <li key={j.org} className="flex flex-col border-line py-4 sm:flex-row sm:justify-between [&+&]:border-t">
                  <span>
                    <strong className="font-semibold">{j.role}</strong>, {j.org}
                  </span>
                  <span className="text-ink-muted">
                    {j.from} – {j.to}
                  </span>
                </li>
              ))}
            </ul>
            <a href={PERSON.resume} download className={buttonClass('secondary', 'mt-8')}>
              <Download size={18} aria-hidden="true" /> {about.resume}
            </a>
            <h3 className="mt-12 text-[1.35rem]">{about.stackLabel}</h3>
            <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {STACK.map((s) => (
                <div key={s.group}>
                  <dt className="font-semibold">{s.group}</dt>
                  <dd className="text-ink-muted">{s.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id={testimonials.id} className="section border-t border-line" aria-labelledby="testimonials-title">
        <div className="container">
          <h2 id="testimonials-title" className="h2 max-w-3xl">
            {testimonials.title}
          </h2>
          <ul className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-3 lg:gap-12">
            {TESTIMONIALS.map((t) => (
              <li key={t.id} className="border-t border-line-strong pt-6">
                <figure className="flex h-full flex-col">
                  <blockquote className="font-display text-[1.35rem] font-medium leading-[1.4] tracking-[-0.015em]">“{t.quote}”</blockquote>
                  <figcaption className="mt-auto pt-6">
                    <span className="block font-semibold">{t.name}</span>
                    <span className="text-ink-muted">{t.role}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id={contact.id} className="section border-t border-line" aria-labelledby="contact-title">
        <div className="container max-w-[960px]">
          <h2 id="contact-title" className="text-[2.6rem] leading-[1.02] md:text-[4.25rem]">
            {contact.title}
          </h2>
          <p className="lead mt-4">{contact.text}</p>
          <InView className="idea-return mt-10">
            <IdeaForm copy={contact} email={PERSON.email} buttonClassName={buttonClass('primary', 'px-8')} />
          </InView>
          <div className="mt-12 grid gap-8 border-t border-line-strong pt-8 md:grid-cols-2">
            <div>
              <h3 className="text-[1.2rem]">{contact.emailLabel}</h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a href={`mailto:${PERSON.email}`} className="link break-all py-2">
                  {PERSON.email}
                </a>
                <CopyEmail labels={{ copy: contact.copy, copied: contact.copied, copyFailed: contact.copyFailed }} email={PERSON.email} className={buttonClass('secondary', 'h-11 px-4 text-[16px]')} />
              </div>
            </div>
            <div>
              <h3 className="text-[1.2rem]">{contact.socialsLabel}</h3>
              <ul className="mt-2 flex flex-wrap gap-x-6">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
                      {s.label}
                      <span className="sr-only"> {HOME.work.labels.newTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

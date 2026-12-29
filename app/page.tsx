import { COPY, CONTACT_LINKS, PERSON } from '@/data/network';
import NetworkStage from '@/components/network/NetworkStage';
import ClassicView from '@/components/ui/ClassicView';
import ConnectForm from '@/components/ui/ConnectForm';
import ExploreUI from '@/components/ui/ExploreUI';
import Hero from '@/components/ui/Hero';
import Loader from '@/components/ui/Loader';

const C = COPY.contact;

/**
 * Home: loader → hero over the live network → Explore mode (full screen) → the Classic content
 * (server-rendered for search engines and screen readers) → "Add yourself to the network".
 * The header's Network / Classic toggle decides whether the live network runs at all.
 */
export default function Home() {
  return (
    <>
      <Loader />
      <NetworkStage />
      <Hero />
      <ClassicView />

      {/* Contact: the network shows through, so the visitor's node can join it. */}
      <section id={C.id} data-stage-through className="relative z-10 border-t border-line py-24 md:py-32" aria-labelledby="contact-title">
        <div className="container grid gap-12 lg:grid-cols-[minmax(0,560px)_1fr]">
          <div>
            <p className="label">{C.label}</p>
            <h2 id="contact-title" className="mt-5 text-5xl leading-[0.98] md:text-7xl">
              {C.title}
            </h2>
            <p className="lead mt-6 max-w-lg">{C.lead}</p>
            <div className="mt-10">
              <ConnectForm />
            </div>
            <p className="label mt-10">{C.linksLabel}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {CONTACT_LINKS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} {...(c.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} className="chip !text-ink transition-colors hover:border-ink-muted">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-start gap-3 text-[15px] text-ink-muted">
              <span className="label shrink-0 pt-0.5">{C.statusLabel}</span>
              {PERSON.status}
            </p>
          </div>
        </div>
      </section>

      <ExploreUI />
    </>
  );
}

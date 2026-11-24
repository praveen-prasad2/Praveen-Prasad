'use client';

import { useCallback, useState } from 'react';
import Intro from '@/components/site/Intro';
import InkCursor from '@/components/site/InkCursor';
import Ticker from '@/components/site/Ticker';
import Header from '@/components/site/Header';
import Hero from '@/components/site/Hero';
import Quote from '@/components/site/Quote';
import Pitch from '@/components/site/Pitch';
import Work from '@/components/site/Work';
import Faq from '@/components/site/Faq';
import Contact from '@/components/site/Contact';
import Footer from '@/components/site/Footer';
import Envelope from '@/components/site/Envelope';

export default function Home() {
  const [ready, setReady] = useState(false);
  const onReveal = useCallback(() => setReady(true), []);

  return (
    <>
      <Intro onReveal={onReveal} />
      <InkCursor />
      <Ticker />
      <Header />
      <main id="main">
        <Hero ready={ready} />
        <Quote />
        <Pitch />
        <Work />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Envelope />
    </>
  );
}

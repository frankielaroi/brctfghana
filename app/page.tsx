'use client';

import { Preloader } from '@/components/Preloader';
import { MatrixCanvas } from '@/components/MatrixCanvas';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { Countdown } from '@/components/Countdown';
import { WhyBRCTF } from '@/components/WhyBRCTF';
import { Competition } from '@/components/Competition';
import { ChallengeTracks } from '@/components/ChallengeTracks';
import { Prizes } from '@/components/Prizes';
import { PreviousEvents } from '@/components/PreviousEvents';
import { Timeline } from '@/components/Timeline';
import { CyberSummit } from '@/components/CyberSummit';
import { Speakers } from '@/components/Speakers';
import { Eligibility } from '@/components/Eligibility';
import { Partners } from '@/components/Partners';
import { RegisterCTA } from '@/components/RegisterCTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Preloader />
      <MatrixCanvas />
      <Navigation />
      <Hero />
      <Countdown />
      <WhyBRCTF />
      <Competition />
      <ChallengeTracks />
      <Prizes />
      <PreviousEvents />
      <Timeline />
      <CyberSummit />
      <Speakers />
      <Eligibility />
      <Partners />
      <RegisterCTA />
      <Footer />
    </>
  );
}

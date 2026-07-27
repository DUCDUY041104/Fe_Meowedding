import React from 'react';
import Hero from './Hero';
import Stats from '../../components/Stats';
import AlbumShowcase from './AlbumShowcase';
import LeatherSamplesGrid from './LeatherSamplesGrid';
import LeatherSamplesAccordion from './LeatherSamplesAccordion';
import Contact from '../../components/Contact';
import Instagram from '../../components/Instagram';

export default function Albums() {
  return (
    <main className="w-full">
      <Hero />
      <Stats />
      <AlbumShowcase />
      <LeatherSamplesGrid />
      <LeatherSamplesAccordion />
      <Contact />
      <Instagram />
    </main>
  );
}

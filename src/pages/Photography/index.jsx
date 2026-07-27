import React from 'react';
import Hero from './Hero';
import Stats from '../../components/Stats';
import Gallery from './Gallery';
import Testimonials from '../../components/Testimonials';
import Contact from '../../components/Contact';
import Instagram from '../../components/Instagram';

export default function Photography() {
  return (
    <main className="w-full">
      <Hero />
      <Stats />
      <Gallery />
      <Testimonials />
      <Contact />
      <Instagram />
    </main>
  );
}

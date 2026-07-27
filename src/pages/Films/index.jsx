import React from 'react';
import Hero from './Hero';
import Stats from '../../components/Stats';
import FilmsGallery from './FilmsGallery';
import Testimonials from '../../components/Testimonials';
import Contact from '../../components/Contact';
import Instagram from '../../components/Instagram';

export default function Films() {
  return (
    <main className="w-full">
      <Hero />
      <Stats />
      <FilmsGallery />
      <Testimonials />
      <Contact />
      <Instagram />
    </main>
  );
}

import React from 'react';
import Hero from './Hero';
import Stats from '../../components/Stats';
import About from './About';
import Services from './Services';
import Gallery from './Gallery';
import Testimonials from '../../components/Testimonials';
import Contact from '../../components/Contact';
import Instagram from '../../components/Instagram';

export default function Home() {
  return (
    <main className="pt-[72px]">
      <Hero />
      <Stats />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Contact />
      <Instagram />
    </main>
  );
}

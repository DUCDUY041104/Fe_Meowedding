import React from 'react';
import Hero from './Hero';
import Stats from '../../components/Stats';
import FaqAccordion from './FaqAccordion';
import AvailabilityForm from '../../components/AvailabilityForm';

export default function Faqs() {
  return (
    <main className="w-full">
      <Hero />
      <Stats />
      <FaqAccordion />
      <AvailabilityForm />
    </main>
  );
}

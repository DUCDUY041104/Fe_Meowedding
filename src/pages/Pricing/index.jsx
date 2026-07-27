import React from 'react';
import Hero from './Hero';
import Stats from '../../components/Stats';
import Packages from './Packages';
import Individual from './Individual';
import AvailabilityForm from '../../components/AvailabilityForm';
import Instagram from '../../components/Instagram';

export default function Pricing() {
  return (
    <main className="w-full">
      <Hero />
      <Stats />
      <Packages />
      <Individual />
      <AvailabilityForm />
      <Instagram />
    </main>
  );
}

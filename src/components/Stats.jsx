import React from 'react';
import FadeIn from './animations/FadeIn';

export default function Stats() {
  return (
    <section className="bg-[#222] py-8 lg:py-6">
      <FadeIn className="flex w-full flex-wrap justify-center gap-8 lg:gap-16">
        <div className="flex items-center gap-4 text-white">
          <span className="font-inter text-3xl font-semibold lg:text-4xl">1037+</span>
          <div className="flex flex-col">
            <span className="font-inter text-sm font-semibold uppercase opacity-90 lg:text-base">Happy couples</span>
            <span className="font-inter text-xs opacity-60 lg:text-sm">Across Australia & Abroad</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-white">
          <span className="font-inter text-3xl font-semibold lg:text-4xl">13+</span>
          <div className="flex flex-col">
            <span className="font-inter text-sm font-semibold uppercase opacity-90 lg:text-base">Years of Experience</span>
            <span className="font-inter text-xs opacity-60 lg:text-sm">Photography & Videography</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-white">
          <span className="font-inter text-3xl font-semibold lg:text-4xl">500+</span>
          <div className="flex flex-col">
            <span className="font-inter text-sm font-semibold uppercase opacity-90 lg:text-base">Wedding Venues Captured</span>
            <span className="font-inter text-xs opacity-60 lg:text-sm">Across Australia & Abroad</span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-white">
          <span className="font-inter text-3xl font-semibold lg:text-4xl">200+</span>
          <div className="flex flex-col">
            <span className="font-inter text-sm font-semibold uppercase opacity-90 lg:text-base">5 Stars Reviews</span>
            <span className="font-inter text-xs opacity-60 lg:text-sm">Google Reviews</span>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

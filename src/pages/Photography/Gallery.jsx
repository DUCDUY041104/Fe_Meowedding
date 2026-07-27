import React, { useState } from 'react';
import FadeIn from '../../components/animations/FadeIn';

const galleryFilters = [
  'ALL',
  'ENGAGEMENT',
  'MATERNITY',
  'PRE-WEDDING',
  'FAMILY',
  'PORTRAITS',
  'COMMERCIAL',
  'EDITORIAL',
  'EVENTS',
];

const galleryItems = Array(12).fill({
  image: '/poster_5_up.jpg (4).png',
  names: 'Courtney + Mim',
  date: 'December 20, 2025',
});

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  return (
    <section className="bg-[#F2F2F2] py-16 lg:py-[60px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn className="mb-10 flex flex-col items-center text-center">
          <h2 className="mb-6 font-serif text-3xl font-bold capitalize text-[#333] lg:text-[36px]">Our Gallery</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {galleryFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 text-[11px] font-bold uppercase tracking-wider transition ${
                  activeFilter === filter
                    ? 'bg-[#222] text-white'
                    : 'bg-white text-[#333] hover:bg-gray-50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {galleryItems.map((item, i) => (
            <div key={i} className="group bg-white transition hover:shadow-md">
              <div className="aspect-square w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.names}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col items-center justify-center p-6 text-center">
                <h4 className="text-[15px] font-bold text-[#222]">{item.names}</h4>
                <p className="mt-1 text-[13px] text-[#888]">{item.date}</p>
              </div>
            </div>
          ))}
        </FadeIn>
        
        <div className="mt-12 flex justify-center">
          <button type="button" className="rounded-full border border-black/10 bg-white px-8 py-3 text-xs font-bold uppercase tracking-wider text-[#333] shadow-sm transition hover:bg-[#222] hover:text-white">
            View More
          </button>
        </div>
      </div>
    </section>
  );
}

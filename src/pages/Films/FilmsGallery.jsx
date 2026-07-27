import React, { useState } from 'react';
import FadeIn from '../../components/animations/FadeIn';

const galleryFilters = [
  'ALL',
  'ENGAGEMENT',
  'WEDDING',
  'PRE-WEDDING',
  'EVENTS',
  'COMMERCIAL',
  'PROMOTIONAL',
  'EDITORIAL',
];

const galleryItems = Array(12).fill({
  image: '/poster_5_up.jpg (5).png',
  names: 'Anne + Anthony',
  date: 'December 20, 2025',
});

const PlayIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export default function FilmsGallery() {
  const [activeFilter, setActiveFilter] = useState('ALL');

  return (
    <section className="bg-white py-16 lg:py-[60px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn className="mb-10 flex flex-col items-center text-center">
          <h2 className="mb-6 font-serif text-[32px] text-[#333] capitalize">Watch Our Love Stories</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {galleryFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 text-[14px] font-bold uppercase tracking-[0.4px] transition border ${
                  activeFilter === filter
                    ? 'bg-[#222] text-white border-[#222]'
                    : 'bg-white text-[#333] border-black/10 hover:bg-gray-50'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, i) => (
            <div key={i} className="group flex flex-col border border-black/10 bg-white transition hover:shadow-md">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.names}
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:opacity-90"
                />
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-[#222] backdrop-blur-sm transition group-hover:scale-110 group-hover:bg-white">
                    <PlayIcon className="h-5 w-5 ml-1" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-3 text-center">
                <h4 className="font-sans text-[18px] font-bold text-[#222]">{item.names}</h4>
                <p className="mt-0.5 font-sans text-[14.4px] text-[#4D4D4D]">{item.date}</p>
              </div>
            </div>
          ))}
        </FadeIn>
        
        <div className="mt-12 flex justify-center">
          <button type="button" className="rounded-full border border-black/10 bg-white px-8 py-3 text-[14px] font-bold uppercase tracking-[0.4px] text-[#333] shadow-sm transition hover:bg-[#222] hover:text-white">
            View More
          </button>
        </div>
      </div>
    </section>
  );
}

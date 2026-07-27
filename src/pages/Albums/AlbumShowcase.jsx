import React from 'react';
import FadeIn from '../../components/animations/FadeIn';

export default function AlbumShowcase() {
  return (
    <section className="bg-white pt-16 lg:pt-[60px]">
      <div className="mx-auto max-w-[1110px] px-6">
        
        {/* Video / Thumbnail Placeholder */}
        <FadeIn delay={0.1} className="relative mx-auto mb-10 aspect-[16/9] w-full max-w-[900px] overflow-hidden bg-gray-100">
           <img 
             src="/Frame 1171275837 (2).png" 
             alt="Album Showcase" 
             className="h-full w-full object-cover" 
           />
           <div className="absolute inset-0 flex items-center justify-center bg-black/10">
             <div className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-white/40 text-white backdrop-blur-sm transition hover:bg-white/60">
                <svg className="ml-1 h-8 w-8" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
             </div>
           </div>
        </FadeIn>

        {/* Text Content */}
        <FadeIn delay={0.3} className="mx-auto flex w-full max-w-[1110px] flex-col items-center gap-6 py-[40px] text-center font-sans text-[16px] leading-[24px] text-[#4D4D4D]">
          <p>
            See your most precious memories at its fullest as your photo spreads across the pages to give you a beautiful and seamless visual experience. Images run across the centrefold from page to page so you don’t lose any aspects of your picture. Never miss another moment again.
          </p>
          <p>The album fits in 100 photos and 50 pages.</p>
          <p>How to process your photo album. Please click here</p>
          <p>You can choose 8 types of album’s cover below with sample photos and the code of each selection.</p>
          <p className="uppercase">
            PLEASE DO NOT RENAME ALL THE PHOTOS. WE WILL ORGANIZE THE LAYOUT IN THE ORDER OF YOUR BIG DAY.
          </p>
          <p className="uppercase">
            IF YOU RENAME OR RESIZE ANY PHOTOS, IT MAY CAUSE ISSUES IN THE PROCESS
          </p>
        </FadeIn>

      </div>
    </section>
  );
}

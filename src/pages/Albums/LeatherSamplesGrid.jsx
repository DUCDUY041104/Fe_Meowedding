import React from 'react';
import FadeIn from '../../components/animations/FadeIn';

export default function LeatherSamplesGrid() {
  return (
    <section className="bg-white py-16 lg:py-[60px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn delay={0.1}>
          <h2 className="mb-10 text-center font-serif text-[32px] font-bold capitalize text-[#333]">
            Leather Samples
          </h2>
        </FadeIn>

        {/* 2 Column Layout (551px each on desktop) */}
        <div className="flex flex-col gap-2 lg:flex-row">

          {/* Left Column */}
          <FadeIn delay={0.2} className="flex flex-1 flex-col gap-2">
            <div className="aspect-square w-full bg-gray-100">
              <img src="/Frame 1171275838.png" alt="Leather Swatches" className="h-full w-full object-cover" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="aspect-square bg-gray-200">
                <img src="/2211.png" alt="Album Cover 1" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square bg-gray-300">
                <img src="/1414.png" alt="Album Cover 2" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square bg-gray-200">
                <img src="/image9.png" alt="Album Cover 3" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square bg-gray-300">
                <img src="/image10.png" alt="Album Cover 4" className="h-full w-full object-cover" />
              </div>
            </div>
          </FadeIn>

          {/* Right Column */}
          <FadeIn delay={0.3} className="flex flex-1 flex-col gap-2">
            <div className="flex gap-2">
              <div className="aspect-square flex-1 bg-gray-200">
                <img src="/Frame 837.png" alt="Album Layout" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square flex-1 bg-gray-300">
                <img src="/Frame 1171275839.png" alt="Album Cover" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="flex gap-2">
              <div className="aspect-square flex-1 bg-gray-200">
                <img src="/Frame 1171275837.png" alt="Album Detail 1" className="h-full w-full object-cover" />
              </div>
              <div className="aspect-square flex-1 bg-gray-300">
                <img src="/Frame 1171275839 (1).png" alt="Album Detail 2" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="aspect-square w-full bg-gray-100">
              <img src="/Frame 1171275838 (1).png" alt="Leather Details 2" className="h-full w-full object-cover" />
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}

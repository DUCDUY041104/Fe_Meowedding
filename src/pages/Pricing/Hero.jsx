import React from 'react';
import ParallaxHero from '../../components/animations/ParallaxHero';
import FadeIn from '../../components/animations/FadeIn';

export default function Hero() {
  return (
    <section className="relative flex h-[400px] w-full flex-col items-center justify-center overflow-hidden bg-[#222]">
      <ParallaxHero 
        backgroundImage='linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2)), url("/image9.png")' 
        bgClassName="bg-[center_35%]"
      />
      
      <FadeIn direction="up" delay={0.2} className="absolute left-1/2 top-1/2 flex w-[560px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-[12px] p-0">
        <div className="flex h-[30px] w-[121px] items-center justify-center gap-[4px] rounded-[56px] bg-[rgba(255,255,255,0.24)] px-[12px] py-[10px] backdrop-blur-[12px]">
          <span className="font-['Nunito_Sans',sans-serif] text-[14px] font-normal uppercase leading-[16px] tracking-[-0.3px] text-white">
            meowedding
          </span>
        </div>
        <h1 className="font-serif text-[40px] font-normal leading-[52px] text-white" style={{ fontFamily: "'Times New Roman', serif" }}>
          Pricing
        </h1>
      </FadeIn>
    </section>
  );
}

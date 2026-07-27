import React from 'react';
import ParallaxHero from '../../components/animations/ParallaxHero';
import FadeIn from '../../components/animations/FadeIn';

export default function Hero() {
  return (
    <section className="relative flex h-[800px] w-full flex-col items-center justify-end bg-[#222]">
      <ParallaxHero 
        backgroundImage='linear-gradient(0deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.2)), url("/Background.png")' 
        bgClassName="bg-center"
      />
      
      <FadeIn direction="up" className="relative z-10 mb-20 flex w-full max-w-[1080px] flex-col items-center gap-10 px-6">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="font-serif text-4xl italic text-[#FDFBF7] sm:text-5xl lg:text-[48px] lg:leading-[56px]">
            Neo Romantic Wedding Photography and Videography In Melbourne
          </h1>
          <p className="text-sm uppercase tracking-widest text-[#FDFBF7] sm:text-base lg:text-[18px]">
            the depth of art style with a friendly, laid-back, natural approach
          </p>
        </div>
        <a href="#contact" className="rounded-full bg-[#222] px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-white hover:text-[#222]">
          Contact Us
        </a>
        
        <div className="flex gap-2.5">
          <span className="block h-3 w-3 rounded-full border-2 border-white bg-white"></span>
          <span className="block h-3 w-3 rounded-full border-2 border-white opacity-40"></span>
          <span className="block h-3 w-3 rounded-full border-2 border-white opacity-40"></span>
        </div>
      </FadeIn>
    </section>
  );
}

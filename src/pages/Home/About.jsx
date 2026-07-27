import React from 'react';
import FadeIn from '../../components/animations/FadeIn';

export default function About() {
  return (
    <section id="about" className="relative bg-[#F2F2F2] py-16 lg:py-[60px]">
      <div className="mx-auto flex max-w-[1110px] flex-col items-center gap-10 px-6 lg:flex-row lg:gap-[60px]">
        <FadeIn className="w-full lg:w-[525px]">
          <img
            src="/photo-1460647927807-8e664765c97c-1000x667.jpeg.png"
            alt="About Meowedding"
            className="aspect-[4/3] w-full object-cover"
          />
        </FadeIn>
        <FadeIn delay={0.2} className="flex w-full flex-col items-start gap-6 lg:w-[495px]">
          <h2 className="font-serif text-3xl text-[#333] lg:text-[32px]">
            About <span className="italic">Meowedding</span>
          </h2>
          <div className="flex flex-col gap-4 text-[15px] leading-[26px] text-[#4D4D4D]">
            <p>
              MEO Photo & Video established in 2012 and located in Melbourne. Our devotion to the best service and the best wedding photography and videography is reflected in more than 15,000 followers on Facebook and close to 4000 Followers on Instagram.
            </p>
            <p>
              Our Photography and Video products offer the depth of art style with a friendly, laid-back, natural approach that lets you enjoy your day and spend time with your guests. The talented team will capture your special day as it happens; real smiles and real moments of tenderness and love.
            </p>
          </div>
          <a href="#contact" className="mt-2 rounded-full bg-[#222] px-8 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-black">
            Contact Us
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

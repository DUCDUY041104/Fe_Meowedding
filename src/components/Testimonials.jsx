import React from 'react';
import FadeIn from './animations/FadeIn';

const testimonials = Array(5).fill({
  image: '/poster_5_up.jpg (9).png',
  quote: 'MeoWedding perfectly captured the most precious moments of our happiness. The team was dedicated, professional, and made us feel completely comfortable in front of the camera. The final photos exceeded our expectations—natural, emotional, and truly us.',
  author: 'Julia Nguyen',
  subtext: '31, Viet Nam',
});

function StarRating() {
  return (
    <div className="flex gap-1 text-[#333333]">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-white py-16 lg:py-[64px] overflow-hidden">
      <div className="mx-auto flex flex-col items-center text-center">
        <FadeIn className="mb-10 flex flex-col items-center gap-3 px-6">
          <h2 className="font-serif text-[32px] text-[#333]">
            Trusted By <span className="font-bold">+1k Couples</span>
          </h2>
          <p className="font-sans text-[16px] text-[#4D4D4D]">
            We are proud to have accompanied thousands of couples on their journey
          </p>
        </FadeIn>
        
        <FadeIn delay={0.2} className="flex w-full snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-8 lg:justify-center">
          {testimonials.map((item, i) => (
            <article key={i} className="flex w-[359px] shrink-0 snap-center flex-col border border-black/10 bg-white text-left">
              <div className="h-[359px] w-[359px] overflow-hidden">
                <img src={item.image} alt={item.author} className="h-full w-full object-cover" />
              </div>
              <div className="flex h-[240px] flex-col justify-between p-4">
                <div className="flex flex-col gap-4">
                  <StarRating />
                  <p className="font-inter text-[14px] leading-[18px] text-[#7A7B7B]">
                    {item.quote}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="font-inter text-[14px] font-semibold text-[#404040]">{item.author}</div>
                  <div className="font-inter text-[14px] text-[#7A7B7B]">{item.subtext}</div>
                </div>
              </div>
            </article>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}

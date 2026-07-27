import React from 'react';
import FadeIn from './animations/FadeIn';

export default function Contact() {
  return (
    <section id="contact" className="bg-[#F2F2F2] py-16 lg:py-[64px]">
      <div className="mx-auto flex max-w-[1110px] flex-col px-6 lg:flex-row lg:items-start lg:gap-[60px]">
        <FadeIn className="w-full shrink-0 lg:w-[540px]">
          <img
            src="/photo-1460647927807-8e664765c97c-1000x667.jpeg.png"
            alt="Contact Us"
            className="aspect-[3/4] w-full object-cover"
          />
        </FadeIn>
        <FadeIn delay={0.2} className="flex w-full flex-col pt-4 lg:w-[510px] lg:pt-0">
          <h2 className="mb-6 font-serif text-[28px] text-[#333]">
            Contact <span className="italic">Meowedding</span>
          </h2>
          <form className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[14.4px] font-bold text-[#333]">Your Name</span>
              <input
                type="text"
                className="h-[39px] border border-[#DDDDDD] bg-white px-4 text-sm shadow-inner outline-none transition focus:border-black"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[14.4px] font-bold text-[#333]">Your Email</span>
              <input
                type="email"
                className="h-[39px] border border-[#DDDDDD] bg-white px-4 text-sm shadow-inner outline-none transition focus:border-black"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[14.4px] font-bold text-[#333]">Phone Number</span>
              <input
                type="tel"
                className="h-[39px] border border-[#DDDDDD] bg-white px-4 text-sm shadow-inner outline-none transition focus:border-black"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[14.4px] font-bold text-[#333]">Wedding Date</span>
              <input
                type="text"
                className="h-[39px] border border-[#DDDDDD] bg-white px-4 text-sm shadow-inner outline-none transition focus:border-black"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[14.4px] font-bold text-[#333]">Wedding Venue</span>
              <input
                type="text"
                className="h-[39px] border border-[#DDDDDD] bg-white px-4 text-sm shadow-inner outline-none transition focus:border-black"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-sans text-[14.4px] font-bold text-[#333]">Your Message</span>
              <textarea
                rows={4}
                className="h-[120px] resize-none border border-[#DDDDDD] bg-white p-4 text-sm shadow-inner outline-none transition focus:border-black"
              />
            </label>
            <div className="mt-2">
              <button
                type="submit"
                className="rounded-full bg-[#222] px-6 py-2.5 font-sans text-[14px] font-bold uppercase tracking-[0.4px] text-white transition hover:bg-black"
              >
                Contact Us
              </button>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}

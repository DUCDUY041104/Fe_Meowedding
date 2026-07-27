import React from 'react';
import FadeIn from './animations/FadeIn';

export default function AvailabilityForm() {
  return (
    <section className="bg-[#F2F2F2] py-16 lg:py-[64px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn>
          <h2 className="mb-10 font-serif text-[32px] text-[#333]">Check Availability</h2>
        </FadeIn>
        
        <div className="flex flex-col gap-[60px] lg:flex-row lg:items-start lg:justify-between">
          {/* Form */}
          <FadeIn delay={0.2} className="w-full lg:max-w-[540px]">
            <form className="flex w-full flex-col gap-4">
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
                className="rounded-full bg-[#222] px-8 py-3 font-sans text-[13px] font-bold uppercase tracking-[0.4px] text-white transition hover:bg-black"
              >
                Submit
              </button>
            </div>
            </form>
          </FadeIn>

          {/* Contact Details */}
          <FadeIn delay={0.4} className="flex w-full flex-col gap-8 lg:max-w-[400px]">
            <div className="flex flex-col gap-2">
              <h3 className="font-sans text-[16px] font-bold uppercase tracking-wider text-[#333]">Address</h3>
              <p className="font-sans text-[15px] leading-relaxed text-[#4D4D4D]">
                111 Meowedding St,<br />
                Melbourne, VIC 3000, Australia
              </p>
            </div>
            
            <div className="flex flex-col gap-2">
              <h3 className="font-sans text-[16px] font-bold uppercase tracking-wider text-[#333]">Phone Number</h3>
              <p className="font-sans text-[15px] leading-relaxed text-[#4D4D4D]">
                +61 123 456 789
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-sans text-[16px] font-bold uppercase tracking-wider text-[#333]">Email</h3>
              <p className="font-sans text-[15px] leading-relaxed text-[#4D4D4D]">
                hello@meowedding.com<br />
                support@meowedding.com
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button className="self-start rounded-full border border-black/20 bg-transparent px-6 py-2.5 font-sans text-[13px] font-bold uppercase tracking-wider text-[#333] transition hover:bg-[#222] hover:text-white">
                Our Office
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import FadeIn from '../../components/animations/FadeIn';

const accordionItems = [
  { title: 'Dual Leather and Printed Acrylic Cover', content: null },
  { 
    title: 'Leather Engraving (On Leather)', 
    content: (
      <div className="flex flex-col border-t border-black/10 bg-white p-8">
        <img src="/Frame5839.png" alt="Leather Engraving Samples" className="w-full h-auto" />
      </div>
    )
  },
  { title: 'Dual Leather bound & Printed Acrylic Cover', content: null },
  { title: 'Imprinted or Glittered On Leather', content: null },
  { title: 'Colour Printed On Leather', content: null },
  { title: 'Stainless Steel Engraving', content: null },
];

const AccordionItem = ({ item, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  
  return (
    <div className="bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-gray-50"
      >
        <span className="font-sans text-[18px] font-bold tracking-tight text-[#333]">{item.title}</span>
        <div className="flex h-6 w-6 items-center justify-center rounded-sm border border-black/30">
          <svg className={`h-4 w-4 text-[#333] transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      {isOpen && item.content && (
        <div className="">
          {item.content}
        </div>
      )}
    </div>
  );
};

export default function LeatherSamplesAccordion() {
  return (
    <section className="bg-white pb-16 lg:pb-[80px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn delay={0.1}>
          <h2 className="mb-10 text-center font-serif text-[32px] font-bold capitalize text-[#333]">
            Leather Samples
          </h2>
        </FadeIn>
        <FadeIn delay={0.2} className="flex flex-col divide-y divide-black/10 border border-black/10">
          {accordionItems.map((item, i) => (
            <AccordionItem key={i} item={item} defaultOpen={i === 1} />
          ))}
        </FadeIn>
      </div>
    </section>
  );
}

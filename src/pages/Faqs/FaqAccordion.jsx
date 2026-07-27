import React, { useState } from 'react';
import FadeIn from '../../components/animations/FadeIn';

const generalFaqs = [
  { question: 'How long have you been shooting weddings?', answer: 'We have been shooting weddings for over 13 years across Australia and internationally.' },
  { question: 'Can I customise a package to fit my needs?', answer: 'We offer custom packages to meet requirements; however, our packages start from a minimum of 4 hours.' },
  { question: 'Do you charge a travel fee? For what distance? What does that cover?', answer: 'We do not charge travel fees for locations within 50km of Melbourne CBD. For further distances, a custom quote will be provided.' },
  { question: 'How much of a deposit do you require? When is it due?', answer: 'A 20% non-refundable retainer is required to secure your date. The final balance is due 2 weeks before the wedding.' },
  { question: 'Can I have deposit refund if I cancel my weddings?', answer: 'Unfortunately, the 20% retainer is non-refundable as it covers the administrative costs and holds your date exclusively.' },
  { question: 'Why am I required to pay 20% before the wedding when I haven\'t received anything yet?', answer: 'The retainer secures your date in our calendar and ensures we turn away other bookings for that day.' },
];

const photoVideoFaqs = [
  { question: 'How long have you been shooting weddings?', answer: 'We have been capturing memories for over 13 years.' },
  { question: 'Do you charge a travel fee? For what distance? What does that cover?', answer: 'Travel fees apply for locations outside 50km from the CBD.' },
  { question: 'How much of a deposit do you require? When is it due?', answer: 'We require a 20% retainer to book your date.' },
  { question: 'Can I have deposit refund if I cancel my weddings?', answer: 'The initial 20% retainer is non-refundable.' },
  { question: 'Why am I required to pay 20% before the wedding when I haven\'t received anything yet?', answer: 'It reserves your date and guarantees our availability.' },
];

const albumPrintFaqs = [
  { question: 'How long have you been shooting weddings?', answer: 'We have over 13 years of experience.' },
  { question: 'Do you charge a travel fee? For what distance? What does that cover?', answer: 'No travel fee for the first 50km.' },
  { question: 'How much of a deposit do you require? When is it due?', answer: 'A 20% deposit is required at booking.' },
  { question: 'Can I have deposit refund if I cancel my weddings?', answer: 'Deposits are non-refundable.' },
  { question: 'Why am I required to pay 20% before the wedding when I haven\'t received anything yet?', answer: 'To secure the date exclusively for you.' },
];

const FaqItem = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-gray-50"
      >
        <span className="font-sans text-[14px] font-bold text-[#333]">{item.question}</span>
        <svg className={`h-4 w-4 text-[#333] transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {isOpen && (
        <div className="px-6 pb-5 pt-0">
          <p className="font-sans text-[13.5px] leading-relaxed text-[#4D4D4D]">{item.answer}</p>
        </div>
      )}
    </div>
  );
};

export default function FaqAccordion() {
  return (
    <section className="bg-white py-16 lg:py-[80px]">
      <div className="mx-auto max-w-[800px] px-6">
        
        {/* General Question */}
        <FadeIn className="mb-14">
          <h2 className="mb-8 text-center font-serif text-[28px] font-bold text-[#333]">General Question</h2>
          <div className="flex flex-col divide-y divide-black/10 border border-black/10">
            {generalFaqs.map((faq, i) => <FaqItem key={i} item={faq} />)}
          </div>
        </FadeIn>

        {/* Photo & Video */}
        <FadeIn delay={0.2} className="mb-14">
          <h2 className="mb-8 text-center font-serif text-[28px] font-bold text-[#333]">Photo & Video</h2>
          <div className="flex flex-col divide-y divide-black/10 border border-black/10">
            {photoVideoFaqs.map((faq, i) => <FaqItem key={i} item={faq} />)}
          </div>
        </FadeIn>

        {/* Albums & Prints */}
        <FadeIn delay={0.4}>
          <h2 className="mb-8 text-center font-serif text-[28px] font-bold text-[#333]">Albums & Prints</h2>
          <div className="flex flex-col divide-y divide-black/10 border border-black/10">
            {albumPrintFaqs.map((faq, i) => <FaqItem key={i} item={faq} />)}
          </div>
        </FadeIn>

      </div>
    </section>
  );
}

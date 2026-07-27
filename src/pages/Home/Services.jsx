import React from 'react';
import FadeIn from '../../components/animations/FadeIn';

const services = [
  {
    title: 'Wedding Photography',
    image: '/428421302_370925612362904_8756077132492217286_n.jpg.png',
    details: 'Details of service'
  },
  {
    title: 'Wedding Film',
    image: '/428277060_793928562564284_2990440423932806975_n.jpg (1).png',
    details: 'Details of service'
  },
  {
    title: 'Corporate Events & Special Occasions',
    image: '/428277060_793928562564284_2990440423932806975_n.jpg (2).png',
    details: 'Details of service'
  },
];

export default function Services() {
  return (
    <section id="photography" className="bg-white py-16 lg:py-[60px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn delay={0.1} className="mb-12 flex flex-col items-center text-center">
          <h2 className="mb-3 font-serif text-3xl font-bold capitalize text-[#333] lg:text-[32px]">Our Services</h2>
          <p className="max-w-[495px] text-base text-[#4D4D4D]">
            Not only Weddings, we are also producing Corporate events, Special Occasions, Promotional Photo & Video.
          </p>
        </FadeIn>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {services.map((service, index) => (
            <FadeIn key={service.title} delay={0.2 + index * 0.1} className="group flex h-[408px] w-full flex-col bg-[#222]">
              <div className="h-[330px] w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105 group-hover:opacity-90"
                />
              </div>
              <div className="flex h-[78px] flex-col items-center justify-center p-2 text-center">
                <h4 className="text-[18px] font-bold text-[#E6E6E6]">{service.title}</h4>
                <p className="text-[14px] text-[#B3B3B3]">{service.details}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

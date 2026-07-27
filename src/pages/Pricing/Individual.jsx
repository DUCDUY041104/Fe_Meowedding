import React from 'react';
import FadeIn from '../../components/animations/FadeIn';

const individualServices = [
  {
    title: 'Films - 10 hour',
    price: '$3200 AUD',
    image: '/poster_5_in.jpg.png',
    features: [
      '10 Hours Coverage',
      '1x Videographer',
      '1 min Teaser Highlight Video',
      '5-6 mins Highlight Video',
      'Full Speeches Video',
      'Full Ceremony Video',
      'Drone coverage (if weather permits)',
      'No travel fees up to 50km',
    ]
  },
  {
    title: 'Photography - 10 hour',
    price: '$2500 AUD',
    image: '/poster_5_in.jpg.png',
    features: [
      '10 Hours Coverage',
      '1x Photographer',
      'Unlimited high-res edited images (min 800)',
      'Personalised Online Gallery',
      'Pre-wedding consultation',
      'No travel fees up to 50km',
    ]
  }
];

export default function Individual() {
  return (
    <section className="bg-white pb-16 lg:pb-[80px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn delay={0.1} className="mb-12 flex flex-col items-center text-center">
          <h2 className="mb-3 font-serif text-[32px] text-[#333] capitalize">Individual</h2>
          <p className="font-sans text-[16px] text-[#4D4D4D]">Tailor your own package</p>
        </FadeIn>
        
        <div className="grid gap-6 sm:grid-cols-2">
          {individualServices.map((service, index) => (
            <FadeIn key={index} delay={0.2 + index * 0.1} className="flex flex-col bg-[#F2F2F2]">
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img src={service.image} alt={service.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col p-8">
                <h3 className="mb-1 font-serif text-[24px] font-bold text-[#333]">{service.title}</h3>
                <p className="mb-6 font-sans text-[14px] font-bold text-[#666]">{service.price}</p>
                
                <ul className="flex flex-col gap-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 block h-1 w-1 shrink-0 rounded-full bg-[#333] opacity-60"></span>
                      <span className="font-sans text-[13.5px] leading-relaxed text-[#333] opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

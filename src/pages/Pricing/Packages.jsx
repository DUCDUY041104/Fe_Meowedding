import React from 'react';
import FadeIn from '../../components/animations/FadeIn';

const packages = [
  {
    title: 'Premium',
    price: '$2500 - $3200 AUD',
    image: '/poster_5_in.jpg.png',
    isPopular: true,
    theme: 'dark',
    features: [
      '10 Hours Coverage',
      '1x Photographer',
      '1x Videographer',
      'Unlimited high-res edited images (min 800)',
      '1 min Teaser Highlight Video',
      '5-6 mins Highlight Video',
      'Full Speeches Video',
      'Full Ceremony Video',
      'Personalised Online Gallery',
      'Pre-wedding consultation',
      'Drone coverage (if weather permits)',
      'No travel fees up to 50km',
    ],
    bonus: [
      'Bonus 1: 16x24" Fine Art Print',
      'Bonus 2: 20 Pages Layflat Album',
      '(Valued at $1,200, Yours Free)'
    ],
    note: 'Note: A non-refundable 20% retainer is required to secure your date. Final balance is due 2 weeks prior to your wedding day. Additional hours can be added at $300/hour.'
  },
  {
    title: 'Full day',
    price: '$1500 - $1800 AUD',
    image: '/poster_5_in.jpg.png',
    isPopular: false,
    theme: 'light',
    features: [
      '10 Hours Coverage',
      '1x Photographer',
      'Unlimited high-res edited images (min 800)',
      'Personalised Online Gallery',
      'Pre-wedding consultation',
      'No travel fees up to 50km',
      'Optional: Add second photographer for $500',
    ],
    bonus: [
      'Bonus: 16x24" Fine Art Print',
      '(Valued at $300, Yours Free)'
    ],
    note: 'Note: A non-refundable 20% retainer is required to secure your date. Final balance is due 2 weeks prior to your wedding day.'
  },
  {
    title: 'Premium Plus',
    price: '$3500 - $4200 AUD',
    image: '/poster_5_in.jpg.png',
    isPopular: false,
    theme: 'light',
    features: [
      '12 Hours Coverage',
      '2x Photographers',
      '2x Videographers',
      'Unlimited high-res edited images (min 1000)',
      '1 min Teaser Highlight Video',
      '7-8 mins Highlight Video',
      'Full Speeches Video',
      'Full Ceremony Video',
      'Personalised Online Gallery',
      'Pre-wedding consultation',
      'Drone coverage (if weather permits)',
      'No travel fees up to 50km',
    ],
    bonus: [
      'Bonus 1: 16x24" Fine Art Print',
      'Bonus 2: 40 Pages Layflat Album',
      '(Valued at $1,500, Yours Free)'
    ],
    note: 'Note: A non-refundable 20% retainer is required to secure your date. Final balance is due 2 weeks prior to your wedding day.'
  }
];

export default function Packages() {
  return (
    <section className="bg-white py-16 lg:py-[60px]">
      <div className="mx-auto max-w-[1110px] px-6">
        <FadeIn delay={0.1} className="mb-12 flex flex-col items-center text-center">
          <h2 className="mb-3 font-serif text-[32px] text-[#333] capitalize">Wedding Photography Package</h2>
          <p className="font-sans text-[16px] text-[#4D4D4D]">Invest in memories that last a lifetime</p>
        </FadeIn>
        
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg, index) => (
            <FadeIn 
              key={index} 
              delay={0.2 + index * 0.1}
              className={`relative flex flex-col ${pkg.theme === 'dark' ? 'bg-[#222] text-[#FDFBF7]' : 'bg-[#F2F2F2] text-[#333]'}`}
            >
              {pkg.isPopular && (
                <div className="absolute left-4 top-4 z-10 bg-black/70 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  Best Value
                </div>
              )}
              
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="h-full w-full object-cover" />
              </div>
              
              <div className="flex flex-col p-8">
                <h3 className="mb-1 font-serif text-[24px] font-bold">{pkg.title}</h3>
                <p className={`mb-6 font-sans text-[14px] font-bold ${pkg.theme === 'dark' ? 'text-[#E6E6E6]' : 'text-[#666]'}`}>
                  {pkg.price}
                </p>
                
                <ul className="mb-8 flex flex-col gap-3">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 block h-1.5 w-1.5 shrink-0 rounded-full bg-current opacity-60"></span>
                      <span className="font-sans text-[13.5px] leading-relaxed opacity-90">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className={`mb-8 flex flex-col gap-2 rounded-sm border p-4 ${pkg.theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/5 bg-white/50'}`}>
                  {pkg.bonus.map((item, i) => (
                    <p key={i} className={`font-sans text-[13px] ${i === pkg.bonus.length - 1 ? 'italic opacity-70' : 'font-bold'}`}>
                      {item}
                    </p>
                  ))}
                </div>
                
                <div className="mt-auto">
                  <p className="font-sans text-[12px] italic leading-relaxed opacity-60">
                    {pkg.note}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

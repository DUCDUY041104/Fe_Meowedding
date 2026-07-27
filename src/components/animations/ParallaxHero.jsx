import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ParallaxHero({ backgroundImage, bgClassName = "bg-center" }) {
  const container = useRef(null);
  const imageRef = useRef(null);

  useGSAP(() => {
    gsap.to(imageRef.current, {
      y: "30%", // Move down by 30% of its own height
      opacity: 0, // Fade out
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });
  }, { scope: container });

  return (
    <div ref={container} className="absolute inset-0 overflow-hidden">
      <div 
        ref={imageRef}
        className={`absolute inset-0 h-[120%] w-full bg-cover bg-no-repeat ${bgClassName}`}
        style={{ 
          backgroundImage,
          top: "-10%"
        }}
      />
    </div>
  );
}

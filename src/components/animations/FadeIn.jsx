import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function FadeIn({ children, delay = 0, className = '', direction = 'up' }) {
  const container = useRef(null);

  useGSAP(() => {
    const directions = {
      up: { y: 40, x: 0 },
      down: { y: -40, x: 0 },
      left: { x: 40, y: 0 },
      right: { x: -40, y: 0 },
      none: { x: 0, y: 0 }
    };
    
    gsap.fromTo(container.current, 
      { opacity: 0, ...directions[direction] },
      {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        delay: delay,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container.current,
          start: "top 95%",
          once: true
        }
      }
    );
  }, { scope: container });

  return (
    <div ref={container} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}

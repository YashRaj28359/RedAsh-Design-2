import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { AnimatedCard } from '../AnimatedCard/AnimatedCard';

gsap.registerPlugin(ScrollTrigger);

import filmsImg from '../../assets/films.png';
import agencyImg from '../../assets/agency.png';
import academyImg from '../../assets/academy.png';

export const StackedCards = () => {
  const containerRef = useRef(null);
  const cardsWrapperRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%", // How much distance to scroll before releasing
          pin: true,
          scrub: 1, // Smooth scrubbing
        }
      });

      // Initial positions in the CSS are mostly handled there, but we ensure GSAP takes over.
      // We want them to spread out horizontally.
      
      // Calculate distances for spreading
      const cardWidth = card2Ref.current.offsetWidth;
      const gap = 32; // 2rem
      const moveDistance = cardWidth + gap;

      // Animate from stacked to spread
      tl.to(card1Ref.current, {
        x: -moveDistance,
        y: 0,
        rotation: 0,
        ease: "power2.inOut"
      }, 0)
      .to(card3Ref.current, {
        x: moveDistance,
        y: 0,
        rotation: 0,
        ease: "power2.inOut"
      }, 0)
      .to(card2Ref.current, {
        rotation: 0,
        y: 0,
        ease: "power2.inOut"
      }, 0);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="w-full h-screen flex items-center justify-center relative bg-[#F9F9F9] overflow-hidden pt-32">
      <div 
        ref={cardsWrapperRef}
        className="relative flex items-center justify-center w-full max-w-7xl mx-auto h-[600px]"
      >
        {/* FILMS Card */}
        <div className="absolute z-10" style={{ transform: 'rotate(-10deg) translate(-20px, 10px)' }}>
          <AnimatedCard 
            innerRef={card1Ref}
            title="FILMS" 
            subtitle="Stories that stay beyond the screen." 
            image={filmsImg} 
          />
        </div>

        {/* ACADEMY Card */}
        <div className="absolute z-20" style={{ transform: 'rotate(8deg) translate(20px, 15px)' }}>
          <AnimatedCard 
            innerRef={card3Ref}
            title="ACADEMY" 
            subtitle="Learn. Create. Lead the future." 
            image={academyImg} 
          />
        </div>

        {/* AGENCY Card (Center, Top) */}
        <div className="absolute z-30" style={{ transform: 'rotate(2deg)' }}>
          <AnimatedCard 
            innerRef={card2Ref}
            title="AGENCY" 
            subtitle="Ideas that connect. Impact that lasts." 
            image={agencyImg} 
          />
        </div>
      </div>
    </div>
  );
};

import React, { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { HeroHeading } from '../HeroHeading/HeroHeading';
import { AnimatedCard } from '../AnimatedCard/AnimatedCard';

gsap.registerPlugin(ScrollTrigger);

import filmsImg from '../../assets/films.png';
import agencyImg from '../../assets/agency.png';
import academyImg from '../../assets/academy.png';

export const Hero = () => {
  const containerRef = useRef(null);
  const cardsWrapperRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const tlRef = useRef(null);

  // Define layout constants outside useLayoutEffect so render block can access them
  const isMobile = window.innerWidth < 768;
  const xDistance = isMobile ? 0 : 400;
  const yDistance = isMobile ? 250 : 0;

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      gsap.set([card1Ref.current, card2Ref.current, card3Ref.current], {
        scale: 0.6,
        transformOrigin: "bottom center",
        yPercent: -20
      });

      gsap.set(card1Ref.current, { rotation: -10, x: -20, y: 10 });
      gsap.set(card2Ref.current, { rotation: 2, x: 0, y: 0 });
      gsap.set(card3Ref.current, { rotation: 8, x: 20, y: 15 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=250%", 
          pin: true,
          scrub: 1.5,
        }
      });
      tlRef.current = tl;
      
      tl.addLabel("spread", 0);
      
      tl.to(card1Ref.current.parentElement, { x: -xDistance, y: -yDistance, ease: "none" }, "spread")
        .to(card3Ref.current.parentElement, { x: xDistance, y: yDistance, ease: "none" }, "spread")
        .to(card2Ref.current.parentElement, { y: 0, ease: "none" }, "spread");

      tl.addLabel("moveUp", ">");
      
      tl.to(".heading-line-1", { x: "-150vw", ease: "none" }, "moveUp")
        .to(".heading-line-2", { x: "150vw", ease: "none" }, "moveUp")
        .to(".heading-line-3", { x: "-150vw", ease: "none" }, "moveUp");

      tl.to(cardsWrapperRef.current, {
        y: isMobile ? "-10vh" : "-20vh", 
        ease: "none"
      }, "moveUp")
      .to([card1Ref.current, card2Ref.current, card3Ref.current], {
        scale: 1,
        rotation: 0, 
        ease: "none"
      }, "moveUp");

      const cards = [
        { ref: card1Ref, defaultX: -xDistance, defaultY: -yDistance, indexStr: '01' },
        { ref: card2Ref, defaultX: 0, defaultY: 0, indexStr: '02' },
        { ref: card3Ref, defaultX: xDistance, defaultY: yDistance, indexStr: '03' }
      ];

      // Fix positioning to ensure they expand from true center
      cards.forEach(c => {
        gsap.set(c.ref.current.parentElement, { left: "50%", xPercent: -50 });
      });

      cards.forEach((card, i) => {
        const wrapper = card.ref.current.parentElement;
        
        wrapper.addEventListener('mouseenter', () => {
          if (tlRef.current.progress() < 0.95) return;
          
          if (!card.cachedWidth) {
             const rect = wrapper.getBoundingClientRect();
             card.cachedWidth = rect.width;
             card.cachedHeight = rect.height;
          }
          
          setHoveredIndex(card.indexStr);
          document.body.style.overflow = "hidden";
          window.lenis?.stop();
          
          cards.forEach((otherCard, j) => {
            const otherWrapper = otherCard.ref.current.parentElement;
            
            if (i === j) {
              gsap.to(otherWrapper, {
                width: "80vw",
                maxWidth: "none",
                height: "90vh",
                zIndex: 100,
                x: 0, 
                y: isMobile ? "5vh" : "15vh", 
                duration: 0.6,
                ease: "power4.out",
                overwrite: "auto"
              });
              gsap.to(otherCard.ref.current, { scale: 1, duration: 0.6, ease: "power4.out", overwrite: "auto" });
            } else {
              gsap.to(otherWrapper, { opacity: 0, zIndex: 0, duration: 0.3, overwrite: "auto" });
            }
          });
        });

        wrapper.addEventListener('mouseleave', () => {
          if (tlRef.current.progress() < 0.95) return;
          
          setHoveredIndex(null);
          document.body.style.overflow = ""; 
          window.lenis?.start(); 
          
          cards.forEach((c) => {
            const cWrapper = c.ref.current.parentElement;
            gsap.to(cWrapper, {
              width: c.cachedWidth || "384px", 
              height: c.cachedHeight || "512px", 
              maxWidth: "384px",
              opacity: 1,
              zIndex: 10,
              x: c.defaultX, 
              y: c.defaultY, 
              duration: 0.6,
              ease: "power3.out",
              overwrite: "auto",
              onComplete: () => {
                gsap.set(cWrapper, { clearProps: "width,height,maxWidth" }); 
              }
            });
            gsap.to(c.ref.current, { scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
          });
        });
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#F9F9F9] flex flex-col items-center justify-between overflow-hidden">
      
      {/* Spacer for Navbar */}
      <div className="h-24 w-full shrink-0"></div>

      {/* Heading */}
      <div className="flex-1 flex flex-col justify-center w-full z-0">
        <HeroHeading />
      </div>

      {/* Cards Wrapper */}
      <div ref={cardsWrapperRef} className="relative w-full h-[40vh] min-h-[350px] max-h-[500px] flex items-end justify-center max-w-7xl mx-auto z-10 pb-4">
        
        {/* FILMS Card */}
        <div className="absolute z-10 w-full max-w-xs md:max-w-sm bottom-0 aspect-[3/4]">
          <AnimatedCard 
            innerRef={card1Ref}
            index="01"
            theme="light"
            title="FILMS" 
            subtitle="Stories that stay beyond the screen." 
            isExpanded={hoveredIndex === '01'}
          />
        </div>

        {/* ACADEMY Card */}
        <div className="absolute z-20 w-full max-w-xs md:max-w-sm bottom-0 aspect-[3/4]">
          <AnimatedCard 
            innerRef={card3Ref}
            index="03"
            theme="light"
            title="ACADEMY" 
            subtitle="Learn. Create. Lead the future." 
            isExpanded={hoveredIndex === '03'}
          />
        </div>

        {/* AGENCY Card (Center, Top) */}
        <div className="absolute z-30 w-full max-w-xs md:max-w-sm bottom-0 aspect-[3/4]">
          <AnimatedCard 
            innerRef={card2Ref}
            index="02"
            theme="dark"
            title="AGENCY" 
            subtitle="Ideas that connect. Impact that lasts." 
            isExpanded={hoveredIndex === '02'}
          />
        </div>

      </div>
    </section>
  );
};

import React from 'react';

export const HeroHeading = () => {
  return (
    <div className="relative z-0 flex flex-col items-center justify-center text-center w-full pointer-events-none mb-12">
      <h1 className="font-condensed text-[12vw] md:text-[10vw] leading-[0.85] tracking-tight uppercase text-black overflow-hidden w-full">
        <span className="heading-line-1 block whitespace-nowrap">WE CREATE</span>
        <span className="heading-line-2 text-redash block -mt-2 whitespace-nowrap">STORIES</span>
        <span className="heading-line-3 block -mt-2 whitespace-nowrap">THAT CONNECT</span>
      </h1>
      
      {/* Small decorative text matching the design */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 text-xs font-sans tracking-widest text-gray-500 uppercase">
        <p className="mb-4">01</p>
        <p>STORY<br/>IS THE<br/>STRATEGY</p>
      </div>

      <div className="absolute right-8 top-1/2 -translate-y-1/2 text-xs font-sans tracking-widest text-gray-500 uppercase text-right">
        <p className="mb-4">2026</p>
        <p>REDASH<br/>STUDIOS</p>
      </div>
    </div>
  );
};

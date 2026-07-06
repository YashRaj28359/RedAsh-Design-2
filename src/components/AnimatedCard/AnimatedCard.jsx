import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

const sectionLinks = {
  FILMS: [
    { title: "FEATURE FILMS", desc: "Cinematic stories. Real impact." },
    { title: "WEB SHOWS", desc: "Long form content. Strong connection." },
    { title: "MICRODRAMAS", desc: "Short stories. Big emotions." },
    { title: "SHORT FILMS", desc: "Bold ideas. Pure storytelling." },
    { title: "AND MORE", desc: "Documentaries, Music Videos, Brand Films & more." }
  ],
  AGENCY: [
    { title: "AD FILMS", desc: "Compelling commercials that capture attention." },
    { title: "CORPORATE VIDEOS", desc: "Professional storytelling for your brand." },
    { title: "BRAND FILMS", desc: "Building identity through visual narratives." },
    { title: "SOCIAL MEDIA ADS", desc: "High-impact short-form content." }
  ],
  ACADEMY: [
    { title: "ONLINE VIDEO COURSES", desc: "Learn from anywhere, at your own pace." },
    { title: "HEALING", desc: "Transformative practices for inner wellness." },
    { title: "HOLISTIC HEALTH", desc: "Comprehensive approaches to well-being." },
    { title: "MASTERCLASSES", desc: "In-depth sessions with experts." }
  ]
};

const fallbackImages = [
  "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1788&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604998103924-89e012e5265a?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=2073&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2070&auto=format&fit=crop"
];

const allLocalImages = import.meta.glob('../../assets/**/*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' });

export const AnimatedCard = ({ title, subtitle, className, style, innerRef, index = "01", theme = "light", isExpanded = false }) => {
  const isDark = theme === "dark";
  
  // Dynamically find local images that match this card's section (e.g., "Films", "Agency")
  const folderName = title.charAt(0).toUpperCase() + title.slice(1).toLowerCase();
  const localImages = Object.keys(allLocalImages)
    .filter(path => path.includes(`/${folderName}/`))
    .map(path => allLocalImages[path]);
    
  // Use local images if they exist, otherwise use fallbacks
  // Ensure we have an even number of images for the 2-column grid to look right, or at least enough to scroll
  const displayImages = localImages.length > 0 ? localImages : fallbackImages;

  // Get dynamic links based on the section
  const currentLinks = sectionLinks[title] || sectionLinks.FILMS;

  // Match this exactly with the GSAP duration (0.6) and ease ("power4.out" ~ cubic-bezier(0.16, 1, 0.3, 1))
  const smoothTransition = { duration: 0.6, ease: [0.16, 1, 0.3, 1] };

  return (
    <motion.div
      ref={innerRef}
      className={cn(
        "relative w-full h-full overflow-hidden border border-black/5 transition-all duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        isExpanded 
          ? "bg-white text-black rounded-3xl shadow-2xl p-0 cursor-default" 
          : "rounded-2xl p-0 cursor-pointer", 
        !isExpanded && (isDark ? "bg-[#111111] text-white shadow-[0_20px_40px_rgba(0,0,0,0.4)]" : "bg-white text-black shadow-[0_20px_40px_rgba(0,0,0,0.1)]"),
        className
      )}
      style={style}
      whileHover={!isExpanded ? "hover" : ""}
      initial="initial"
    >
      <AnimatePresence>
        {!isExpanded ? (
          <motion.div
            key="normal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col justify-between h-full w-full p-8"
          >
            {/* Top Number / Decoration */}
            <div className="flex items-center gap-4">
              <motion.span 
                className={cn("font-sans text-lg font-medium", isDark ? "text-redash" : "text-black/40")}
                variants={{ hover: { x: 10 } }}
              >
                {index}
              </motion.span>
              <motion.div 
                className={cn("h-[2px] w-12", isDark ? "bg-redash" : "bg-black/20")} 
                variants={{ hover: { width: 64 } }}
              />
            </div>

            {/* Main Typography Area */}
            <div className="flex flex-col mb-12 mt-auto">
              <motion.h2 
                layoutId={`title-${title}`}
                transition={smoothTransition}
                className="text-[5.5rem] font-condensed uppercase m-0 leading-[0.8] tracking-tighter mb-6"
              >
                {title}
              </motion.h2>
              <motion.p 
                layoutId={`subtitle-${title}`}
                transition={smoothTransition}
                className={cn(
                  "font-sans text-sm uppercase tracking-wider max-w-[220px] font-medium leading-relaxed",
                  isDark ? "text-white/80" : "text-black/80"
                )}
              >
                {subtitle}
              </motion.p>
            </div>

            {/* Footer Link */}
            <motion.div 
              className={cn(
                "font-sans text-sm font-bold tracking-widest uppercase flex items-center gap-2",
                isDark ? "text-redash" : "text-black"
              )}
              variants={{ hover: { x: 10 } }}
            >
              EXPLORE {title} 
              <span className="text-xl leading-none -mt-1">→</span>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex w-full h-full p-12 text-black bg-white gap-16"
          >
            {/* Left Column */}
            <div className="w-1/3 flex flex-col justify-between h-full border-r border-black/10 pr-8">
               <div>
                  <h3 className="text-red-600 text-sm font-bold tracking-widest mb-4 uppercase">WHAT WE CREATE</h3>
                  <motion.h2 
                    layoutId={`title-${title}`}
                    transition={smoothTransition}
                    className="text-[6rem] font-condensed uppercase m-0 leading-[0.8] tracking-tighter mb-6"
                  >
                    {title}
                  </motion.h2>
                  <motion.p 
                    layoutId={`subtitle-${title}`}
                    transition={smoothTransition}
                    className="font-sans text-sm text-black/70 max-w-sm mb-12"
                  >
                    {subtitle}
                  </motion.p>
                  
                  <div className="flex flex-col gap-6">
                    {currentLinks.map((link, i) => (
                      <div key={i} className="group cursor-pointer flex justify-between items-center border-b border-black/10 pb-4">
                         <div>
                           <h4 className="font-bold text-sm tracking-wider uppercase mb-1 group-hover:text-red-600 transition-colors">{link.title}</h4>
                           <p className="text-xs text-black/50">{link.desc}</p>
                         </div>
                         <span className="opacity-0 group-hover:opacity-100 transition-opacity text-red-600 text-lg">→</span>
                      </div>
                    ))}
                  </div>
               </div>
               
               <div className="flex items-center gap-4 mt-8 cursor-pointer group w-fit">
                 <span className="font-bold text-sm tracking-wider uppercase">VIEW ALL {title}</span>
                 <div className="w-10 h-10 rounded-full border border-black flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">→</div>
               </div>
            </div>
            
            {/* Right Carousel Column */}
            <div className="w-2/3 h-full overflow-hidden relative" style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)' }}>
              <motion.div 
                className="flex flex-col gap-6"
                animate={{ y: ["-50%", "0%"] }}
                transition={{ repeat: Infinity, ease: "linear", duration: Math.max(30, Math.ceil(displayImages.length / 2) * 10) }}
              >
                {/* First Set */}
                <div className="grid grid-cols-2 gap-6">
                  {displayImages.map((src, i) => (
                    <div key={i} className="aspect-square relative rounded-2xl overflow-hidden cursor-pointer group/img">
                      <div className="absolute inset-0 bg-black/10 group-hover/img:bg-transparent transition-colors duration-500 z-10" />
                      <img 
                        src={src} 
                        alt="Poster" 
                        className="w-full h-full object-cover grayscale opacity-80 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-700 hover:scale-105" 
                      />
                    </div>
                  ))}
                </div>
                {/* Duplicated Set for infinite loop */}
                <div className="grid grid-cols-2 gap-6">
                  {displayImages.map((src, i) => (
                    <div key={`dup-${i}`} className="aspect-square relative rounded-2xl overflow-hidden cursor-pointer group/img">
                      <div className="absolute inset-0 bg-black/10 group-hover/img:bg-transparent transition-colors duration-500 z-10" />
                      <img 
                        src={src} 
                        alt="Poster" 
                        className="w-full h-full object-cover grayscale opacity-80 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-700 hover:scale-105" 
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

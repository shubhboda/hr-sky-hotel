import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1.1, 1.3]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: y1, scale }}
      >
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2070&auto=format&fit=crop"
          alt="Luxury Hotel"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/40 to-background-dark"></div>
      </motion.div>

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-6 max-w-5xl"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="text-secondary uppercase tracking-[0.8em] text-xs md:text-sm block font-bold mb-4">
            The Pinnacle of Hospitality
          </span>
          <div className="w-12 h-px bg-secondary/50 mx-auto"></div>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-8xl lg:text-[10rem] font-serif text-white mb-8 leading-[0.9] tracking-tighter"
        >
          HR <span className="text-secondary italic">SKY</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="space-y-8"
        >
          <p className="text-accent/70 text-lg md:text-2xl max-w-2xl mx-auto font-light leading-relaxed tracking-wide">
            Experience Luxury <span className="italic font-serif text-secondary">Above the Clouds</span>. 
            Where every detail is a masterpiece.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-4">
            <Link to="/rooms" className="btn-luxury group">
              <span className="relative z-10">Explore Collection</span>
            </Link>
            <Link to="/booking" className="btn-outline-luxury">
              Reserve Your Stay
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Side Indicators */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center space-y-8">
        <div className="h-20 w-px bg-white/10"></div>
        <span className="text-[10px] text-secondary uppercase tracking-[0.5em] rotate-90 whitespace-nowrap">Est. 2026</span>
        <div className="h-20 w-px bg-white/10"></div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-secondary/50 cursor-pointer flex flex-col items-center space-y-2"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
};

export default Hero;

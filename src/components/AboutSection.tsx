"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "start 20%"] // Reveals much quicker as you scroll down
  });

  const textWords = "Our legacy is built on unyielding reliability. With iSOC as our core intelligence framework, we fuse human expertise with predictive algorithms to eliminate threats before they materialize.".split(" ");

  const yParallax = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={containerRef} className="w-full bg-background py-32 px-6 relative overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        
        {/* Left: Interactive Text Reveal */}
        <div className="w-full md:w-1/2">
          <span className="text-accent-gold uppercase tracking-[0.3em] font-semibold text-sm mb-6 block">
            The Valora Philosophy
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-tight mb-8">
            Intelligence <br /> Meets Velocity
          </h2>
          <div className="flex flex-wrap gap-[0.4rem] text-xl md:text-2xl text-foreground font-light leading-relaxed">
            {textWords.map((word, i) => {
              const start = i / textWords.length;
              const end = start + (1 / textWords.length);
              
              const opacity = useTransform(scrollYProgress, [start, end], [0.3, 1]);
              
              return (
                <motion.span key={i} style={{ opacity }}>
                  {word}
                </motion.span>
              );
            })}
          </div>
        </div>

        {/* Right: Parallax Image */}
        <div className="w-full md:w-1/2 relative h-[600px] overflow-hidden group">
          <motion.div 
            style={{ y: yParallax }} 
            className="absolute inset-[-20%] bg-cover bg-center grayscale-[20%] group-hover:scale-105 transition-transform duration-1000"
            aria-hidden="true"
          >
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2670&auto=format&fit=crop")' }}
            />
          </motion.div>
          <div className="absolute inset-0 border-8 border-background/20 z-10 pointer-events-none" />
        </div>

      </div>
    </section>
  );
}

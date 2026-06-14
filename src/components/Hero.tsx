"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const yParallax = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-foreground">
      {/* Dark overlay image background with parallax motion */}
      <motion.div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50 mix-blend-luminosity"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop")',
          y: yParallax,
          scale: 1.1 // Prevent border clipping during scroll
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground via-transparent to-foreground/50 z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center md:text-left flex flex-col md:items-start items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-4"
        >
          <span className="text-accent-gold uppercase tracking-[0.3em] font-semibold text-sm bg-background/10 backdrop-blur-md px-4 py-2 border border-white/10">
            Valora Operations Standard
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-[7rem] font-black text-white leading-[0.9] mb-8 max-w-5xl tracking-tighter"
        >
          SECURITY <br/>
          <span className="text-white/60">WITHOUT</span> <br/>
          COMPROMISE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="text-xl md:text-2xl text-white/80 max-w-2xl mb-12 font-light leading-relaxed border-l-4 border-accent-gold pl-6"
        >
          Protecting what matters most with uncompromising professionalism, highly trained personnel, and state-of-the-art iSOC technology.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto"
        >
          <button className="px-10 py-5 bg-accent-gold text-foreground font-black uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center justify-center gap-3 group relative overflow-hidden">
            <span className="relative z-10">Initiate Protocol</span>
            <div className="absolute inset-0 w-0 bg-white transition-all duration-500 ease-out group-hover:w-full z-0" />
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform relative z-10" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

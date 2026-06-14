"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const services = [
    { slug: "isoc", title: "iSOC", desc: "The brain of Hybrid Security. Exploiting data from people, technology, and intelligence.", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop" },
    { slug: "pops", title: "POPS Platform", desc: "Transforming operations into pure business value through advanced digitization.", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop" },
    { slug: "technology", title: "Advanced Tech", desc: "Integrating top-tier hardware and software solutions customized to your strict needs.", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop" },
    { slug: "guarding", title: "Elite Guarding", desc: "Physical security amplified by technology. Unmatched human experience.", img: "https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=2670&auto=format&fit=crop" },
    { slug: "global-risk", title: "Global Risk", desc: "Total asset and personnel protection across the most hostile international environments.", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2672&auto=format&fit=crop" }
  ];

  return (
    <section ref={containerRef} className="w-full bg-alternate relative" style={{ height: "400vh" }}>
      <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden">
        
        {/* Left Side: Pinned Text */}
        <div className="w-full md:w-1/3 h-full flex flex-col justify-center px-12 z-20 bg-alternate/80 backdrop-blur-sm">
          <motion.div>
            <span className="text-secondary font-bold uppercase tracking-[0.3em] text-sm mb-4 block">
              Business Lines
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-foreground uppercase leading-none tracking-tighter mb-8">
              Hybrid <br /> Security.
            </h2>
            <div className="w-16 h-1 bg-accent-gold mb-8" />
            <p className="text-xl text-secondary font-light max-w-sm">
              Discover our new vision of security—an adaptive, evolutive, and predictive strategy. We grow together with the customer.
            </p>
          </motion.div>
        </div>

        {/* Right Side: Scrolling Cards */}
        <div className="w-full md:w-2/3 h-full relative" style={{ perspective: "1000px" }}>
          <motion.div 
            className="absolute top-0 w-full flex flex-col gap-screen h-[400vh]"
            style={{ 
              y: useTransform(scrollYProgress, [0, 1], ["0vh", "-300vh"])
            }}
          >
            {services.map((item, idx) => (
              <div key={idx} className="h-screen w-full flex items-center justify-center p-8">
                <Link href={`/services/${item.slug}`} className="block w-full max-w-3xl h-[70vh] relative group overflow-hidden bg-background shadow-2xl">
                  {/* Image Background */}
                  <Image 
                    src={item.img} 
                    alt={item.title} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 grayscale-[40%] group-hover:grayscale-0"
                  />
                  {/* Dark overlay base */}
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                  
                  {/* Content Block */}
                  <div className="absolute bottom-10 left-10 right-10 flex flex-col md:flex-row justify-between items-end">
                    <div className="max-w-md">
                      <h3 className="text-5xl font-black text-white uppercase tracking-tight mb-4 group-hover:-translate-y-2 transition-transform duration-500">
                        {item.title}
                      </h3>
                      <p className="text-lg text-white/80 font-light group-hover:-translate-y-2 transition-transform duration-500 delay-75">
                        {item.desc}
                      </p>
                    </div>
                    
                    <div className="w-16 h-16 rounded-full bg-accent-gold flex items-center justify-center mt-6 md:mt-0 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                      <ArrowRight className="w-8 h-8 text-foreground" />
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}

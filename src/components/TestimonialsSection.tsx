"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      quote: "Valora Group completely overhauled our corporate security posture. Their guards are immaculate, professional, and invisible until needed.",
      author: "James Reynolds",
      role: "CEO, Global Financial Corp"
    },
    {
      quote: "The peace of mind their personal protection team brings is invaluable. I never travel internationally without their agents coordinating logistics.",
      author: "Sarah Kensington",
      role: "Private Client"
    },
    {
      quote: "Flawless execution during our annual tech summit. 5,000 attendees managed seamlessly with zero incidents. True professionals.",
      author: "Marcus Vance",
      role: "Event Director"
    }
  ];

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="w-full bg-background py-32 px-6">
      <div className="max-w-5xl mx-auto text-center">
        
        <Quote className="w-12 h-12 text-accent-gold opacity-50 mx-auto mb-8" />
        
        <div className="relative overflow-hidden min-h-[200px]">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center p-4"
          >
            <p className="text-2xl md:text-4xl text-foreground font-light italic leading-relaxed mb-10">
              "{testimonials[currentIndex].quote}"
            </p>
            <h4 className="text-lg font-bold text-foreground uppercase tracking-wider">
              {testimonials[currentIndex].author}
            </h4>
            <p className="text-secondary text-sm tracking-widest uppercase">
              {testimonials[currentIndex].role}
            </p>
          </motion.div>
        </div>

        <div className="flex items-center justify-center gap-6 mt-12">
          <button 
            onClick={prev}
            className="p-3 border border-alternate hover:border-accent-gold rounded-full transition-colors text-foreground"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${i === currentIndex ? 'bg-accent-gold' : 'bg-alternate'}`} 
              />
            ))}
          </div>
          <button 
            onClick={next}
            className="p-3 border border-alternate hover:border-accent-gold rounded-full transition-colors text-foreground"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}

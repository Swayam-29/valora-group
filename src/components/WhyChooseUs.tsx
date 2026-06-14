"use client";

import { motion } from "framer-motion";
import { Clock, ShieldCheck, Zap, Laptop } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: <Clock className="w-8 h-8 text-foreground" />,
      title: "24/7 Monitoring",
      desc: "Our operations centers never sleep. Constant vigilance for absolute security.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-foreground" />,
      title: "Verified Personnel",
      desc: "Every agent undergoes rigorous psychological, background, and tactical screening.",
    },
    {
      icon: <Zap className="w-8 h-8 text-foreground" />,
      title: "Rapid Response",
      desc: "Strategic placement allows for industry-leading response times in crisis scenarios.",
    },
    {
      icon: <Laptop className="w-8 h-8 text-foreground" />,
      title: "Advanced Technology",
      desc: "We integrate AI surveillance and drone overwatch for comprehensive perimeter control.",
    },
  ];

  return (
    <section className="w-full bg-alternate py-32 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="w-full md:w-1/3">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 uppercase tracking-tight">
            Why Choose Us
          </h2>
          <div className="w-16 h-1 bg-accent-gold mb-6" />
          <p className="text-secondary text-lg leading-relaxed font-light">
            We do not compromise on quality. Our reputation is built on reliability, discretion, and an unwavering commitment to our clients' safety.
          </p>
        </div>

        <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
          {points.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="flex flex-col gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-accent-base/30 flex items-center justify-center">
                {p.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground tracking-wide">{p.title}</h3>
              <p className="text-secondary leading-relaxed font-light">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

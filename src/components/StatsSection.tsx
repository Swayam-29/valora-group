"use client";

import { motion } from "framer-motion";

export default function StatsSection() {
  const stats = [
    { value: "500+", label: "Clients Secured" },
    { value: "10+", label: "Years Experience" },
    { value: "1,000+", label: "Verified Guards" },
    { value: "24/7", label: "Active Support" },
  ];

  return (
    <section className="w-full bg-foreground py-24 px-6 border-t-[8px] border-accent-gold">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center md:items-start border-l border-white/20 pl-6"
            >
              <h3 className="text-5xl lg:text-6xl font-black text-white mb-2 tracking-tighter">
                {s.value}
              </h3>
              <p className="text-accent-gold text-sm uppercase tracking-widest font-semibold">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

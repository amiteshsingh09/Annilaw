"use client";

import { motion } from "framer-motion";
import CountUpNumber from "./CountUpNumber";

export default function StatsBar() {
  const stats = [
    { value: 500, suffix: "+", label: "CASES WON" },
    { value: 35, suffix: "+", label: "YEARS EXPERIENCE" },
    { value: 98, suffix: "%", label: "CLIENT SATISFACTION" },
    { value: 12, suffix: "", label: "PRACTICE AREAS" },
  ];

  return (
    <div className="w-full border-y border-firm-gold/20 bg-firm-surface py-12 px-6 md:px-12 grain-noise-pattern z-10 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-firm-gold/20">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center text-center p-4 border-firm-gold/10"
          >
            <div className="text-4xl md:text-5xl lg:text-6xl font-serif text-firm-gold font-medium mb-2 tracking-tight">
              <CountUpNumber end={stat.value} suffix={stat.suffix} />
            </div>
            <span className="text-[10px] md:text-xs font-sans tracking-[0.18em] text-firm-muted uppercase font-medium">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

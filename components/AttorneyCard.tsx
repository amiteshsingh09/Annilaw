"use client";

import { motion } from "framer-motion";
import { Attorney } from "@/lib/constants";

interface AttorneyCardProps {
  attorney: Attorney;
  index: number;
}

export default function AttorneyCard({ attorney, index }: AttorneyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group bg-firm-surface border border-firm-gold/10 hover:border-firm-gold/30 transition-all duration-500 flex flex-col p-8 items-center text-center relative overflow-hidden"
    >
      {/* Background subtle gold glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-b from-firm-gold/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      {/* Avatar Container with gold border gradient on hover */}
      <div className="relative w-44 h-44 mb-6 rounded-full p-[2px] bg-transparent group-hover:bg-gradient-to-tr group-hover:from-firm-gold group-hover:to-transparent transition-all duration-700">
        <div className={`w-full h-full rounded-full bg-gradient-to-br ${attorney.gradient} flex items-center justify-center border border-firm-gold/20 overflow-hidden shadow-2xl shadow-black/80 group-hover:scale-[0.98] transition-transform duration-500`}>
          {attorney.image ? (
            <img
              src={attorney.image}
              alt={attorney.name}
              loading="lazy"
              className="w-full h-full object-cover filter brightness-[0.85] group-hover:brightness-100 transition-all duration-500"
            />
          ) : (
            /* Editorial initials overlay */
            <span className="font-serif text-5xl font-light text-firm-ivory/20 group-hover:text-firm-gold/45 transition-colors duration-500 select-none tracking-widest pl-2">
              {attorney.name.split(" ").map(n => n[0]).join("")}
            </span>
          )}
        </div>
      </div>

      <span className="text-[9px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase mb-2">
        {attorney.focus}
      </span>
      
      <h3 className="text-2xl font-serif text-firm-ivory font-semibold mb-1 group-hover:text-firm-gold transition-colors duration-300">
        {attorney.name}
      </h3>
      
      <p className="text-[11px] font-sans text-firm-muted tracking-widest uppercase mb-4">
        {attorney.title}
      </p>
      
      <div className="w-12 h-[1px] bg-firm-gold/30 my-2 group-hover:w-20 transition-all duration-500" />
      
      <p className="text-sm font-sans text-firm-muted/80 leading-relaxed text-center max-w-sm mt-2 group-hover:text-firm-ivory/80 transition-colors duration-300">
        {attorney.bio}
      </p>
    </motion.div>
  );
}

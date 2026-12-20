"use client";

import { motion } from "framer-motion";

const forums = [
  { title: "High Court", detail: "of Chhattisgarh" },
  { title: "District Courts", detail: "across the region" },
  { title: "Tribunals", detail: "judicial & quasi-judicial" },
  { title: "Arbitral Forums", detail: "Bilaspur · Raipur · Korba" },
];

export default function StatsBar() {
  return (
    <div className="w-full bg-[#f3efe8] text-firm-black border-y border-firm-brass/30 py-7 px-5 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 divide-y min-[400px]:divide-y-0 min-[400px]:divide-x divide-firm-black/15">
        {forums.map((item, index) => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }} className="px-0 py-4 min-[400px]:px-5 min-[400px]:py-0 md:px-8 first:pt-0 last:pb-0 min-[400px]:first:pl-0 min-[400px]:last:pr-0">
            <div className="font-serif text-xl md:text-2xl">{item.title}</div>
            <div className="mt-1 text-[10px] tracking-[0.13em] uppercase text-firm-muted">{item.detail}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

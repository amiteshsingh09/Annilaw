"use client";

import { motion } from "framer-motion";
import { Attorney } from "@/lib/constants";

interface AttorneyCardProps { attorney: Attorney; index: number; }

export default function AttorneyCard({ attorney, index }: AttorneyCardProps) {
  const initials = attorney.name.split(" ").map((name) => name[0]).join("").slice(0, 2);

  return (
    <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.55, delay: index * 0.08 }} className="group bg-firm-surface border border-white/8 hover:border-firm-brass/60 transition-colors duration-500 flex flex-col p-7 relative overflow-hidden">
      <div className={`w-full aspect-[1.35/1] bg-gradient-to-br ${attorney.gradient} relative flex items-end p-6 mb-7 overflow-hidden`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_25%,rgba(255,255,255,.22),transparent_36%)]" />
        <div className="absolute -right-7 -top-10 font-serif text-[11rem] leading-none text-white/10 select-none">§</div>
        <div className="relative"><span className="font-serif text-6xl text-white/90 tracking-[-0.08em]">{initials}</span><span className="block mt-2 text-[9px] uppercase tracking-[0.22em] text-white/55">Wankhede And Partner LLP</span></div>
      </div>
      <span className="text-[9px] tracking-[0.15em] font-sans text-firm-brass font-bold uppercase">{attorney.focus}</span>
      <h3 className="text-2xl font-serif text-firm-ivory font-medium mt-3">{attorney.name}</h3>
      <p className="text-[10px] font-sans text-firm-muted tracking-[0.14em] uppercase mt-1">{attorney.title}</p>
      <div className="w-10 h-px bg-firm-brass/60 my-5 group-hover:w-16 transition-all duration-500" />
      <p className="text-sm font-sans text-firm-muted leading-relaxed">{attorney.bio}</p>
      {(attorney.phone || attorney.email) && <div className="mt-6 pt-4 border-t border-white/8 text-[10px] text-firm-muted space-y-1"><div>{attorney.phone}</div><div className="break-all">{attorney.email}</div></div>}
    </motion.article>
  );
}

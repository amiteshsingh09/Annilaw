"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import { FIRM, PRACTICE_AREAS, PracticeCategory } from "@/lib/constants";

export default function PracticeAreasPage() {
  const [activeFilter, setActiveFilter] = useState<PracticeCategory>("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const filters: { label: string; value: PracticeCategory }[] = [
    { label: "All areas", value: "All" },
    { label: "Litigation", value: "Litigation" },
    { label: "Advisory", value: "Advisory" },
    { label: "Dispute resolution", value: "Dispute Resolution" },
  ];
  const filtered = activeFilter === "All" ? PRACTICE_AREAS : PRACTICE_AREAS.filter((item) => item.category === activeFilter);

  return (
    <div className="bg-firm-black text-firm-ivory min-h-screen">
      <section className="pt-36 pb-20 px-6 md:px-12 bg-firm-walnut border-b border-firm-brass/20"><div className="max-w-7xl mx-auto"><nav className="flex items-center gap-2 mb-8 text-[10px] tracking-[0.2em] text-white/50 uppercase"><Link href="/" className="hover:text-firm-brass">Home</Link><span>/</span><span className="text-firm-brass">Practice</span></nav><span className="eyebrow text-firm-brass">Expertise</span><h1 className="font-serif text-6xl md:text-8xl leading-[0.9] tracking-[-0.04em] mt-5">Where the matter<br /><em className="text-firm-brass font-normal">needs us most.</em></h1><p className="mt-8 text-white/70 max-w-xl leading-relaxed">Legal practice across litigation, advisory and dispute resolution, with appearances before the High Court of Chhattisgarh, District Courts, tribunals and arbitral forums.</p></div></section>
      <div className="sticky top-[73px] z-20 bg-firm-black/95 backdrop-blur border-b border-white/10"><div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex gap-2 overflow-x-auto">{filters.map((filter) => <button key={filter.value} onClick={() => { setActiveFilter(filter.value); setExpandedId(null); }} className={`shrink-0 px-4 py-2.5 text-[10px] tracking-[0.14em] uppercase border transition-colors ${activeFilter === filter.value ? "bg-firm-brass text-firm-black border-firm-brass" : "text-firm-muted border-white/15 hover:text-white hover:border-firm-brass"}`}>{filter.label}</button>)}</div></div>
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto"><div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-12 items-start"><div><div className="mb-10"><span className="eyebrow">Nine areas of practice</span><h2 className="display-heading mt-4">Focused counsel for complex questions.</h2></div><div className="space-y-3"><AnimatePresence mode="popLayout">{filtered.map((practice) => <PracticeAreaCard key={practice.id} practice={practice} isExpandable isExpanded={expandedId === practice.id} onToggle={() => setExpandedId(expandedId === practice.id ? null : practice.id)} />)}</AnimatePresence></div></div><aside className="lg:sticky lg:top-32 bg-[#f3efe8] text-firm-black p-8 md:p-10"><span className="eyebrow text-firm-rust">Start a conversation</span><h3 className="font-serif text-4xl leading-none mt-4">Tell us what needs attention.</h3><p className="text-sm text-firm-muted leading-relaxed mt-5">For a legal enquiry, email the firm directly. A brief summary of the matter and your preferred contact details will help us respond clearly.</p><a href={`mailto:${FIRM.email}`} className="mt-8 inline-flex w-full justify-center bg-firm-rust text-white px-5 py-4 text-xs tracking-[0.16em] uppercase font-semibold hover:bg-firm-black transition-colors">Email the firm</a><div className="mt-6 pt-5 border-t border-firm-black/10 text-xs text-firm-muted break-all">{FIRM.email}</div></aside></div></section>
    </div>
  );
}

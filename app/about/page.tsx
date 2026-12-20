"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import AttorneyCard from "@/components/AttorneyCard";
import { ATTORNEYS, FIRM, FIRM_VALUES } from "@/lib/constants";

const reveal = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };

export default function AboutPage() {
  return (
    <div className="bg-firm-black text-firm-ivory min-h-screen">
      <section className="relative pt-36 pb-24 px-6 md:px-12 bg-firm-walnut overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_80%_20%,#b89562,transparent_35%)]" />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1fr_0.7fr] gap-12 items-end">
          <div><nav className="flex items-center gap-2 mb-8 text-[10px] tracking-[0.2em] text-white/50 uppercase"><Link href="/" className="hover:text-firm-brass">Home</Link><span>/</span><span className="text-firm-brass">The firm</span></nav><span className="eyebrow text-firm-brass">About {FIRM.name}</span><h1 className="font-serif text-6xl md:text-8xl leading-[0.9] tracking-[-0.04em] mt-5">Principled work.<br /><em className="text-firm-brass font-normal">Practical counsel.</em></h1></div>
          <p className="text-white/70 leading-relaxed max-w-md">A Bilaspur-based law firm committed to comprehensive legal services through litigation, legal advisory, dispute resolution and representation.</p>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[0.75fr_1.25fr] gap-12 lg:gap-24">
          <div><span className="eyebrow">Our approach</span><h2 className="display-heading mt-4">Thorough preparation makes room for better decisions.</h2></div>
          <div className="space-y-6 text-firm-muted leading-relaxed max-w-2xl"><p>{FIRM.name} is a law firm based in Bilaspur, Chhattisgarh, committed to providing comprehensive legal services through its practice in litigation, legal advisory, dispute resolution and legal representation.</p><p>With experience in matters before the High Court of Chhattisgarh, District Courts, tribunals and arbitral forums, the firm handles civil and criminal litigation, constitutional law, commercial disputes, service matters, arbitration and other areas of legal practice.</p><p>The firm emphasises detailed case preparation, rigorous legal research, clarity in communication and a practical understanding of the legal and procedural framework governing each matter.</p></div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-[#f3efe8] text-firm-black border-y border-firm-brass/30"><div className="max-w-7xl mx-auto px-6 md:px-12"><div className="mb-14"><span className="eyebrow text-firm-rust">The foundation</span><h2 className="display-heading mt-4">How the practice shows up.</h2></div><div className="grid md:grid-cols-3 gap-5">{FIRM_VALUES.map((value, index) => <motion.div key={value.num} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: index * 0.1 }} className="border-t-2 border-firm-rust pt-6"><div className="font-serif text-5xl text-firm-rust/60">{value.num}</div><h3 className="font-serif text-2xl mt-5">{value.title}</h3><p className="text-sm text-firm-muted leading-relaxed mt-3">{value.description}</p></motion.div>)}</div></div></section>

      <section id="attorneys" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20"><div className="flex flex-col md:flex-row justify-between gap-8 items-end mb-14"><div><span className="eyebrow">People</span><h2 className="display-heading mt-4">The full team.</h2></div><p className="text-firm-muted max-w-sm leading-relaxed">Partners, senior associates and associates named in the firm’s current profile.</p></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{ATTORNEYS.map((attorney, index) => <AttorneyCard key={attorney.name} attorney={attorney} index={index} />)}</div></section>
    </div>
  );
}

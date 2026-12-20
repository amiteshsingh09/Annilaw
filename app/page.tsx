"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import StatsBar from "@/components/StatsBar";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import AttorneyCard from "@/components/AttorneyCard";
import { ATTORNEYS, CLIENT_LOGOS, FIRM, OFFICE_IMAGES, PRACTICE_AREAS } from "@/lib/constants";

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div className="bg-firm-black text-firm-ivory overflow-hidden">
      <section ref={heroRef} className="relative min-h-[88vh] flex items-end px-6 md:px-12 pb-20 md:pb-28 overflow-hidden border-b border-firm-brass/20">
        <motion.div style={{ y: backgroundY }} className="absolute inset-0">
          <img src="/images/office-04.jpeg" alt="Wankhede And Partner LLP consultation room" className="h-full w-full object-cover object-center scale-105" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17120f]/95 via-[#17120f]/70 to-[#17120f]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17120f] via-transparent to-[#17120f]/30" />
        </motion.div>
        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-end">
          <motion.div initial="hidden" animate="visible" variants={reveal}>
            <div className="flex items-center gap-3 text-firm-brass text-[10px] tracking-[0.28em] uppercase font-semibold mb-7">
              <span className="h-px w-12 bg-firm-brass" /> Bilaspur · Chhattisgarh
            </div>
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[7.5rem] leading-[0.88] font-medium tracking-[-0.04em] max-w-4xl">
              Counsel with <em className="text-firm-brass font-normal">clarity.</em>
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg text-white/75 leading-relaxed">
              Wankhede And Partner LLP provides focused legal representation, advisory and dispute resolution for individuals, businesses, institutions and organisations.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex items-center justify-center gap-3 bg-firm-brass text-firm-black px-6 py-4 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#d3b77d] transition-colors">
                Speak with the firm <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/practice-areas" className="inline-flex items-center justify-center border border-white/35 px-6 py-4 text-xs tracking-[0.18em] uppercase font-semibold hover:border-firm-brass hover:text-firm-brass transition-colors">
                Explore practice areas
              </Link>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="hidden lg:block justify-self-end max-w-xs border-l border-firm-brass/60 pl-6 pb-2">
            <p className="font-serif text-2xl leading-tight text-white/90">“Sound legal strategy begins with understanding the whole matter.”</p>
            <p className="mt-4 text-[10px] text-firm-brass uppercase tracking-[0.2em]">Wankhede And Partner LLP</p>
          </motion.div>
        </div>
      </section>

      <StatsBar />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={reveal} className="grid lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-24 items-start mb-16">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="display-heading mt-4">Legal work that stays close to the facts.</h2>
          </div>
          <p className="text-firm-muted max-w-2xl text-base leading-relaxed pt-2">
            From civil and criminal litigation to constitutional remedies, arbitration and commercial advisory, the firm prepares every matter with research, discipline and a practical understanding of the client’s objectives.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRACTICE_AREAS.slice(0, 6).map((practice) => <PracticeAreaCard key={practice.id} practice={practice} />)}
        </div>
        <div className="mt-10 text-center"><Link href="/practice-areas" className="text-xs tracking-[0.18em] uppercase text-firm-brass hover:text-white transition-colors">View all jurisdictions <span className="ml-2">→</span></Link></div>
      </section>

      <section className="py-24 md:py-32 bg-firm-walnut text-white border-y border-firm-brass/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-[1fr_0.8fr] gap-16 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal}>
            <span className="eyebrow text-firm-brass">The firm</span>
            <h2 className="display-heading mt-4 text-white">A Bilaspur practice built around preparation.</h2>
            <p className="mt-7 text-white/70 leading-relaxed max-w-xl">
              Wankhede And Partner LLP is committed to professional integrity, legal excellence and a client-focused approach. The team appears before the High Court of Chhattisgarh, District Courts, tribunals and arbitral forums.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 mt-8 text-xs tracking-[0.18em] uppercase text-firm-brass hover:text-white transition-colors">About the firm <ArrowUpRight className="w-4 h-4" /></Link>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative aspect-[4/3] overflow-hidden">
            <img src="/images/office-07.jpeg" alt="Wankhede And Partner LLP conference room" className="w-full h-full object-cover" />
            <div className="absolute inset-0 border border-white/20 m-4" />
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8 items-start mb-14">
          <div><span className="eyebrow">People</span><h2 className="display-heading mt-4">The team behind the work.</h2></div>
          <p className="text-firm-muted max-w-sm leading-relaxed">Meet the partners, senior associates and associates named in the firm brief.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ATTORNEYS.slice(0, 3).map((attorney, index) => <AttorneyCard key={attorney.name} attorney={attorney} index={index} />)}
        </div>
        <div className="mt-10 text-center"><Link href="/about#attorneys" className="text-xs tracking-[0.18em] uppercase text-firm-brass hover:text-firm-black transition-colors">Meet the full team <span className="ml-2">→</span></Link></div>
      </section>

      <section className="py-24 md:py-32 bg-[#f3efe8] text-firm-black border-y border-firm-brass/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-end mb-14">
            <div><span className="eyebrow text-firm-rust">Our clients</span><h2 className="display-heading mt-4">Institutions that trust the work.</h2></div>
            <p className="text-firm-muted max-w-xl leading-relaxed">The firm brief identifies the following institutions among its professional engagements.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {CLIENT_LOGOS.map((client) => (
              <div key={client.name} className="min-h-40 bg-white border border-black/10 flex flex-col items-center justify-center p-5 text-center group hover:border-firm-rust/50 transition-colors">
                {client.image ? <img src={client.image} alt={client.name} className={`max-h-20 max-w-full object-contain ${client.className ?? ""}`} /> : <span className="font-serif text-xl text-firm-rust leading-tight">{client.shortName}</span>}
                <span className="mt-4 text-[9px] tracking-[0.13em] uppercase text-firm-muted leading-relaxed">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8 items-end mb-12"><div><span className="eyebrow">The office</span><h2 className="display-heading mt-4">A considered place for serious conversations.</h2></div><div className="flex items-center gap-2 text-firm-muted text-sm"><MapPin className="w-4 h-4 text-firm-brass" /> Bilaspur, Chhattisgarh</div></div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[180px] md:auto-rows-[210px]">
          {OFFICE_IMAGES.map((image, index) => <div key={image.src} className={`${index === 0 ? "col-span-2 row-span-2" : index === 3 ? "col-span-2" : ""} overflow-hidden bg-firm-surface`}><img src={image.src} alt={image.alt} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" /></div>)}
        </div>
      </section>

      <section className="px-6 md:px-12 pb-24 md:pb-32"><div className="max-w-5xl mx-auto bg-firm-walnut text-white p-10 md:p-16 flex flex-col md:flex-row justify-between gap-10 items-start md:items-center"><div><span className="eyebrow text-firm-brass">Contact the firm</span><h2 className="font-serif text-4xl md:text-6xl leading-none mt-4">Start with a clear conversation.</h2><p className="text-white/65 mt-5 max-w-lg">For legal enquiries, contact the firm at {FIRM.email}.</p></div><Link href="/contact" className="shrink-0 inline-flex items-center gap-3 bg-firm-brass text-firm-black px-6 py-4 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#d3b77d] transition-colors">Make an enquiry <ArrowUpRight className="w-4 h-4" /></Link></div></section>
    </div>
  );
}

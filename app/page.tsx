"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import StatsBar from "@/components/StatsBar";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import AttorneyCard from "@/components/AttorneyCard";
import { ATTORNEYS, CLIENT_LOGOS, FIRM, OFFICE_IMAGES, PRACTICE_AREAS } from "@/lib/constants";

const reveal = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.18 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <div className="bg-firm-black text-firm-ivory overflow-hidden">
      <section ref={heroRef} className="relative min-h-[100svh] flex items-end px-5 sm:px-6 md:px-12 pb-16 md:pb-28 overflow-hidden border-b border-firm-brass/20">
        <motion.div style={{ y: backgroundY }} className="absolute inset-0">
          <motion.img initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} src="/images/office-04.jpeg" alt="Wankhede And Partner LLP consultation room" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#17120f]/95 via-[#17120f]/70 to-[#17120f]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17120f] via-transparent to-[#17120f]/30" />
        </motion.div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-[44%] opacity-30 mix-blend-screen" style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0, transparent 34px, rgba(205, 174, 111, 0.22) 35px, transparent 36px)" }} />
        <motion.div initial={{ x: "-18%", opacity: 0 }} animate={{ x: "18%", opacity: [0, 0.18, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-r from-transparent via-firm-brass/20 to-transparent skew-x-[-18deg]" />
        <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.8, duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="pointer-events-none absolute right-6 md:right-12 top-24 bottom-24 w-px origin-top bg-firm-brass/60" />
        <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-[1.05fr_0.95fr] gap-10 items-end">
          <motion.div initial="hidden" animate="visible" variants={heroContainer}>
            <motion.h1 variants={heroItem} className="font-serif text-[3.25rem] sm:text-7xl lg:text-[7.5rem] leading-[0.9] font-medium tracking-[-0.04em] max-w-4xl">
              Counsel with <em className="text-firm-brass font-normal">clarity.</em>
            </motion.h1>
            <motion.p variants={heroItem} className="mt-8 max-w-xl text-base md:text-lg text-white/75 leading-relaxed">
              Wankhede And Partner LLP provides focused legal representation, advisory and dispute resolution for individuals, businesses, institutions and organisations.
            </motion.p>
            <motion.div variants={heroItem} className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href="/contact" className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-firm-brass text-firm-black px-6 py-4 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#d3b77d] transition-colors">
                Speak with the firm <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/practice-areas" className="inline-flex w-full sm:w-auto items-center justify-center border border-white/35 px-6 py-4 text-xs tracking-[0.18em] uppercase font-semibold hover:border-firm-brass hover:text-firm-brass transition-colors">
                Explore practice areas
              </Link>
            </motion.div>
          </motion.div>
          <motion.div initial="hidden" animate="visible" variants={heroContainer} className="hidden lg:block justify-self-end max-w-xs border-l border-firm-brass/60 pl-6 pb-2">
            <motion.p variants={heroItem} className="font-serif text-2xl leading-tight text-white/90">&quot;Sound legal strategy begins with understanding the whole matter.&quot;</motion.p>
            <p className="mt-4 text-[10px] text-firm-brass uppercase tracking-[0.2em]">Wankhede And Partner LLP</p>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 0.8 }} className="absolute bottom-7 right-6 md:right-12 z-10 hidden sm:flex items-center gap-3 text-[9px] tracking-[0.22em] uppercase text-white/55">
          <span>Scroll to explore</span>
          <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} className="h-9 w-px bg-firm-brass" />
        </motion.div>
      </section>

      <StatsBar />

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={reveal} className="grid lg:grid-cols-[0.7fr_1.3fr] gap-12 lg:gap-24 items-start mb-16">
          <div>
            <span className="eyebrow">What we do</span>
            <h2 className="display-heading mt-4">Legal work that stays close to the facts.</h2>
          </div>
          <p className="text-firm-muted max-w-2xl text-base leading-relaxed pt-2">
            From civil and criminal litigation to constitutional remedies, arbitration and commercial advisory, the firm prepares every matter with research, discipline and a practical understanding of the client's objectives.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRACTICE_AREAS.slice(0, 6).map((practice, index) => <PracticeAreaCard key={practice.id} practice={practice} index={index} />)}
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
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative aspect-[4/3] overflow-hidden">
            <img src="/images/office-07.jpeg" alt="Wankhede And Partner LLP conference room" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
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
              <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5, delay: CLIENT_LOGOS.indexOf(client) * 0.06 }} key={client.name} className="min-h-40 bg-white border border-black/10 flex flex-col items-center justify-center p-5 text-center group hover:border-firm-rust/50 transition-colors">
                {client.image ? <img src={client.image} alt={client.name} className={`max-h-20 max-w-full object-contain ${client.className ?? ""}`} /> : <span className="font-serif text-xl text-firm-rust leading-tight">{client.shortName}</span>}
                <span className="mt-4 text-[9px] tracking-[0.13em] uppercase text-firm-muted leading-relaxed">{client.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-8 items-end mb-12">
          <div><span className="eyebrow">The office</span><h2 className="display-heading mt-4">A considered place for serious conversations.</h2></div>
          <div className="flex items-center gap-2 text-firm-muted text-sm"><MapPin className="w-4 h-4 text-firm-brass" /> Bilaspur, Chhattisgarh</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[220px] sm:auto-rows-[180px] md:auto-rows-[210px]">
          {OFFICE_IMAGES.map((image, index) => (
            <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.65, delay: index * 0.07 }} key={image.src} className={`${index === 0 ? "sm:col-span-2 sm:row-span-2" : index === 3 ? "sm:col-span-2" : ""} group overflow-hidden bg-firm-surface`}>
              <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-5 sm:px-6 md:px-12 pb-24 md:pb-32"><div className="max-w-5xl mx-auto bg-firm-walnut text-white p-7 sm:p-10 md:p-16 flex flex-col md:flex-row justify-between gap-10 items-start md:items-center"><div><span className="eyebrow text-firm-brass">Contact the firm</span><h2 className="font-serif text-4xl md:text-6xl leading-none mt-4">Start with a clear conversation.</h2><p className="text-white/65 mt-5 max-w-lg">For legal enquiries, contact the firm at {FIRM.email}.</p></div><Link href="/contact" className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-3 bg-firm-brass text-firm-black px-6 py-4 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#d3b77d] transition-colors">Make an enquiry <ArrowUpRight className="w-4 h-4" /></Link></div></section>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { TIMELINE_EVENTS, FIRM_VALUES, ATTORNEYS } from "@/lib/constants";
import AttorneyCard from "@/components/AttorneyCard";

export default function AboutPage() {
  const sectionReveal = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="bg-firm-black text-firm-ivory min-h-screen">
      {/* 1. BREADCRUMB HERO */}
      <section className="relative pt-36 pb-20 px-6 md:px-12 border-b border-firm-gold/10 gold-diagonal-pattern select-none">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 mb-6 text-[10px] font-sans tracking-[0.2em] text-firm-muted uppercase">
            <Link href="/" className="hover:text-firm-gold transition-colors duration-300">
              Home
            </Link>
            <span>/</span>
            <span className="text-firm-gold">About Us</span>
          </nav>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light italic text-firm-ivory tracking-tight mb-4">
            Our Legacy & Doctrine
          </h1>
          <p className="text-xs font-sans tracking-[0.18em] text-firm-muted uppercase max-w-xl leading-relaxed font-light">
            ESTABLISHED IN 1987 // FOUNDED ON ABSOLUTE RIGOR, PRESTIGE AND UNCOMPROMISING CONFIDENTIALITY.
          </p>
        </div>
      </section>

      {/* 2. HISTORY TIMELINE */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionReveal}
          className="flex flex-col items-center text-center mb-24 select-none"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[1px] bg-firm-gold" />
            <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase">
              CHRONOLOGY
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">
            The Historical Path
          </h2>
          <p className="text-sm font-sans text-firm-muted max-w-xl leading-relaxed uppercase tracking-wider">
            Decades of legislative shifts and landmark transactions. Trace our development from a boutique office to a premier global advocate.
          </p>
        </motion.div>

        {/* Timeline Layout */}
        <div className="relative border-l border-firm-gold/20 lg:border-none max-w-4xl mx-auto pl-8 lg:pl-0">
          {/* Vertical center line on desktop */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-firm-gold/20 -translate-x-1/2" />

          {TIMELINE_EVENTS.map((event, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`relative mb-16 lg:mb-20 flex flex-col lg:flex-row ${
                  isEven ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Custom dot */}
                <div className="absolute left-[-37px] lg:left-1/2 w-4 h-4 bg-firm-black border border-firm-gold rounded-full z-10 -translate-x-1/2" />

                {/* Event text content */}
                <div
                  className={`w-full lg:w-1/2 ${
                    isEven ? "lg:pl-16" : "lg:pr-16"
                  } flex flex-col items-start ${isEven ? "" : "lg:items-end lg:text-right"}`}
                >
                  <span className="font-serif text-3xl md:text-4xl text-firm-gold font-medium mb-1">
                    {event.year}
                  </span>
                  <h3 className="text-lg font-serif text-firm-ivory font-semibold mb-3">
                    {event.title}
                  </h3>
                  <p className="text-sm font-sans text-firm-muted leading-relaxed max-w-md">
                    {event.description}
                  </p>
                </div>

                {/* Empty column */}
                <div className="hidden lg:block w-1/2" />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FIRM VALUES SECTION */}
      <section className="py-24 md:py-32 bg-firm-surface border-y border-firm-gold/10 grain-noise-pattern">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionReveal}
            className="flex flex-col items-center text-center mb-20 select-none"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-[1px] bg-firm-gold" />
              <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase">
                DOCTRINES
              </span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">
              Our Core Pillars
            </h2>
            <p className="text-sm font-sans text-firm-muted max-w-xl leading-relaxed uppercase tracking-wider">
              We govern ourselves by three architectural values to ensure our client representation stands invincible under statutory pressures.
            </p>
          </motion.div>

          {/* Pillars Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
            {FIRM_VALUES.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center group"
              >
                {/* Large Serif Number */}
                <span className="font-serif text-6xl md:text-7xl lg:text-8xl text-firm-gold/30 font-light group-hover:text-firm-gold transition-colors duration-500 mb-6">
                  {value.num}
                </span>
                <h3 className="text-lg font-serif tracking-wider text-firm-ivory font-bold uppercase mb-4">
                  {value.title}
                </h3>
                <p className="text-sm font-sans text-firm-muted leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ATTORNEYS / TEAM SECTION */}
      <section id="attorneys" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionReveal}
          className="flex flex-col items-center text-center mb-20 select-none"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[1px] bg-firm-gold" />
            <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase">
              TEAM
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">
            Partnership & Counsel
          </h2>
          <p className="text-sm font-sans text-firm-muted max-w-xl leading-relaxed uppercase tracking-wider">
            Our elite panel of legal experts who lead negotiations and drive strategic trial operations across federal courts.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ATTORNEYS.map((attorney, idx) => (
            <AttorneyCard key={idx} attorney={attorney} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}

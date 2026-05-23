"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import StatsBar from "@/components/StatsBar";
import PracticeAreaCard from "@/components/PracticeAreaCard";
import AttorneyCard from "@/components/AttorneyCard";
import TestimonialCard from "@/components/TestimonialCard";
import { PRACTICE_AREAS, ATTORNEYS, TESTIMONIALS } from "@/lib/constants";

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Hero parallax effects
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  // Staggered title animations
  const titleContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const titleWordVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  // Section entry fade variants
  const sectionRevealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;
    const scrollAmount = 400;
    const newScroll =
      direction === "left"
        ? carouselRef.current.scrollLeft - scrollAmount
        : carouselRef.current.scrollLeft + scrollAmount;
    carouselRef.current.scrollTo({
      left: newScroll,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-firm-black text-firm-ivory overflow-hidden">
      {/* 1. HERO SECTION */}
      <section
        ref={heroRef}
        className="relative h-screen flex flex-col justify-center items-center px-6 md:px-12 text-center gold-diagonal-pattern border-b border-firm-gold/10"
      >
        {/* Parallax Background Glow Layer */}
        <motion.div
          style={{ y: backgroundY, opacity: heroOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-firm-gold/[0.05] via-transparent to-transparent pointer-events-none"
        />

        {/* Content Container */}
        <motion.div
          style={{ y: contentY }}
          variants={titleContainerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center select-none"
        >
          {/* Accent Label */}
          <motion.span
            variants={titleWordVariants}
            className="text-[10px] sm:text-xs font-sans tracking-[0.25em] text-firm-gold font-bold uppercase mb-6"
          >
            BLACKWOOD & ASSOCIATES // NEW YORK
          </motion.span>

          {/* Staggered Title */}
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.1] mb-8 font-extralight italic">
            <motion.span variants={titleWordVariants} className="block not-italic font-normal text-firm-ivory">
              Justice.
            </motion.span>
            <motion.span variants={titleWordVariants} className="block text-firm-gold/90 my-2">
              Precision.
            </motion.span>
            <motion.span variants={titleWordVariants} className="block not-italic font-normal text-firm-ivory">
              Result.
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.p
            variants={titleWordVariants}
            className="font-sans text-sm sm:text-base md:text-lg text-firm-muted tracking-wide max-w-xl mb-12 uppercase leading-relaxed font-light"
          >
            Trusted counsel for complex corporate mergers, white-collar defense, and private wealth assets since 1987
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={titleWordVariants}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full max-w-md"
          >
            <Link
              href="/contact"
              className="px-8 py-4 bg-firm-gold hover:bg-[#a88837] text-firm-black text-xs font-sans tracking-[0.18em] uppercase font-semibold transition-all duration-300 shadow-xl shadow-firm-gold/10 hover:shadow-firm-gold/20"
            >
              Schedule Consultation
            </Link>
            <Link
              href="/practice-areas"
              className="px-8 py-4 border border-firm-gold/50 hover:border-firm-gold hover:bg-firm-gold/[0.05] text-firm-gold text-xs font-sans tracking-[0.18em] uppercase font-semibold transition-all duration-300"
            >
              Our Practice Areas
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer z-10"
          onClick={() => {
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            });
          }}
        >
          <span className="text-[9px] font-sans tracking-[0.2em] text-firm-muted uppercase font-medium">
            Scroll to Enter
          </span>
          <svg className="w-5 h-5 text-firm-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </motion.div>
      </section>

      {/* 2. STATS BAR */}
      <StatsBar />

      {/* 3. PRACTICE AREAS SECTION */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionRevealVariants}
          className="flex flex-col items-center text-center mb-16 select-none"
        >
          {/* Header layout with decorative pseudo gold line simulated inline */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[1px] bg-firm-gold" />
            <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase">
              DEPARTMENTS
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">
            Elite Legal Advisory
          </h2>
          <p className="text-sm font-sans text-firm-muted max-w-xl leading-relaxed uppercase tracking-wider">
            Our firm delivers state-of-the-art counsel across six tailored disciplines, maintaining absolute legal rigor in high-stakes fields.
          </p>
        </motion.div>

        {/* Practice Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRACTICE_AREAS.map((practice) => (
            <PracticeAreaCard key={practice.id} practice={practice} />
          ))}
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="py-24 md:py-32 bg-firm-surface border-y border-firm-gold/10 grain-noise-pattern relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Quote */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionRevealVariants}
            className="border-l-2 border-firm-gold pl-8 md:pl-12 py-4 select-none"
          >
            <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase mb-4 block">
              OUR DOCTRINE
            </span>
            <blockquote className="font-serif text-3xl md:text-4xl lg:text-5xl font-normal italic leading-tight text-firm-ivory">
              "We don't just practice law — <br />
              we pursue justice."
            </blockquote>
            <p className="text-xs font-sans tracking-widest text-firm-muted uppercase mt-6">
              — JULIAN BLACKWOOD, FOUNDING PARTNER
            </p>
          </motion.div>

          {/* Right Bullet List */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionRevealVariants}
            className="flex flex-col space-y-8"
          >
            {[
              {
                title: "PRESTIGE & CONFIDENTIALITY",
                desc: "Every mandate is treated with complete corporate opacity and highest elite discretion.",
              },
              {
                title: "TIGHT MATHEMATICAL COMPILATION",
                desc: "We analyze regulations with scientific rigor, ensuring zero-margin opportunities for compliance risks.",
              },
              {
                title: "UNAPOLOGETIC ADVOCACY",
                desc: "We fight assertively at state and federal levels to secure our clients' long-term sovereignty.",
              },
              {
                title: "GENERATIONAL CONTINUITY",
                desc: "Protecting sovereign families and private wealth assets across decades of legislative transformations.",
              },
            ].map((bullet, idx) => (
              <div key={idx} className="flex gap-4 items-start group">
                <div className="mt-1 p-1 border border-firm-gold/30 bg-firm-black rounded-none">
                  <svg className="w-3.5 h-3.5 text-firm-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-sans tracking-[0.15em] text-firm-gold font-bold uppercase mb-1.5 group-hover:text-firm-ivory transition-colors duration-300">
                    {bullet.title}
                  </h4>
                  <p className="text-sm font-sans text-firm-muted leading-relaxed">
                    {bullet.desc}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. ATTORNEYS SECTION */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={sectionRevealVariants}
          className="flex flex-col items-center text-center mb-16 select-none"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-[1px] bg-firm-gold" />
            <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase">
              LEADERSHIP
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-6">
            Elite Strategists
          </h2>
          <p className="text-sm font-sans text-firm-muted max-w-xl leading-relaxed uppercase tracking-wider">
            Our firm is led by highly recognized litigators and advisors holding prestigious legal foundations and deep institutional capabilities.
          </p>
        </motion.div>

        {/* Attorney Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ATTORNEYS.map((attorney, idx) => (
            <AttorneyCard key={idx} attorney={attorney} index={idx} />
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS SECTION */}
      <section className="py-24 md:py-32 bg-firm-surface border-y border-firm-gold/10 grain-noise-pattern">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="flex justify-between items-end mb-16 select-none">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-[1px] bg-firm-gold" />
                <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase">
                  VERDICTS
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl font-semibold text-firm-ivory">
                Client Sentiments
              </h2>
            </div>
            {/* Custom Carousel Arrows */}
            <div className="flex gap-4">
              <button
                onClick={() => scrollCarousel("left")}
                className="p-3 border border-firm-gold/30 hover:border-firm-gold hover:bg-firm-gold/10 text-firm-gold transition-all duration-300"
                aria-label="Previous Testimonials"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="p-3 border border-firm-gold/30 hover:border-firm-gold hover:bg-firm-gold/10 text-firm-gold transition-all duration-300"
                aria-label="Next Testimonials"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
          </div>

          {/* Testimonial Snap Scroll Row */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none py-4 scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {TESTIMONIALS.map((testimonial, idx) => (
              <TestimonialCard key={idx} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="py-24 md:py-32 px-6 md:px-12 relative overflow-hidden">
        {/* Left gold gradient accent layout overlay */}
        <div className="absolute top-0 left-0 w-3 md:w-5 h-full bg-gradient-to-b from-firm-gold via-firm-gold/50 to-transparent pointer-events-none" />

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="bg-firm-surface border border-firm-gold/15 p-12 md:p-20 grain-noise-pattern flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative"
          >
            {/* Visual background lines */}
            <div className="absolute inset-0 gold-diagonal-pattern opacity-[0.03] pointer-events-none" />

            <div className="relative z-10 max-w-lg select-none">
              <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase mb-4 block">
                RESOLUTE COUNSEL
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-semibold mb-4 leading-tight">
                Ready to Defend Your Rights?
              </h2>
              <p className="text-sm font-sans text-firm-muted leading-relaxed">
                Connect with our partnership desk. Every strategic conversation is handled with complete, elite confidentiality and absolute professional diligence.
              </p>
            </div>

            <div className="relative z-10 flex-shrink-0">
              <Link
                href="/contact"
                className="px-10 py-5 bg-firm-gold hover:bg-[#a88837] text-firm-black text-xs font-sans tracking-[0.2em] uppercase font-bold transition-all duration-300 shadow-xl shadow-firm-gold/10 inline-block"
              >
                Book Strategic Consultation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

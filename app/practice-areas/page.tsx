"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PRACTICE_AREAS, PracticeArea } from "@/lib/constants";
import PracticeAreaCard from "@/components/PracticeAreaCard";

export default function PracticeAreasPage() {
  const [activeFilter, setActiveFilter] = useState<"All" | "Corporate" | "Individual" | "Defense">("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  // Quick Sidebar Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [practice, setPractice] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const filterOptions: Array<{ name: string; value: typeof activeFilter }> = [
    { name: "All Disciplines", value: "All" },
    { name: "Corporate Assets", value: "Corporate" },
    { name: "Individual Wealth", value: "Individual" },
    { name: "White-Collar Defense", value: "Defense" },
  ];

  const filteredPractices = activeFilter === "All"
    ? PRACTICE_AREAS
    : PRACTICE_AREAS.filter((p) => p.category === activeFilter);

  const handleToggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setName("");
      setEmail("");
      setPractice("");
      setMessage("");
      
      // Clear success feedback state after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-firm-black text-firm-ivory min-h-screen">
      {/* 1. BREADCRUMB HERO */}
      <section className="relative pt-36 pb-20 px-6 md:px-12 border-b border-firm-gold/10 gold-diagonal-pattern select-none">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <nav className="flex items-center gap-2 mb-6 text-[10px] font-sans tracking-[0.2em] text-firm-muted uppercase">
            <Link href="/" className="hover:text-firm-gold transition-colors duration-300">
              Home
            </Link>
            <span>/</span>
            <span className="text-firm-gold">Practice Areas</span>
          </nav>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light italic text-firm-ivory tracking-tight mb-4">
            Practice Jurisdictions
          </h1>
          <p className="text-xs font-sans tracking-[0.18em] text-firm-muted uppercase max-w-xl leading-relaxed">
            CURATED LEGAL DISCIPLINES DESIGNED TO PROVIDE ABSOLUTE STRUCTURAL LEVERAGE.
          </p>
        </div>
      </section>

      {/* 2. FILTER BAR */}
      <section className="border-b border-firm-gold/10 bg-firm-surface/40 py-6 px-6 select-none">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-3 sm:gap-6">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setActiveFilter(opt.value);
                setExpandedId(null); // Close any expanded cards upon changing filter
              }}
              className={`px-5 py-2.5 text-[10px] font-sans tracking-[0.2em] uppercase transition-all duration-300 font-semibold border ${
                activeFilter === opt.value
                  ? "bg-firm-gold text-firm-black border-firm-gold"
                  : "border-firm-gold/20 hover:border-firm-gold/50 text-firm-muted hover:text-firm-ivory"
              }`}
            >
              {opt.name}
            </button>
          ))}
        </div>
      </section>

      {/* 3. MAIN CONTENT: GRID + STICKY SIDEBAR */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          
          {/* Practice areas expandable grid */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredPractices.map((practice) => (
                <PracticeAreaCard
                  key={practice.id}
                  practice={practice}
                  isExpandable={true}
                  isExpanded={expandedId === practice.id}
                  onToggle={() => handleToggle(practice.id)}
                />
              ))}
            </AnimatePresence>
            {filteredPractices.length === 0 && (
              <p className="text-sm font-sans text-firm-muted italic">No practice areas available under this category.</p>
            )}
          </div>

          {/* Sticky Sidebar Consultation Form */}
          <div className="lg:sticky lg:top-28 bg-firm-surface border border-firm-gold/15 p-8 grain-noise-pattern">
            <h3 className="font-serif text-2xl font-semibold mb-2 text-firm-ivory">
              Direct Counsel
            </h3>
            <p className="text-xs font-sans text-firm-muted leading-relaxed uppercase tracking-wider mb-6 pb-4 border-b border-firm-gold/10">
              Submit your inquiry directly to our managing partnership desk.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Form Input fields */}
              <div>
                <label htmlFor="sidebar-name" className="block text-[9px] font-sans tracking-widest text-firm-muted uppercase font-bold mb-2">
                  FULL NAME
                </label>
                <input
                  id="sidebar-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-firm-black border border-firm-gold/20 hover:border-firm-gold/40 focus:border-firm-gold focus:outline-none px-4 py-3 text-xs font-sans text-firm-ivory transition-colors duration-300"
                  placeholder="e.g. Sterling Montgomery"
                />
              </div>

              <div>
                <label htmlFor="sidebar-email" className="block text-[9px] font-sans tracking-widest text-firm-muted uppercase font-bold mb-2">
                  EMAIL ADDRESS
                </label>
                <input
                  id="sidebar-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-firm-black border border-firm-gold/20 hover:border-firm-gold/40 focus:border-firm-gold focus:outline-none px-4 py-3 text-xs font-sans text-firm-ivory transition-colors duration-300"
                  placeholder="e.g. counsel@client.com"
                />
              </div>

              <div>
                <label htmlFor="sidebar-focus" className="block text-[9px] font-sans tracking-widest text-firm-muted uppercase font-bold mb-2">
                  PRACTICE FOCUS
                </label>
                <select
                  id="sidebar-focus"
                  value={practice}
                  onChange={(e) => setPractice(e.target.value)}
                  className="w-full bg-firm-black border border-firm-gold/20 hover:border-firm-gold/40 focus:border-firm-gold focus:outline-none px-4 py-3 text-xs font-sans text-firm-ivory transition-colors duration-300"
                >
                  <option value="">Select Department...</option>
                  {PRACTICE_AREAS.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sidebar-msg" className="block text-[9px] font-sans tracking-widest text-firm-muted uppercase font-bold mb-2">
                  BRIEF MANDATE OUTLINE
                </label>
                <textarea
                  id="sidebar-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-firm-black border border-firm-gold/20 hover:border-firm-gold/40 focus:border-firm-gold focus:outline-none px-4 py-3 text-xs font-sans text-firm-ivory transition-colors duration-300 resize-none"
                  placeholder="Provide a high-level overview..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-firm-gold hover:bg-[#a88837] text-firm-black text-xs font-sans tracking-widest uppercase font-bold transition-all duration-300 shadow-xl shadow-firm-gold/5 hover:shadow-firm-gold/15"
              >
                {isSubmitting ? "TRANSMITTING..." : "TRANSMIT INQUIRY"}
              </button>
            </form>

            {/* Success Feedback Banner */}
            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  className="mt-6 p-4 bg-firm-gold/10 border border-firm-gold text-center text-xs font-sans tracking-wide text-firm-gold font-semibold"
                >
                  MANDATE SECURELY TRANSMITTED. <br />
                  A PARTNER WILL REACH OUT WITHIN 2 HOURS.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>
    </div>
  );
}

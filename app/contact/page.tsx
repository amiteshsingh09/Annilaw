"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { PRACTICE_AREAS } from "@/lib/constants";

export default function ContactPage() {
  // Form input states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [practice, setPractice] = useState("");
  const [message, setMessage] = useState("");

  // Input focus states for floating labels
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [messageFocused, setMessageFocused] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !practice) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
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
            <span className="text-firm-gold">Contact Us</span>
          </nav>
          
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light italic text-firm-ivory tracking-tight mb-4">
            Strategic Consultation
          </h1>
          <p className="text-xs font-sans tracking-[0.18em] text-firm-muted uppercase max-w-xl leading-relaxed">
            ESTABLISH CONTACT WITH THE PARTNERSHIP DESK. ABSOLUTE CONFIDENTIALITY ASSURED.
          </p>
        </div>
      </section>

      {/* 2. SPLIT LAYOUT */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Contact Form */}
          <div className="bg-firm-surface border border-firm-gold/15 p-8 md:p-12 grain-noise-pattern relative overflow-hidden min-h-[580px] flex flex-col justify-center">
            <div className="absolute inset-0 gold-diagonal-pattern opacity-[0.02] pointer-events-none" />

            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  key="form-container"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-10"
                >
                  <h2 className="font-serif text-2xl md:text-3xl font-semibold mb-2">
                    Counsel Inquiry
                  </h2>
                  <p className="text-xs font-sans text-firm-muted uppercase tracking-wider mb-10 pb-4 border-b border-firm-gold/10">
                    Fields marked * are mandatory under audit checks.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Floating Input: Name */}
                    <div className="relative border-b border-firm-gold/20 py-1 hover:border-firm-gold/40 focus-within:border-firm-gold transition-colors duration-300">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onFocus={() => setNameFocused(true)}
                        onBlur={() => setNameFocused(false)}
                        className="w-full bg-transparent focus:outline-none text-sm text-firm-ivory pt-5 pb-1 font-sans"
                      />
                      <label
                        className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase font-sans tracking-[0.15em] ${
                          nameFocused || name
                            ? "top-0 text-firm-gold text-[9px] -translate-y-2"
                            : "top-5 text-firm-muted text-xs translate-y-0"
                        }`}
                      >
                        Full Name *
                      </label>
                    </div>

                    {/* Split Row: Email and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {/* Floating Input: Email */}
                      <div className="relative border-b border-firm-gold/20 py-1 hover:border-firm-gold/40 focus-within:border-firm-gold transition-colors duration-300">
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          onFocus={() => setEmailFocused(true)}
                          onBlur={() => setEmailFocused(false)}
                          className="w-full bg-transparent focus:outline-none text-sm text-firm-ivory pt-5 pb-1 font-sans"
                        />
                        <label
                          className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase font-sans tracking-[0.15em] ${
                            emailFocused || email
                              ? "top-0 text-firm-gold text-[9px] -translate-y-2"
                              : "top-5 text-firm-muted text-xs translate-y-0"
                          }`}
                        >
                          Email Address *
                        </label>
                      </div>

                      {/* Floating Input: Phone */}
                      <div className="relative border-b border-firm-gold/20 py-1 hover:border-firm-gold/40 focus-within:border-firm-gold transition-colors duration-300">
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          onFocus={() => setPhoneFocused(true)}
                          onBlur={() => setPhoneFocused(false)}
                          className="w-full bg-transparent focus:outline-none text-sm text-firm-ivory pt-5 pb-1 font-sans"
                        />
                        <label
                          className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase font-sans tracking-[0.15em] ${
                            phoneFocused || phone
                              ? "top-0 text-firm-gold text-[9px] -translate-y-2"
                              : "top-5 text-firm-muted text-xs translate-y-0"
                          }`}
                        >
                          Phone Number *
                        </label>
                      </div>
                    </div>

                    {/* Standard Select: Practice Area */}
                    <div className="flex flex-col">
                      <label className="text-[9px] font-sans tracking-widest text-firm-muted uppercase font-bold mb-2">
                        Practice Jurisdiction *
                      </label>
                      <select
                        required
                        value={practice}
                        onChange={(e) => setPractice(e.target.value)}
                        className="w-full bg-firm-black border border-firm-gold/20 hover:border-firm-gold/40 focus:border-firm-gold focus:outline-none px-4 py-3.5 text-xs font-sans text-firm-ivory transition-colors duration-300 rounded-none"
                      >
                        <option value="">Select jurisdiction department...</option>
                        {PRACTICE_AREAS.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Floating Input: Message */}
                    <div className="relative border-b border-firm-gold/20 py-1 hover:border-firm-gold/40 focus-within:border-firm-gold transition-colors duration-300">
                      <textarea
                        rows={3}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onFocus={() => setMessageFocused(true)}
                        onBlur={() => setMessageFocused(false)}
                        className="w-full bg-transparent focus:outline-none text-sm text-firm-ivory pt-6 pb-1 font-sans resize-none"
                      />
                      <label
                        className={`absolute left-0 transition-all duration-300 pointer-events-none uppercase font-sans tracking-[0.15em] ${
                          messageFocused || message
                            ? "top-0 text-firm-gold text-[9px] -translate-y-2"
                            : "top-5 text-firm-muted text-xs translate-y-0"
                        }`}
                      >
                        Brief Mandate Details *
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4.5 bg-firm-gold hover:bg-[#a88837] text-firm-black text-xs font-sans tracking-widest uppercase font-bold transition-all duration-300 shadow-xl shadow-firm-gold/5"
                    >
                      {isSubmitting ? "TRANSMITTING DATA..." : "SECURELY TRANSMIT FORM"}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success-container"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col items-center text-center p-6 select-none"
                >
                  {/* Animated Success Checkmark Ring */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                    className="w-20 h-20 bg-firm-gold/10 border-2 border-firm-gold rounded-full flex items-center justify-center mb-8"
                  >
                    <svg className="w-10 h-10 text-firm-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </motion.div>

                  <h2 className="font-serif text-3xl font-semibold mb-4 text-firm-gold italic">
                    Transmission Secure
                  </h2>
                  <p className="text-sm font-sans text-firm-muted uppercase tracking-[0.12em] leading-relaxed max-w-sm mb-8">
                    Your mandate has been successfully encrypted and routed to our Senior Partners.
                  </p>
                  <p className="text-xs font-sans text-firm-muted leading-relaxed max-w-xs border-t border-firm-gold/10 pt-4">
                    Reference Code: <span className="text-firm-gold">#BWA-87-0187</span> <br />
                    Response window: Under 2 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Office Info + Map Placeholder */}
          <div className="flex flex-col space-y-12">
            
            {/* Directories */}
            <div className="select-none">
              <span className="text-[10px] tracking-[0.2em] font-sans text-firm-gold font-bold uppercase mb-4 block">
                HEADQUARTERS
              </span>
              <h2 className="font-serif text-3xl font-semibold mb-6">
                Blackwood Manhattan
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-firm-gold/10 pt-6">
                <div>
                  <h4 className="text-[10px] font-sans tracking-widest text-firm-gold font-bold uppercase mb-2">
                    POSTAL ADDRESS
                  </h4>
                  <p className="text-xs font-sans text-firm-muted leading-relaxed uppercase tracking-wider">
                    750 Fifth Avenue, 42nd Floor<br />
                    New York, NY 10019
                  </p>
                </div>
                <div>
                  <h4 className="text-[10px] font-sans tracking-widest text-firm-gold font-bold uppercase mb-2">
                    COMMUNICATIONS
                  </h4>
                  <p className="text-xs font-sans text-firm-muted leading-relaxed tracking-wider">
                    T: +1 (212) 555-0187<br />
                    F: +1 (212) 555-0188<br />
                    E: counsel@blackwoodlaw.com
                  </p>
                </div>
              </div>
            </div>

            {/* Premium Custom Map Placeholder */}
            <div className="relative w-full h-[320px] bg-firm-surface border border-firm-gold/15 overflow-hidden group">
              <div className="absolute inset-0 gold-diagonal-pattern opacity-[0.05]" />
              <div className="absolute inset-0 bg-gradient-to-tr from-firm-black/80 via-transparent to-transparent z-10" />

              {/* Graphic Design in place of boring iframe map matching Dark Ivory Gravitas theme */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center select-none z-20">
                {/* Central Gold Node Pin */}
                <div className="relative mb-4">
                  <div className="absolute -inset-2 bg-firm-gold/20 rounded-full animate-ping pointer-events-none" />
                  <div className="w-8 h-8 rounded-full bg-firm-black border border-firm-gold flex items-center justify-center relative shadow-lg shadow-black">
                    <span className="w-2.5 h-2.5 bg-firm-gold rounded-full" />
                  </div>
                </div>

                <h4 className="font-serif text-lg text-firm-ivory font-semibold mb-1 group-hover:text-firm-gold transition-colors duration-300">
                  Fifth Avenue // Manhattan
                </h4>
                <p className="text-[10px] font-sans tracking-widest text-firm-muted uppercase max-w-xs leading-relaxed">
                  Located high above the Plaza District. Valet parking is available at the central courtyard entrance.
                </p>
              </div>

              {/* Decorative coordinate lines */}
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-firm-gold/10" />
              <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-firm-gold/10" />
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PracticeArea } from "@/lib/constants";

interface PracticeAreaCardProps {
  practice: PracticeArea;
  index?: number;
  isExpandable?: boolean;
  isExpanded?: boolean;
  onToggle?: () => void;
}

export default function PracticeAreaCard({
  practice,
  index = 0,
  isExpandable = false,
  isExpanded = false,
  onToggle,
}: PracticeAreaCardProps) {
  // Render beautiful custom inline SVGs for each icon type
  const renderIcon = (iconName: string) => {
    const baseClass = "w-8 h-8 text-firm-gold transition-transform duration-500 group-hover:scale-110";
    
    switch (iconName) {
      case "balance":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17m0 0l-4-4m4 4l4-4M4 9h16M4 9l2 5h4L4 9zm10 0l2 5h4l-2-5" />
          </svg>
        );
      case "shield":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        );
      case "building":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h18M12 3h.008v.008H12V3z" />
          </svg>
        );
      case "scale":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M3 12h18M3 12l3-3m-3 3l3 3m15-3l-3-3m3 3l-3 3" />
          </svg>
        );
      case "briefcase":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 .621-.504 1.125-1.125 1.125H4.875A1.125 1.125 0 013.75 18.4V14.15m16.5 0c0-1.17-.937-2.115-2.096-2.083l-3.432.092a2.25 2.25 0 01-1.498-.315l-1.858-1.244a2.25 2.25 0 00-2.496 0L7.52 11.844a2.25 2.25 0 01-1.498.315l-3.43-.092C1.437 12.035.5 12.981.5 14.15m19.75 0a2.25 2.25 0 01-2.25 2.25H3a2.25 2.25 0 01-2.25-2.25M6.75 12V7.5a2.25 2.25 0 012.25-2.25h6a2.25 2.25 0 012.25 2.25V12m-9-6.75h9" />
          </svg>
        );
      case "gavel":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.75l3 3m-9.75 6.75l-3 3m7.5-15l3 3m-6 0l3-3m-6.75 6.75l3 3m-6 0l3-3M4.5 19.5h15" />
          </svg>
        );
      case "lightbulb":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75v1.5m-3-4.5h6m-7.5-3.75a6 6 0 1110.5 0c-.9 1.17-1.5 2.03-1.5 3.75h-6c0-1.72-.6-2.58-1.5-3.75z" />
          </svg>
        );
      case "handshake":
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 12.75l2.25 2.25a2.12 2.12 0 003 0l.75-.75m-6.75-1.5L4.5 15.75m3-3l2.25-2.25a2.12 2.12 0 013 0l1.5 1.5m-9.75 3.75l-1.5-1.5a2.12 2.12 0 010-3l3.75-3.75a2.12 2.12 0 013 0l.75.75 1.5-1.5a2.12 2.12 0 013 0l3.75 3.75a2.12 2.12 0 010 3l-1.5 1.5" />
          </svg>
        );
      case "globe":
        default:
        return (
          <svg className={baseClass} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-.778.099-1.533.284-2.253" />
          </svg>
        );
    }
  };

  const cardContent = (
    <>
      <div className="flex items-center justify-between mb-6">
        <div className="p-3 bg-firm-black/50 border border-firm-gold/10 rounded-none inline-block">
          {renderIcon(practice.icon)}
        </div>
        {isExpandable && (
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="text-firm-gold cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </motion.div>
        )}
      </div>
      <h3 className="text-xl font-serif text-firm-ivory font-semibold mb-3 group-hover:text-firm-gold transition-colors duration-300">
        {practice.title}
      </h3>
      <p className="text-sm font-sans text-firm-muted leading-relaxed mb-4">
        {practice.summary}
      </p>

      {isExpandable && (
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-firm-gold/10 pt-4 mt-4"
            >
              <p className="text-sm font-sans text-firm-ivory/80 leading-relaxed">
                {practice.details}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );

  const baseStyles =
    "group block bg-firm-surface border p-8 transition-all duration-300 ease-out cursor-pointer hover:-translate-y-1 will-change-transform";
  const borderStyles = isExpanded
    ? "border-firm-gold shadow-lg shadow-firm-gold/5"
    : "border-transparent hover:border-firm-gold/50";

  return (
    <motion.div
      onClick={isExpandable ? onToggle : undefined}
      className={`${baseStyles} ${borderStyles}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
    >
      {cardContent}
    </motion.div>
  );
}

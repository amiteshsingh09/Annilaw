"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "The firm", href: "/about" },
  { name: "Practice", href: "/practice-areas" },
  { name: "People", href: "/about#attorneys" },
  { name: "Contact", href: "/contact" },
];

const menuVariants = {
  closed: {
    opacity: 0,
    y: "-100%",
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      when: "afterChildren",
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
      when: "beforeChildren",
      staggerChildren: 0.07,
    },
  },
};

const linkVariants = {
  closed: { opacity: 0, y: -18 },
  open: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const scrollY = window.scrollY;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={`fixed left-0 top-0 z-[10000] w-full transition-all duration-500 ${
          isScrolled || isOpen
            ? "border-b border-firm-gold/20 bg-firm-black/90 py-4 shadow-lg shadow-black/40 backdrop-blur-md"
            : "border-b border-transparent bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:px-12">
          <Link href="/" className="group flex min-w-0 flex-col">
            <span className="whitespace-nowrap font-serif text-[clamp(0.82rem,3.7vw,1.5rem)] font-bold leading-none tracking-[0.06em] text-firm-ivory transition-colors duration-300 group-hover:text-firm-gold">
              WANKHEDE AND PARTNER LLP
            </span>
            <span className="mt-1 truncate text-[7px] uppercase tracking-[0.2em] text-firm-muted transition-colors duration-300 group-hover:text-firm-gold/70 sm:text-[7.5px]">
              LEGAL PRACTICE // BILASPUR, CHHATTISGARH
            </span>
          </Link>

          <div className="hidden items-center space-x-8 md:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-firm-ivory/80 transition-colors duration-300 hover:text-firm-gold"
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 h-px w-full bg-firm-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="relative z-[80] flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-firm-ivory transition-colors hover:border-firm-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-firm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-firm-black md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <span className={`absolute h-px w-5 bg-firm-ivory transition-transform duration-300 ${isOpen ? "rotate-45" : "-translate-y-2"}`} />
            <span className={`absolute h-px w-5 bg-firm-ivory transition-all duration-300 ${isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"}`} />
            <span className={`absolute h-px w-5 bg-firm-ivory transition-transform duration-300 ${isOpen ? "-rotate-45" : "translate-y-2"}`} />
          </button>
        </div>
      </nav>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed inset-0 z-[9999] flex h-[100dvh] w-full items-start justify-center overflow-y-auto overscroll-contain bg-firm-black px-5 pb-10 pt-28 grain-noise-pattern gold-diagonal-pattern"
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                minHeight: "100dvh",
                backgroundColor: "#17120F",
              }}
            >
              <div className="relative z-10 flex w-full max-w-sm flex-col">
                {navLinks.map((link, index) => (
                  <motion.div key={link.name} variants={linkVariants}>
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex min-h-20 items-center justify-between border-b border-white/10 px-2 py-4 text-firm-ivory transition-colors duration-300 hover:text-firm-gold focus:outline-none focus-visible:text-firm-gold"
                    >
                      <span>
                        <span className="block font-serif text-3xl tracking-wide">{link.name}</span>
                        <span className="mt-1 block text-[8px] uppercase tracking-[0.2em] text-firm-muted group-hover:text-firm-gold/70">
                          {link.name === "Home" ? "Return to start" : `Discover our ${link.name}`}
                        </span>
                      </span>
                      <span className="font-sans text-[10px] tracking-[0.18em] text-firm-gold/70">0{index + 1}</span>
                    </Link>
                  </motion.div>
                ))}
                <p className="mt-8 px-2 text-[9px] uppercase tracking-[0.2em] text-white/40">Press Escape to close</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </>
  );
}

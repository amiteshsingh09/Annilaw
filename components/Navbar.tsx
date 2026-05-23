"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Practice Areas", href: "/practice-areas" },
    { name: "Attorneys", href: "/about#attorneys" },
    { name: "Contact", href: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        when: "afterChildren",
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const linkVariants = {
    closed: { opacity: 0, y: -20 },
    open: { opacity: 1, y: 0 },
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-firm-black/90 backdrop-blur-md border-b border-firm-gold/20 py-4 shadow-lg shadow-black/40"
            : "bg-transparent py-6 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="group flex flex-col">
            <span className="font-serif text-lg md:text-xl lg:text-2xl tracking-[0.08em] text-firm-ivory group-hover:text-firm-gold transition-colors duration-300 font-bold uppercase">
              BLACKWOOD & ASSOCIATES
            </span>
            <span className="text-[7.5px] font-sans tracking-[0.25em] text-firm-muted group-hover:text-firm-gold/70 transition-colors duration-300 uppercase">
              ESTABLISHED 1987 // WE PURSUE JUSTICE
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="relative text-[10px] font-sans tracking-[0.18em] text-firm-ivory/80 hover:text-firm-gold transition-colors duration-300 uppercase py-2 font-medium"
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-firm-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex flex-col justify-between w-6 h-[14px] text-firm-ivory focus:outline-none z-50 relative"
            aria-label="Toggle Menu"
          >
            <span
              className={`w-full h-[1px] bg-firm-ivory transition-all duration-300 origin-left ${
                isOpen ? "rotate-45 translate-y-[1px]" : ""
              }`}
            />
            <span
              className={`w-full h-[1px] bg-firm-ivory transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-full h-[1px] bg-firm-ivory transition-all duration-300 origin-left ${
                isOpen ? "-rotate-45 -translate-y-[1px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 w-full h-screen bg-firm-black z-40 flex flex-col justify-center items-center grain-noise-pattern gold-diagonal-pattern"
          >
            <div className="flex flex-col space-y-8 text-center">
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={linkVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-3xl sm:text-4xl text-firm-ivory hover:text-firm-gold transition-colors duration-300 tracking-wider block"
                  >
                    {link.name}
                  </Link>
                  <span className="block text-[8px] font-sans text-firm-muted tracking-[0.2em] uppercase mt-1">
                    {link.name === "Home" ? "Return to Start" : `Discover our ${link.name}`}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

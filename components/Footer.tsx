"use client";

import Link from "next/link";
import { PRACTICE_AREAS } from "@/lib/constants";
import { FIRM } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-firm-black border-t border-firm-gold/20 pt-20 pb-10 px-6 md:px-12 grain-noise-pattern z-10 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        {/* Column 1: Logo & Tagline */}
        <div className="flex flex-col space-y-4">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-xl tracking-[0.08em] text-firm-ivory font-bold uppercase">
              WANKHEDE AND PARTNER LLP
            </span>
            <span className="text-[7.5px] font-sans tracking-[0.25em] text-firm-muted uppercase">
              LEGAL PRACTICE // BILASPUR, CHHATTISGARH
            </span>
          </Link>
          <p className="text-sm font-sans text-firm-muted leading-relaxed max-w-xs">
            Legal representation, advisory and dispute resolution grounded in preparation and clear strategy.
          </p>
        </div>

        {/* Column 2: Practice Areas */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-xs tracking-[0.15em] text-firm-gold font-semibold uppercase">
            Practice Areas
          </h4>
          <ul className="flex flex-col space-y-2">
            {PRACTICE_AREAS.slice(0, 4).map((practice) => (
              <li key={practice.id}>
                <Link
                  href="/practice-areas"
                  className="text-xs font-sans tracking-wide text-firm-muted hover:text-firm-gold transition-colors duration-300 uppercase"
                >
                  {practice.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Office Info */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-xs tracking-[0.15em] text-firm-gold font-semibold uppercase">
            Bilaspur Office
          </h4>
          <p className="text-xs font-sans text-firm-muted leading-relaxed uppercase tracking-wider">
            {FIRM.address[0]}<br />
            {FIRM.address[1]}<br />
            {FIRM.address[2]}
          </p>
          <p className="text-xs font-sans text-firm-muted leading-relaxed tracking-wider">
            E: {FIRM.email}<br />
            Internship: {FIRM.internshipEmail}
          </p>
        </div>

        {/* Column 4: Discretion Notice */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-serif text-xs tracking-[0.15em] text-firm-gold font-semibold uppercase">
            Discretion Notice
          </h4>
          <p className="text-xs font-sans text-firm-muted leading-relaxed uppercase tracking-wide">
            For legal enquiries and internship applications, please write to the relevant firm email address.
          </p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-firm-gold/10 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
        <span className="text-[10px] font-sans tracking-widest text-firm-muted uppercase">
          © {new Date().getFullYear()} WANKHEDE AND PARTNER LLP. ALL RIGHTS RESERVED.
        </span>
        <div className="flex space-x-6 text-[10px] font-sans tracking-widest text-firm-muted uppercase">
          <Link href="/contact" className="hover:text-firm-gold transition-colors duration-300">
            Privacy Policy
          </Link>
          <span>//</span>
          <Link href="/contact" className="hover:text-firm-gold transition-colors duration-300">
            Terms of Counsel
          </Link>
        </div>
      </div>
    </footer>
  );
}

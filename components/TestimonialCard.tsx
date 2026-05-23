"use client";

import { Testimonial } from "@/lib/constants";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="relative bg-firm-surface border border-firm-gold/10 p-8 md:p-10 w-[290px] sm:w-[360px] md:w-[420px] flex-shrink-0 snap-start select-none overflow-hidden group hover:border-firm-gold/30 transition-all duration-300">
      {/* Huge Background Quote Symbol */}
      <span className="absolute -top-4 -left-2 font-serif text-[140px] leading-none text-firm-gold/[0.08] select-none pointer-events-none group-hover:text-firm-gold/[0.12] transition-colors duration-500">
        “
      </span>

      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          {/* Star Rating */}
          <div className="flex gap-1 mb-6">
            {Array.from({ length: 5 }).map((_, idx) => (
              <svg
                key={idx}
                className={`w-4 h-4 fill-firm-gold text-firm-gold ${
                  idx < testimonial.rating ? "opacity-100" : "opacity-20"
                }`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10.868 2.784c.345-.94 1.683-.94 2.028 0l1.176 3.2c.04.108.14.181.253.181h3.385c.99 0 1.4.127.6.76l-2.738 2.167a.273.273 0 00-.097.298l1.176 3.2c.345.94-.725 1.716-1.528 1.128l-2.738-2.167a.273.273 0 00-.298 0l-2.738 2.167c-.803.588-1.873-.188-1.528-1.128l1.176-3.2a.273.273 0 00-.097-.298l-2.738-2.167c-.8-.633-.39-.76.6-.76h3.385c.112 0 .212-.073.252-.182l1.177-3.2z" />
              </svg>
            ))}
          </div>

          {/* Quote Text */}
          <p className="font-serif text-base md:text-lg text-firm-ivory leading-relaxed italic mb-8 relative">
            "{testimonial.quote}"
          </p>
        </div>

        {/* Client Bio */}
        <div className="border-t border-firm-gold/10 pt-4">
          <h4 className="font-serif text-base text-firm-gold font-medium">
            {testimonial.name}
          </h4>
          <span className="text-[10px] font-sans tracking-[0.15em] text-firm-muted uppercase font-semibold">
            {testimonial.caseType}
          </span>
        </div>
      </div>
    </div>
  );
}

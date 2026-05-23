"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface CountUpNumberProps {
  end: number;
  duration?: number; // duration in ms, default 2000
  prefix?: string;
  suffix?: string;
}

export default function CountUpNumber({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
}: CountUpNumberProps) {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function (easeOutQuad)
      const easeOutValue = percentage * (2 - percentage);
      const currentVal = Math.floor(easeOutValue * end);

      setCount(currentVal);

      if (progress < duration) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, end, duration]);

  return (
    <span ref={containerRef} className="font-serif">
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

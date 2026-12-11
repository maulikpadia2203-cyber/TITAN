"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const shouldReduce = useReducedMotion();

  if (shouldReduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WatchDialSpinner({ size = 44 }: { size?: number }) {
  const shouldReduce = useReducedMotion();
  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      aria-label="Horological dial emblem"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <circle
          cx="32"
          cy="32"
          r="29"
          fill="none"
          stroke="rgba(212,180,120,0.35)"
          strokeWidth="1"
        />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="32"
            y1="5"
            x2="32"
            y2={deg % 90 === 0 ? "10" : "8"}
            stroke="#D4B478"
            strokeWidth={deg % 90 === 0 ? "1.6" : "0.9"}
            transform={`rotate(${deg} 32 32)`}
          />
        ))}
        <motion.line
          x1="32"
          y1="32"
          x2="32"
          y2="13"
          stroke="#D4B478"
          strokeWidth="1.4"
          strokeLinecap="round"
          style={{ originX: "32px", originY: "32px" }}
          animate={shouldReduce ? {} : { rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <line
          x1="32"
          y1="32"
          x2="43"
          y2="32"
          stroke="#F5F0E6"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="32" r="2.2" fill="#D4B478" />
      </svg>
    </div>
  );
}

export function PagePreloader() {
  const [visible, setVisible] = useState(true);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), shouldReduce ? 100 : 750);
    return () => clearTimeout(timer);
  }, [shouldReduce]);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.45, delay: shouldReduce ? 0 : 0.35 }}
      onAnimationComplete={() => setVisible(false)}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy pointer-events-none"
    >
      <WatchDialSpinner size={68} />
      <p className="mt-4 font-serif text-lg tracking-[0.35em] text-gold uppercase">
        The Upgrade Edit
      </p>
      <p className="mt-1 text-[10px] tracking-[0.28em] text-silver uppercase">
        Titan · Conceptual Academic Showcase
      </p>
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();
  const [display, setDisplay] = useState(shouldReduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (shouldReduce) {
      setDisplay(value);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, shouldReduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export function MagneticHover({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const shouldReduce = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  if (shouldReduce) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
        setOffset({ x, y });
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

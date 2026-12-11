"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { MILESTONE_STAGES } from "@/data/campaign";

export function MilestoneTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = MILESTONE_STAGES[activeIndex];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? MILESTONE_STAGES.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => (prev === MILESTONE_STAGES.length - 1 ? 0 : prev + 1));

  return (
    <div className="space-y-10">
      {/* Watch Dial-Inspired Horizontal 6-Stage Navigator */}
      <div className="relative">
        <div className="hidden lg:block absolute top-6 inset-x-8 h-px bg-gold/25" />
        <div
          className="hidden lg:block absolute top-6 left-8 h-px bg-gold transition-all duration-500"
          style={{
            width: `calc(${(activeIndex / (MILESTONE_STAGES.length - 1)) * 100}% - 4rem)`,
          }}
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10">
          {MILESTONE_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-start lg:items-center text-left lg:text-center p-3 transition-all border lg:border-0 ${
                  isActive
                    ? "border-gold bg-navy-light/80 lg:bg-transparent"
                    : "border-gold/15 bg-navy/40 lg:bg-transparent opacity-80 hover:opacity-100"
                }`}
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full border text-xs font-semibold tracking-widest transition-all duration-500 ${
                    isActive
                      ? "border-gold bg-gold text-navy scale-110 shadow-[0_0_24px_rgba(212,180,120,0.45)]"
                      : isPast
                      ? "border-gold/70 bg-navy text-gold"
                      : "border-gold/30 bg-navy text-silver group-hover:border-gold/70"
                  }`}
                >
                  {stage.stepNumber}
                </div>
                <span
                  className={`mt-3 text-xs tracking-[0.16em] uppercase transition-colors ${
                    isActive ? "text-gold font-semibold" : "text-ivory/80"
                  }`}
                >
                  {stage.stage}
                </span>
                <span className="mt-0.5 text-[10px] text-silver/75">{stage.ageTag}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Milestone Showcase */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-12 border border-gold/25 bg-navy-light/50 overflow-hidden"
        >
          <div className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px] bg-navy-deep overflow-hidden">
            <img
              src={current.image}
              alt={`${current.stage} — ${current.watchStyle}`}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
              <span className="border border-gold/40 bg-navy/85 px-3 py-1 text-[10px] tracking-[0.2em] text-gold uppercase">
                Stage {current.stepNumber} · {current.ageTag}
              </span>
              <div className="flex items-center gap-2 text-xs text-ivory/90 bg-navy/80 px-3 py-1 border border-gold/25">
                <span className="h-2 w-2 rounded-full bg-gold" />
                <span className="tabular-nums">
                  {activeIndex + 1} / {MILESTONE_STAGES.length}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.24em] text-gold uppercase">
                The Evolution of Time · Chapter {current.stepNumber}
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
                {current.stage}
              </h3>

              <p className="mt-5 text-base leading-relaxed text-ivory/90">
                {current.emotionalMessage}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-gold/20 py-5">
                <div>
                  <span className="block text-[10px] tracking-[0.2em] text-silver/75 uppercase">
                    Relevant Watch Style
                  </span>
                  <span className="mt-1 block text-sm font-medium text-gold-light">
                    {current.watchStyle}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.2em] text-silver/75 uppercase">
                    Personal Achievement
                  </span>
                  <span className="mt-1 block text-sm text-ivory/90">
                    {current.achievement}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={`/products/${current.recommendedSlug}`}
                className="inline-flex items-center gap-2 bg-gold px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-navy transition-colors hover:bg-gold-light"
              >
                {current.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous milestone"
                  className="flex h-10 w-10 items-center justify-center border border-gold/30 text-ivory hover:border-gold hover:text-gold transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next milestone"
                  className="flex h-10 w-10 items-center justify-center border border-gold/30 text-ivory hover:border-gold hover:text-gold transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

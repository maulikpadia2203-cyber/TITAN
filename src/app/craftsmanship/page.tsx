"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Award, Compass, Layers, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const DIAL_LAYERS = [
  {
    id: "wandering-hours",
    title: "Stellar Wandering Hours & Automatics",
    tag: "~18 Months of Engineering Refinement",
    description:
      "Cited in Titan's FY 2025–26 Annual Report, signature complications such as Titan Stellar Wandering Hours required nearly 18 months of iterative mechanical engineering—giving young upgraders genuine horological depth that smartwatches cannot replicate.",
  },
  {
    id: "edge-calibre",
    title: "Titan Edge Ultra-Slim Architecture",
    tag: "Launched 2002 · GPHG Stage",
    description:
      "Born from relentless miniaturisation, Titan Edge pairs razor-slim quartz geometry with high-tech ceramic and sapphire crystals—slipping effortlessly under tailored corporate cuffs.",
  },
  {
    id: "hosur-plants",
    title: "11 Manufacturing & Assembly Facilities",
    tag: "Tata–TIDCO Heritage Since 1984",
    description:
      "Backed by Titan's in-house toolrooms, CAD engineering, and skilled horology artisans across 11 facilities as of 31 March 2026—supporting a ₹5,267 crore watches division.",
  },
  {
    id: "premiumisation",
    title: "Analogue Premiumisation Ladder",
    tag: "₹5,000–₹25,000+ Growth Segment",
    description:
      "As India's smartwatch shipments declined 17.6% in 2025 (IDC) and Titan analogue watches grew in the early thirties percent in Q2 FY27, Titan is moving young Fastrack and Sonata upgraders up the value curve.",
  },
];

export default function CraftsmanshipPage() {
  const shouldReduce = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState(0);
  const current = DIAL_LAYERS[activeLayer];

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 border-b border-gold/20">
        <p className="text-xs tracking-[0.26em] text-gold uppercase">
          Content Pillar 02 · Behind the Dial
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-ivory leading-[1.08] max-w-4xl">
          Behind the Dial.
          <span className="block italic text-gold">Engineering That Outlasts Trends.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base text-silver leading-relaxed">
          Explore the horological craft, materials, and in-house engineering across
          Titan&apos;s 11 manufacturing and assembly plants that power the upgrade from
          campus quartz to timeless analogue mastery.
        </p>

        <div className="mt-10 relative border border-gold/30 overflow-hidden shadow-2xl">
          <img
            src="/images/craftsmanship-macro.jpg"
            alt="Macro view of mechanical watch gears, brass tweezers, and sapphire crystal bevel"
            className="w-full max-h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                Verified Heritage Context (Annual Report 2025–26)
              </p>
              <p className="font-serif text-xl sm:text-2xl text-ivory">
                11 manufacturing & assembly plants · Early-30s% analogue growth (Q2 FY27)
              </p>
            </div>
            <a
              href="https://www.titan.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gold/50 bg-navy/80 px-4 py-2 text-xs tracking-[0.16em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
            >
              Visit Official Titan.co.in
            </a>
          </div>
        </div>
      </section>

      {/* Interactive Animated Watch Movement Explorer */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-b border-gold/20">
        <div className="mb-10">
          <p className="text-xs tracking-[0.25em] text-gold uppercase">
            Interactive Horology Explorer
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
            Anatomy of a Titan Upgrade
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-gold/25 bg-navy-deep p-6 sm:p-10">
          {/* Animated SVG Watch Mechanism */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              <svg viewBox="0 0 260 260" className="w-full h-full">
                {/* Outer Case & Bezel */}
                <circle
                  cx="130"
                  cy="130"
                  r="120"
                  fill="#091525"
                  stroke="#D4B478"
                  strokeWidth="2"
                />
                <circle
                  cx="130"
                  cy="130"
                  r="108"
                  fill="none"
                  stroke="rgba(212,180,120,0.3)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                />

                {/* Rotating Main Gear */}
                <motion.g
                  animate={shouldReduce ? {} : { rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "130px", originY: "130px" }}
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="64"
                    fill="none"
                    stroke="rgba(212,180,120,0.55)"
                    strokeWidth="1.5"
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <line
                      key={deg}
                      x1="130"
                      y1="66"
                      x2="130"
                      y2="194"
                      stroke="rgba(212,180,120,0.28)"
                      strokeWidth="1"
                      transform={`rotate(${deg} 130 130)`}
                    />
                  ))}
                </motion.g>

                {/* Counter-Rotating Escapement Wheel */}
                <motion.g
                  animate={shouldReduce ? {} : { rotate: -360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "96px", originY: "156px" }}
                >
                  <circle
                    cx="96"
                    cy="156"
                    r="24"
                    fill="none"
                    stroke="#E5CD9F"
                    strokeWidth="1.4"
                  />
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <line
                      key={deg}
                      x1="96"
                      y1="132"
                      x2="96"
                      y2="180"
                      stroke="rgba(229,205,159,0.45)"
                      strokeWidth="1"
                      transform={`rotate(${deg} 96 156)`}
                    />
                  ))}
                </motion.g>

                {/* Sweep Second Hand */}
                <motion.line
                  x1="130"
                  y1="145"
                  x2="130"
                  y2="34"
                  stroke="#D4B478"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  animate={shouldReduce ? {} : { rotate: 360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  style={{ originX: "130px", originY: "130px" }}
                />

                {/* Minute & Hour Hands */}
                <line
                  x1="130"
                  y1="130"
                  x2="178"
                  y2="82"
                  stroke="#F5F0E6"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <line
                  x1="130"
                  y1="130"
                  x2="94"
                  y2="96"
                  stroke="#F5F0E6"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="130" cy="130" r="4.5" fill="#D4B478" />
              </svg>
            </div>
          </div>

          {/* Clickable Component Breakdown */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DIAL_LAYERS.map((layer, idx) => (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayer(idx)}
                  className={`p-4 text-left border transition-all ${
                    idx === activeLayer
                      ? "border-gold bg-gold text-navy"
                      : "border-gold/25 bg-navy-light/45 text-ivory hover:border-gold"
                  }`}
                >
                  <span
                    className={`block text-[10px] tracking-[0.18em] uppercase ${
                      idx === activeLayer ? "text-navy/80 font-semibold" : "text-gold"
                    }`}
                  >
                    0{idx + 1} · {layer.tag}
                  </span>
                  <span className="mt-1 block font-serif text-lg font-medium">
                    {layer.title}
                  </span>
                </button>
              ))}
            </div>

            <div className="border border-gold/30 bg-navy-light/55 p-6">
              <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                {current.tag}
              </p>
              <h3 className="mt-1 font-serif text-2xl text-ivory">{current.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-silver">
                {current.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Materials & Philosophy */}
      <section className="bg-ivory text-charcoal py-16 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Materiality & Design Philosophy
            </p>
            <h2 className="mt-2 font-serif text-4xl text-navy">
              Why Analogue Craft Beats Disposable Gadgets
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-charcoal/15 bg-white p-6">
              <ShieldCheck className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl text-navy">
                Sapphire & Mineral Crystals
              </h3>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                Flagship Edge Ceramic models utilise scratch-resistant sapphire crystal,
                preserving dial clarity long after charging cables become obsolete.
              </p>
            </div>

            <div className="border border-charcoal/15 bg-white p-6">
              <Layers className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl text-navy">
                Ceramic, Steel & Fine Leather
              </h3>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                From brushed stainless-steel link bracelets in Maritime & Regalia to sleek
                ceramic profiles in Edge, tactile weight signals career permanence.
              </p>
            </div>

            <div className="border border-charcoal/15 bg-white p-6">
              <Award className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl text-navy">
                Built to Keep Every Milestone
              </h3>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                Designed to celebrate graduations, first salaries, and promotions—turning
                daily timekeeping into an expression of personal identity.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-navy px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-gold hover:bg-navy-light"
            >
              Explore Collections <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/find-your-watch"
              className="inline-flex items-center gap-2 border border-navy px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:bg-navy hover:text-ivory transition-colors"
            >
              <Compass className="h-4 w-4" /> Find Your Perfect Watch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, Compass, Layers, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const PILLARS = [
  {
    year: "1984 – 1988",
    title: "The Hosur Foundation",
    detail:
      "Established as a joint venture between the Tata Group and TIDCO under Xerxes Desai, Titan built its flagship watchmaking plant in Hosur, Tamil Nadu—training local graduates into precision micro-engineers.",
  },
  {
    year: "1992",
    title: "Titan Raga & Jewellery Horology",
    detail:
      "Introduced as an Indian women's watch expression and evolved into an iconic jewellery-watch sub-brand celebrated for sculpted metallic silhouettes and celebratory warmth.",
  },
  {
    year: "2002 & GPHG",
    title: "Titan Edge Ultra-Slim Innovation",
    detail:
      "Shocked global horology with one of the world's slimmest quartz movements—eventually competing on the international Grand Prix d'Horlogerie de Genève (GPHG) stage.",
  },
  {
    year: "Mechanical Era",
    title: "Titan Mechanical & Automata",
    detail:
      "Blending traditional exposed gear trains, balance wheels, and sapphire crystals with contemporary Indian aesthetics assembled at Titan's precision facilities.",
  },
];

export default function CraftsmanshipPage() {
  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 border-b border-gold/20">
        <p className="text-xs tracking-[0.26em] text-gold uppercase">
          Verified Brand Heritage & Watchmaking Story
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-ivory leading-[1.08] max-w-4xl">
          Precision Born in Hosur.
          <span className="block italic text-gold">Worn Across Generations.</span>
        </h1>
        <p className="mt-5 max-w-2xl text-base text-silver leading-relaxed">
          Understanding why upgrading from a youthful campus timepiece to a Titan
          analogue watch feels significant starts with the engineering discipline inside
          every case.
        </p>

        <div className="mt-10 relative border border-gold/30 overflow-hidden shadow-2xl">
          <img
            src="/images/craftsmanship-macro.jpg"
            alt="Macro view of mechanical watch gears, brass tweezers, and sapphire crystal bevel"
            className="w-full max-h-[520px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                Verified Heritage Context
              </p>
              <p className="font-serif text-xl sm:text-2xl text-ivory">
                In-house CAD toolrooms, component fabrication & multi-stage reliability testing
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

      {/* Four Heritage Milestones */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((item, idx) => (
            <Reveal
              key={item.year}
              delay={idx * 0.08}
              className="border border-gold/25 bg-navy-light/45 p-7"
            >
              <span className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                {item.year}
              </span>
              <h2 className="mt-2 font-serif text-3xl text-ivory">{item.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-silver">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Materials & Anatomy */}
      <section className="bg-ivory text-charcoal py-16 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Materiality & Finish
            </p>
            <h2 className="mt-2 font-serif text-4xl text-navy">
              What Defines an Upgrade on the Wrist
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-charcoal/15 bg-white p-6">
              <ShieldCheck className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl text-navy">
                Sapphire & Mineral Crystals
              </h3>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                Flagship Edge Ceramic models utilise scratch-resistant sapphire crystal,
                preserving dial clarity across years of daily office and travel wear.
              </p>
            </div>

            <div className="border border-charcoal/15 bg-white p-6">
              <Layers className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl text-navy">
                High-Tech Ceramic & Steel
              </h3>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                From brushed stainless-steel link bracelets in Maritime & Regalia to sleek
                ceramic profiles in Edge, tactile weight signals permanence.
              </p>
            </div>

            <div className="border border-charcoal/15 bg-white p-6">
              <Award className="h-6 w-6 text-gold-dark" />
              <h3 className="mt-4 font-serif text-2xl text-navy">
                In-House Movement Legacy
              </h3>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                Decades of Hosur micro-engineering bridge dependable quartz accuracy with
                skeletonised mechanical artistry.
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
              <Compass className="h-4 w-4" /> Find Your Next Titan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Instagram,
  Layers,
  Sparkles,
  Users,
  Youtube,
  ArrowRight,
  Clock,
} from "lucide-react";
import {
  CONTENT_PILLARS,
  CREATOR_TIERS,
  SAMPLE_UGC_POSTS,
  WEEKLY_CONTENT_CALENDAR,
} from "@/data/campaign";
import { Reveal } from "@/components/MotionPrimitives";

export default function SocialHubPage() {
  const [selectedDay, setSelectedDay] = useState(WEEKLY_CONTENT_CALENDAR[0].day);
  const [selectedPillarFilter, setSelectedPillarFilter] = useState("All");

  const filteredPosts =
    selectedPillarFilter === "All"
      ? SAMPLE_UGC_POSTS
      : SAMPLE_UGC_POSTS.filter((p) => p.pillar === selectedPillarFilter);

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <section className="border-b border-gold/20 pb-10">
          <div className="inline-flex items-center gap-2 border border-gold/45 bg-navy-light/70 px-4 py-1.5 text-[10px] tracking-[0.22em] text-gold uppercase">
            PROPOSED GROUP CREATIVE – DEMONSTRATION SOCIAL MEDIA HUB
          </div>
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-4xl sm:text-6xl text-ivory leading-[1.08]">
                Social Media Campaign Hub
              </h1>
              <p className="mt-4 max-w-2xl text-sm sm:text-base text-silver leading-relaxed">
                An Instagram Reels and YouTube Shorts-led ecosystem uniting Milestone
                Stories, Behind the Dial craft proof, #MyFirstTitan UGC, and Find Your Fit
                store-visit triggers. No fictional likes, follower counts, or fake
                testimonials are displayed.
              </p>
            </div>
            <Link
              href="/campaign"
              className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:bg-gold-light shrink-0"
            >
              Watch 25s Ad Storyboard <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* Instagram, Shorts & Poster Mockups */}
        <section>
          <div className="mb-8">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Platform Creative Formats · Demonstration Mockups
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
              Instagram Reels, YouTube Shorts & Campaign Poster
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {/* Instagram Reel Concept */}
            <div className="border border-gold/30 bg-navy-deep overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-gold/15 flex items-center justify-between text-[10px] tracking-[0.18em] text-gold uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Instagram className="h-3.5 w-3.5" /> Instagram Reel (Hero)
                </span>
                <span>15–30s Vertical</span>
              </div>
              <div className="relative aspect-[4/5] bg-black overflow-hidden">
                <img
                  src="/images/story-evolution.jpg"
                  alt="Instagram Reel Concept Mockup"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/40 p-5 flex flex-col justify-between">
                  <span className="self-start bg-navy/85 border border-gold/35 px-2.5 py-1 text-[10px] text-gold uppercase tracking-wider">
                    Concept Mockup · No Live Metrics
                  </span>
                  <div>
                    <p className="font-serif text-2xl text-ivory">
                      “First salary in. Time to step up.”
                    </p>
                    <p className="mt-1 text-xs text-silver">
                      Before & after wrist transition · #MyFirstTitan #TheUpgradeEdit
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* YouTube Shorts Preview */}
            <div className="border border-gold/30 bg-navy-deep overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-gold/15 flex items-center justify-between text-[10px] tracking-[0.18em] text-gold uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Youtube className="h-3.5 w-3.5" /> YouTube Shorts
                </span>
                <span>Hindi + Regional Subs</span>
              </div>
              <div className="relative aspect-[4/5] bg-black overflow-hidden">
                <img
                  src="/images/craftsmanship-macro.jpg"
                  alt="YouTube Shorts Behind the Dial Mockup"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/25 to-navy-deep/45 p-5 flex flex-col justify-between">
                  <span className="self-start bg-navy/85 border border-gold/35 px-2.5 py-1 text-[10px] text-gold uppercase tracking-wider">
                    Behind the Dial · Concept
                  </span>
                  <div>
                    <p className="font-serif text-2xl text-ivory">
                      “Why Titan Stellar took 18 months of engineering”
                    </p>
                    <p className="mt-1 text-xs text-silver">
                      Craft proof for Tier-2 & Metro audiences · #TheUpgradeEdit
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Poster */}
            <div className="border border-gold/30 bg-navy-deep overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-gold/15 flex items-center justify-between text-[10px] tracking-[0.18em] text-gold uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" /> Key Campaign Poster
                </span>
                <span>OOH / Carousel Cover</span>
              </div>
              <div className="relative aspect-[4/5] bg-black overflow-hidden">
                <img
                  src="/images/hero-watch.jpg"
                  alt="Campaign Poster Mockup"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/35 to-navy-deep/70 p-6 flex flex-col justify-between text-center">
                  <div>
                    <p className="font-serif text-xl tracking-[0.3em] text-ivory">TITAN</p>
                    <p className="text-[9px] tracking-[0.22em] text-gold uppercase mt-1">
                      Proposed Student Creative
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl text-ivory leading-tight">
                      YOUR JOURNEY.
                      <span className="block italic text-gold">YOUR TITAN.</span>
                    </p>
                    <p className="mt-2 text-xs text-ivory/90 uppercase tracking-widest">
                      Every milestone deserves an upgrade.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Weekly Pilot Content Calendar (Report Section 5.2.1) */}
        <section className="border border-gold/25 bg-navy-deep p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs tracking-[0.24em] text-gold uppercase">
                Report Section 5.2.1 · 14-Week Pilot Cadence
              </p>
              <h2 className="mt-1 font-serif text-3xl text-ivory flex items-center gap-2.5">
                <Calendar className="h-6 w-6 text-gold" />
                Weekly Content Calendar
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 border border-gold/30 bg-navy-light/50 px-3.5 py-2 text-xs text-silver">
              <Clock className="h-3.5 w-3.5 text-gold" />
              Test Windows: Weekdays 7–10 PM IST & Weekend Mid-Mornings
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {WEEKLY_CONTENT_CALENDAR.map((slot) => {
              const active = selectedDay === slot.day;
              return (
                <button
                  key={slot.day}
                  type="button"
                  onClick={() => setSelectedDay(slot.day)}
                  className={`p-4 text-left border transition-all flex flex-col justify-between ${
                    active
                      ? "border-gold bg-gold text-navy"
                      : "border-gold/20 bg-navy-light/40 text-ivory hover:border-gold/60"
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[10px] font-semibold tracking-[0.2em] uppercase ${
                        active ? "text-navy/80" : "text-gold"
                      }`}
                    >
                      {slot.day}
                    </span>
                    <span className="mt-1.5 block font-serif text-lg font-medium leading-snug">
                      {slot.pillar}
                    </span>
                    <span
                      className={`mt-1 block text-[11px] ${
                        active ? "text-navy/90 font-medium" : "text-silver"
                      }`}
                    >
                      {slot.format}
                    </span>
                  </div>
                  <p
                    className={`mt-3 pt-2 border-t text-[11px] leading-relaxed ${
                      active
                        ? "border-navy/20 text-navy"
                        : "border-gold/15 text-silver/85"
                    }`}
                  >
                    {slot.focus}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3 Creator Collaboration Tiers */}
        <section>
          <div className="mb-6">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              ₹72 Lakh Creator & UGC Allocation (30% of Pilot)
            </p>
            <h2 className="mt-1 font-serif text-3xl text-ivory flex items-center gap-2.5">
              <Users className="h-6 w-6 text-gold" />
              Three-Tier Creator Collaboration Concept
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREATOR_TIERS.map((c) => (
              <div
                key={c.tier}
                className="border border-gold/25 bg-navy-light/45 p-6 space-y-3"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  {c.tier}
                </span>
                <p className="text-sm font-medium text-ivory">{c.profile}</p>
                <p className="text-xs leading-relaxed text-silver">{c.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* #MyFirstTitan Proposed UGC Grid */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs tracking-[0.24em] text-gold uppercase">
                Proposed User-Generated Content · Conceptual Samples Only
              </p>
              <h2 className="mt-1 font-serif text-3xl text-ivory flex items-center gap-2.5">
                <Layers className="h-6 w-6 text-gold" />
                #MyFirstTitan Storytelling Concepts
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {["All", ...CONTENT_PILLARS.map((p) => p.title)].map((pill) => (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setSelectedPillarFilter(pill)}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-wider border ${
                    selectedPillarFilter === pill
                      ? "border-gold bg-gold text-navy font-semibold"
                      : "border-gold/25 text-silver hover:border-gold"
                  }`}
                >
                  {pill}
                </button>
              ))}
            </div>
          </div>

          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="border border-gold/20 bg-navy-deep flex flex-col overflow-hidden"
              >
                <div className="px-4 py-3 border-b border-gold/15 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-ivory">{post.handle}</p>
                    <p className="text-[10px] text-silver/75">{post.city}</p>
                  </div>
                  <span className="border border-gold/30 px-2 py-0.5 text-[9px] uppercase tracking-wider text-gold">
                    Demo Concept
                  </span>
                </div>
                <img
                  src={post.image}
                  alt={post.milestone}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-gold uppercase">
                      {post.pillar} · {post.milestone}
                    </p>
                    <p className="mt-2 text-xs text-ivory/90 leading-relaxed">
                      {post.caption}
                    </p>
                  </div>
                  <p className="mt-3 pt-2 border-t border-gold/10 text-[10px] text-gold-light">
                    {post.hashtags}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </section>
      </div>
    </div>
  );
}

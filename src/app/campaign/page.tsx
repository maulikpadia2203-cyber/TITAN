"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Film,
  Instagram,
  Youtube,
  Copy,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import {
  CONTENT_PILLARS,
  MILESTONE_STAGES,
  STORYBOARD_SCENES,
} from "@/data/campaign";
import { WATCH_PRODUCTS } from "@/data/watches";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/MotionPrimitives";

const CAMPAIGN_CAPTION = `Every journey begins with a moment. With every milestone, you become more.
Your college watch kept pace with late lectures and unscripted beginnings.
Now, your career milestones call for a quiet signature on the wrist.

Every milestone deserves an upgrade.
Your Journey. Your Upgrade. Your Titan.

Share your upgrade story with #MyFirstTitan & #TheUpgradeEdit.
[Proposed Student Campaign Creative — Not an Official Titan Advertisement]`;

export default function CampaignPage() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [copiedCaption, setCopiedCaption] = useState(false);

  const currentScene = STORYBOARD_SCENES[sceneIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 0.5;
        if (next >= 25) {
          setIsPlaying(false);
          setSceneIdx(STORYBOARD_SCENES.length - 1);
          return 25;
        }
        const matchedIdx = STORYBOARD_SCENES.findIndex(
          (s) => next >= s.startSec && next < s.endSec
        );
        if (matchedIdx !== -1) {
          setSceneIdx(matchedIdx);
        }
        return next;
      });
    }, 500);

    return () => clearInterval(timer);
  }, [isPlaying]);

  const jumpToScene = (idx: number) => {
    setSceneIdx(idx);
    setElapsedSec(STORYBOARD_SCENES[idx].startSec);
  };

  const restartFilm = () => {
    setSceneIdx(0);
    setElapsedSec(0);
    setIsPlaying(true);
  };

  const copyCaption = async () => {
    try {
      await navigator.clipboard.writeText(CAMPAIGN_CAPTION);
      setCopiedCaption(true);
      setTimeout(() => setCopiedCaption(false), 2200);
    } catch {
      // Clipboard fallback silently handled
    }
  };

  return (
    <div className="pt-28 pb-20 bg-navy min-h-screen">
      {/* Campaign Hero Intro */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 border-b border-gold/20">
        <div className="inline-flex items-center gap-2 border border-gold/45 bg-navy-light/80 px-4 py-1.5 text-[11px] tracking-[0.22em] text-gold uppercase">
          <Film className="h-3.5 w-3.5" />
          PROPOSED GROUP CREATIVE – NOT AN EXISTING TITAN ADVERTISEMENT.
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-serif text-4xl sm:text-6xl text-ivory leading-[1.08]">
              THE UPGRADE EDIT
              <span className="block text-gold italic mt-1">
                Every Milestone Deserves an Upgrade.
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-silver leading-relaxed max-w-2xl">
              An Instagram Reels and YouTube Shorts-led campaign designed in our DSMM
              report to convert 23–30-year-old Fastrack and Sonata buyers into Titan
              analogue & automatic owners—bridging social inspiration directly into
              city store visits.
            </p>
          </div>
          <div className="lg:col-span-4 border border-gold/25 bg-navy-light/60 p-5">
            <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
              Campaign Objectives (Revised Report)
            </p>
            <ul className="mt-3 space-y-2 text-xs text-ivory/90">
              <li>• Upgrade 23–30 Fastrack/Sonata users (₹5K–₹25K+ ladder)</li>
              <li>• Capture Milestone Gift-Givers (Graduation to First Salary)</li>
              <li>• Expand into high-growth Tier-2/3/4 graduate cities</li>
              <li>• Tie social engagement to measurable store bookings</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Four Official Content Pillars */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 border-b border-gold/20">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.25em] text-gold uppercase">
              Campaign Architecture · Report Section 5.2
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
              Four Strategic Content Pillars
            </h2>
          </div>
          <Link
            href="/social-hub"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-gold hover:underline"
          >
            View Weekly Content Calendar <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CONTENT_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="border border-gold/25 bg-navy-light/45 p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  Pillar {pillar.number}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-ivory">{pillar.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-silver">
                  {pillar.description}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-gold/15 text-[10px] tracking-wider uppercase text-gold-light">
                {pillar.format}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 25-Second Storyboard Player */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.25em] text-gold uppercase">
              Interactive 25-Second Ad Film Prototype
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
              Animated Campaign Storyboard
            </h2>
          </div>
          <span className="border border-gold/40 bg-navy-deep px-3 py-1.5 text-[10px] tracking-[0.2em] text-gold uppercase">
            PROPOSED GROUP CREATIVE – NOT AN EXISTING TITAN ADVERTISEMENT.
          </span>
        </Reveal>

        <div className="border border-gold/30 bg-navy-deep overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 relative aspect-video lg:aspect-auto lg:min-h-[430px] overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentScene.id}
                  src={currentScene.image}
                  alt={currentScene.title}
                  initial={{ opacity: 0.2, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.2 }}
                  transition={{ duration: 0.6 }}
                  className="h-full w-full object-cover opacity-85"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/45" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="bg-navy/90 border border-gold/40 px-3 py-1 text-[10px] tracking-[0.2em] text-gold uppercase">
                  {currentScene.timeRange} · {currentScene.moodBadge}
                </span>
                <span className="bg-navy/90 border border-gold/25 px-3 py-1 text-xs font-mono text-ivory tabular-nums">
                  {elapsedSec.toFixed(1)}s / 25.0s
                </span>
              </div>

              <div className="absolute bottom-5 inset-x-5 bg-navy/90 backdrop-blur-md border border-gold/30 p-4">
                <p className="font-serif text-lg sm:text-xl italic text-gold-light">
                  {currentScene.voiceover}
                </p>
                <p className="mt-1 text-xs text-silver">{currentScene.caption}</p>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-navy-light/40">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                  Scene {sceneIdx + 1} of 6 · {currentScene.timeRange}
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-ivory">
                  {currentScene.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ivory/90">
                  {currentScene.visualDirection}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (elapsedSec >= 25) {
                        restartFilm();
                      } else {
                        setIsPlaying((p) => !p);
                      }
                    }}
                    className="inline-flex items-center gap-2 bg-gold px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:bg-gold-light"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />{" "}
                        {elapsedSec > 0 && elapsedSec < 25 ? "Resume" : "Play 25s Film"}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={restartFilm}
                    className="inline-flex items-center gap-2 border border-gold/35 px-4 py-2.5 text-xs tracking-[0.16em] uppercase text-ivory hover:border-gold hover:text-gold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Restart
                  </button>
                </div>

                <div className="mt-5">
                  <div className="h-1.5 w-full bg-navy border border-gold/20 overflow-hidden">
                    <div
                      className="h-full bg-gold transition-all duration-300"
                      style={{ width: `${(elapsedSec / 25) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2 pt-5 border-t border-gold/15">
                {STORYBOARD_SCENES.map((scene, idx) => (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    className={`p-2.5 text-left border transition-all ${
                      idx === sceneIdx
                        ? "border-gold bg-gold/15 text-gold"
                        : "border-gold/15 bg-navy/60 text-silver hover:border-gold/45"
                    }`}
                  >
                    <span className="block text-[10px] font-semibold tracking-wider uppercase tabular-nums">
                      {scene.timeRange}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-ivory line-clamp-1">
                      {scene.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6-Stage College-to-Career Transformation Overview */}
      <section className="bg-ivory text-charcoal py-16 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold-dark uppercase">
              Consumer Behaviour Insight
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-navy">
              The 6-Stage College-to-Career Upgrade Arc
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              Rather than abandoning Fastrack and Sonata roots, The Upgrade Edit treats them
              as proud Season One chapters—creating an aspirational bridge into Titan&apos;s
              premium analogue & automatic collections.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {MILESTONE_STAGES.map((m) => (
              <div key={m.id} className="border border-charcoal/15 bg-white p-5 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
                    Stage {m.stepNumber}
                  </span>
                  <h3 className="mt-1 font-serif text-xl text-navy">{m.stage}</h3>
                  <p className="mt-2 text-xs text-charcoal/75 leading-relaxed">
                    {m.achievement}
                  </p>
                </div>
                <p className="mt-3 pt-2 border-t border-charcoal/10 text-[11px] font-medium text-navy">
                  {m.watchStyle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Suite: Poster, Instagram Reel, YouTube Shorts, Caption */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <Reveal className="mb-10">
          <p className="text-xs tracking-[0.25em] text-gold uppercase">
            Multi-Format Campaign Creatives · Proposed Mockups
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
            Campaign Poster, Reels, Shorts & Copy Suite
          </h2>
          <p className="mt-2 text-xs text-silver">
            PROPOSED GROUP CREATIVE – NOT AN EXISTING TITAN ADVERTISEMENT.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 border border-gold/30 bg-navy-deep flex flex-col">
            <div className="px-4 py-3 border-b border-gold/20 flex items-center justify-between text-[10px] tracking-[0.2em] text-gold uppercase">
              <span>Key Campaign Poster</span>
              <span>Print / OOH</span>
            </div>
            <div className="relative flex-1 min-h-[420px] overflow-hidden">
              <img
                src="/images/hero-watch.jpg"
                alt="Proposed Upgrade Edit Campaign Poster"
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/35 to-navy-deep/75 p-7 flex flex-col justify-between text-center">
                <div>
                  <p className="font-serif text-xl tracking-[0.3em] text-ivory">TITAN</p>
                  <p className="text-[9px] tracking-[0.25em] text-gold uppercase mt-1">
                    Proposed Academic Poster
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-ivory leading-tight">
                    EVERY MILESTONE
                    <span className="block italic text-gold">DESERVES AN UPGRADE.</span>
                  </p>
                  <p className="mt-3 text-xs tracking-[0.18em] text-ivory/90 uppercase">
                    Your Journey. Your Upgrade. Your Titan.
                  </p>
                  <p className="mt-4 text-[9px] tracking-[0.16em] text-silver/80 uppercase">
                    PROPOSED GROUP CREATIVE – NOT AN EXISTING TITAN ADVERTISEMENT.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 border border-gold/30 bg-navy-deep flex flex-col">
            <div className="px-4 py-3 border-b border-gold/20 flex items-center justify-between text-[10px] tracking-[0.2em] text-gold uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Instagram className="h-3.5 w-3.5" /> Instagram Reel Creative
              </span>
              <span>9:16 Vertical</span>
            </div>
            <div className="relative flex-1 min-h-[420px] overflow-hidden">
              <img
                src="/images/story-evolution.jpg"
                alt="Instagram Reel Vertical Mockup"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-transparent to-navy-deep/50 p-5 flex flex-col justify-between">
                <div className="flex justify-between items-center text-[10px] text-ivory/90">
                  <span className="bg-navy/80 px-2.5 py-1 border border-gold/30">
                    Reels · 0:25
                  </span>
                  <span className="bg-navy/80 px-2.5 py-1 border border-gold/30 text-gold">
                    Concept Mockup
                  </span>
                </div>
                <div>
                  <p className="inline-block bg-gold text-navy px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase">
                    Milestone Stories · #MyFirstTitan
                  </p>
                  <p className="mt-2 font-serif text-xl text-ivory">
                    “From campus watch to first Titan.”
                  </p>
                  <p className="mt-1 text-[11px] text-silver">
                    @conceptual_upgrade_edit · #TheUpgradeEdit #MyFirstTitan
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 border border-gold/30 bg-navy-deep flex flex-col">
            <div className="px-4 py-3 border-b border-gold/20 flex items-center justify-between text-[10px] tracking-[0.2em] text-gold uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Youtube className="h-3.5 w-3.5" /> YouTube Shorts Creative
              </span>
              <span>Sound-On Cut</span>
            </div>
            <div className="relative flex-1 min-h-[420px] overflow-hidden">
              <img
                src="/images/craftsmanship-macro.jpg"
                alt="YouTube Shorts Macro Craft Mockup"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy/25 to-navy-deep/50 p-5 flex flex-col justify-between">
                <div className="flex justify-between items-center text-[10px] text-ivory/90">
                  <span className="bg-navy/80 px-2.5 py-1 border border-gold/30">
                    Shorts · 0:15
                  </span>
                  <span className="bg-navy/80 px-2.5 py-1 border border-gold/30 text-gold">
                    Concept Mockup
                  </span>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
                    Behind the Dial · Engineering Story
                  </p>
                  <p className="mt-1 font-serif text-xl text-ivory">
                    “18 Months Behind One Dial — Why Craft Endures”
                  </p>
                  <Link
                    href="/find-your-watch"
                    className="mt-3 inline-flex items-center gap-1.5 bg-gold/90 text-navy px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider"
                  >
                    Find Your Fit Quiz <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border border-gold/30 bg-navy-light/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-xs tracking-[0.22em] text-gold uppercase">
                Proposed Social Media Caption
              </p>
              <h3 className="font-serif text-2xl text-ivory">
                Ready-to-Present Copy Framework
              </h3>
            </div>
            <button
              type="button"
              onClick={copyCaption}
              className="inline-flex items-center gap-2 border border-gold/45 px-4 py-2 text-xs tracking-[0.16em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
            >
              {copiedCaption ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy Caption
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-ivory/90 bg-navy-deep/80 p-5 border border-gold/15">
            {CAMPAIGN_CAPTION}
          </pre>
        </div>
      </section>

      {/* Milestone-Based Product Recommendations */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Campaign Conversion Links
            </p>
            <h2 className="mt-1 font-serif text-3xl text-ivory">
              Featured Milestone Upgrades
            </h2>
          </div>
          <Link
            href="/find-your-watch"
            className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light"
          >
            <Sparkles className="h-3.5 w-3.5" /> Personalise via Quiz
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {WATCH_PRODUCTS.slice(0, 3).map((product) => (
            <ProductCard key={product.id} product={product} variant="dark" />
          ))}
        </div>
      </section>
    </div>
  );
}

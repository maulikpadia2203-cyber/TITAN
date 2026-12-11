"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Gift,
  Instagram,
  Sparkles,
  Calendar,
  Compass,
  ShieldCheck,
} from "lucide-react";
import { WATCH_CATEGORIES, WATCH_PRODUCTS } from "@/data/watches";
import { GIFTING_CATEGORIES, SAMPLE_UGC_POSTS } from "@/data/campaign";
import { ProductCard } from "@/components/ProductCard";
import { MilestoneTimeline } from "@/components/MilestoneTimeline";
import { MagneticHover, Reveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showStoryForm, setShowStoryForm] = useState(false);
  const [storyHandle, setStoryHandle] = useState("");
  const [storyCity, setStoryCity] = useState("Ahmedabad");
  const [storyMilestone, setStoryMilestone] = useState("First Salary Upgrade");
  const [storyText, setStoryText] = useState("");
  const [customStory, setCustomStory] = useState<{
    handle: string;
    city: string;
    milestone: string;
    caption: string;
  } | null>(null);
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 700], [0, shouldReduce ? 0 : 90]);

  const displayedProducts = useMemo(() => {
    if (selectedCategory === "All") return WATCH_PRODUCTS.slice(0, 6);
    const filtered = WATCH_PRODUCTS.filter((w) => w.category === selectedCategory);
    return filtered.length > 0 ? filtered : WATCH_PRODUCTS.slice(0, 4);
  }, [selectedCategory]);

  return (
    <div className="overflow-x-hidden">
      {/* SECTION B — CINEMATIC HERO */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-navy">
        <motion.div
          style={{ y: heroParallax }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <img
            src="/images/hero-watch.jpg"
            alt="Titan Edge inspired luxury midnight navy and champagne gold watch on obsidian slate"
            className="h-full w-full object-cover object-center opacity-70 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/60" />
        </motion.div>

        {/* Subtle radial champagne light sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[520px] w-[520px] rounded-full bg-gold/10 blur-[120px] animate-shimmer"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={shouldReduce ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2.5 border border-gold/40 bg-navy/70 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span className="text-[11px] font-medium tracking-[0.26em] text-gold uppercase">
                The Upgrade Edit · Conceptual Campaign Showcase
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduce ? {} : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-[0.04em] leading-[1.04] text-ivory"
            >
              YOUR TIME.
              <span className="block text-gold-gradient italic mt-1">
                YOUR EVOLUTION.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduce ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-6 text-xl sm:text-2xl font-serif text-ivory/90 tracking-wide"
            >
              Every milestone deserves an upgrade.
            </motion.p>

            <motion.p
              initial={shouldReduce ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              className="mt-3 text-xs sm:text-sm tracking-[0.22em] text-gold uppercase"
            >
              Your Journey. Your Upgrade. Your Titan.
            </motion.p>

            <motion.div
              initial={shouldReduce ? {} : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticHover>
                <Link
                  href="/find-your-watch"
                  className="group inline-flex items-center gap-3 bg-gold px-7 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-navy transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_30px_rgba(212,180,120,0.35)]"
                >
                  Explore Your Next Titan
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticHover>

              <MagneticHover>
                <Link
                  href="/campaign"
                  className="inline-flex items-center gap-3 border border-gold/50 bg-navy/50 px-7 py-4 text-xs font-medium tracking-[0.2em] uppercase text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
                >
                  Discover Your Journey
                </Link>
              </MagneticHover>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#emotional-story"
          aria-label="Scroll to Emotional Brand Story"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[10px] tracking-[0.26em] text-gold/80 uppercase hover:text-gold transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {/* SECTION C — EMOTIONAL BRAND STORY (Warm Ivory Contrast Section) */}
      <section
        id="emotional-story"
        className="bg-ivory text-charcoal py-20 lg:py-28 border-t border-gold/30"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden border border-gold/40 shadow-2xl">
                  <img
                    src="/images/story-evolution.jpg"
                    alt="Young Indian professional adjusting his tailored cuff to reveal a gold and navy analogue watch"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="hidden sm:block absolute -bottom-5 -right-5 border border-gold/50 bg-navy px-6 py-4 text-ivory shadow-xl max-w-xs">
                  <p className="text-[10px] tracking-[0.24em] text-gold uppercase">
                    Theme · The Evolution of Time
                  </p>
                  <p className="mt-1 font-serif text-lg italic text-ivory">
                    “From campus bold to boardroom poised.”
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.26em] text-gold-dark uppercase">
                Chapter I · Personal Evolution
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-navy leading-[1.12]">
                You Have Changed. Shouldn&apos;t Your Watch?
              </h2>
              <div className="mt-5 h-px w-20 bg-gold" />

              <p className="mt-6 text-base leading-relaxed text-charcoal/85">
                In college, your Fastrack or Sonata wasn&apos;t merely an accessory—it kept
                time through late-night hostel debates, crowded lectures, and the thrill of
                figuring out who you wanted to become.
              </p>

              <p className="mt-4 text-base leading-relaxed text-charcoal/85">
                Today, your world looks different. You walk into client briefings, celebrate
                your first salary, and mark family milestones that deserve permanence. A
                refined Titan analogue watch doesn&apos;t erase where you began—it honours
                how far you&apos;ve come.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-charcoal/15 pt-6">
                <div>
                  <span className="block font-serif text-3xl text-navy">23–30</span>
                  <span className="text-xs tracking-wider text-charcoal/70 uppercase">
                    Emerging Career Professionals
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-3xl text-navy">5 Stages</span>
                  <span className="text-xs tracking-wider text-charcoal/70 uppercase">
                    Campus to Signature Upgrade
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/campaign"
                  className="inline-flex items-center gap-2 border border-navy bg-navy px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-ivory transition-colors hover:bg-navy-light"
                >
                  Read The Upgrade Edit Story
                  <ArrowRight className="h-3.5 w-3.5 text-gold" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION D — INTERACTIVE MILESTONE JOURNEY */}
      <section
        id="milestone-journey"
        className="bg-navy py-20 lg:py-28 border-t border-gold/20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                Interactive Timeline · 5 Life Chapters
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
                Five Milestones. One Timeless Companion.
              </h2>
            </div>
            <p className="max-w-md text-sm text-silver">
              Select each dial stage to trace how your wardrobe, confidence, and wrist
              identity evolve from campus to career authority.
            </p>
          </Reveal>

          <MilestoneTimeline />
        </div>
      </section>

      {/* SECTION E — FEATURED COLLECTIONS */}
      <section className="bg-ivory text-charcoal py-20 lg:py-28 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.26em] text-gold-dark uppercase">
                Curated Demonstration Showcase
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-navy">
                Featured Upgrade Collections
              </h2>
              <p className="mt-2 text-xs text-charcoal/70">
                Grounded in verified Titan collections (Edge, Raga, Maritime, Regalia,
                Karishma, Mechanical). SKU prices below are illustrative academic
                demonstration figures.
              </p>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:text-gold-dark shrink-0"
            >
              View Full Catalogue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {WATCH_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs tracking-[0.15em] uppercase border transition-all ${
                    active
                      ? "border-navy bg-navy text-gold"
                      : "border-charcoal/20 bg-white text-charcoal hover:border-navy"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="light" />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F — PERSONALISED WATCH FINDER */}
      <section className="relative bg-navy py-20 lg:py-24 border-t border-gold/25 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-navy-radial opacity-80" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-navy-light">
              <Compass className="h-6 w-6 text-gold" />
            </div>
            <p className="mt-5 text-xs tracking-[0.26em] text-gold uppercase">
              Interactive Prototype Recommendation Engine
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory">
              Your Next Titan Is Waiting.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-silver leading-relaxed">
              Answer six quick questions about your current watch, milestone, aesthetic,
              and budget. Our transparent local scoring engine curates three tailored
              timepieces with clear style and occasion rationale.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/find-your-watch"
                className="inline-flex items-center gap-2.5 bg-gold px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-navy transition-all hover:bg-gold-light"
              >
                <Sparkles className="h-4 w-4" />
                Find My Watch
              </Link>
              <Link
                href="/wishlist"
                className="inline-flex items-center gap-2 border border-gold/40 px-7 py-4 text-xs tracking-[0.18em] uppercase text-ivory hover:border-gold hover:text-gold transition-colors"
              >
                Compare Saved Watches
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION G — WATCHMAKING AND CRAFTSMANSHIP */}
      <section className="bg-navy-deep py-20 lg:py-28 border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                Verified Heritage · Engineered Since 1984
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-ivory leading-[1.12]">
                Crafted in Hosur. Measured on Global Stages.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-silver">
                Born as a joint venture between the Tata Group and TIDCO under visionary
                leader Xerxes Desai, Titan built its flagship micro-engineering campus in
                Hosur, Tamil Nadu—training local talent into precision horologists.
              </p>
              <p className="mt-4 text-base leading-relaxed text-silver">
                From the 2002 launch of the ultra-slim Titan Edge—whose designs have been
                recognised at the Grand Prix d&apos;Horlogerie de Genève (GPHG)—to exposed
                mechanical calibres and Raga&apos;s sculpted jewellery dials, every watch
                carries decades of Indian craft.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gold/20 pt-6">
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl text-gold">
                    1984
                  </span>
                  <span className="text-[11px] text-silver uppercase tracking-wider">
                    Tata–TIDCO Founding
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl text-gold">
                    2002
                  </span>
                  <span className="text-[11px] text-silver uppercase tracking-wider">
                    Titan Edge Debut
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl text-gold">
                    Hosur
                  </span>
                  <span className="text-[11px] text-silver uppercase tracking-wider">
                    In-House Movement Hub
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/craftsmanship"
                  className="inline-flex items-center gap-2 border border-gold/50 px-6 py-3.5 text-xs tracking-[0.18em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
                >
                  Explore Craftsmanship & Heritage
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative border border-gold/30 overflow-hidden shadow-2xl">
                <img
                  src="/images/craftsmanship-macro.jpg"
                  alt="Macro view of mechanical watch gears, sapphire crystal bezel, and watchmaker tweezers"
                  className="w-full aspect-video lg:aspect-[4/3] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-navy/85 backdrop-blur-md border border-gold/25 px-4 py-3 flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-gold shrink-0" />
                  <p className="text-xs text-ivory/90">
                    In-house toolrooms, sapphire crystal engineering, and precision movement
                    assembly.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION H — MILESTONE GIFTING */}
      <section className="bg-ivory text-charcoal py-20 lg:py-28 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.26em] text-gold-dark uppercase">
                Secondary Conversion Pillar · Gifting
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-navy">
                Some Moments Deserve More Than Words.
              </h2>
            </div>
            <Link
              href="/gifting"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:text-gold-dark"
            >
              Open Milestone Gifting Guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GIFTING_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/gifting?occasion=${cat.id}`}
                className="group relative overflow-hidden border border-charcoal/15 bg-white p-6 transition-all duration-300 hover:border-gold hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy text-gold">
                      <Gift className="h-4 w-4" />
                    </span>
                    <ArrowRight className="h-4 w-4 text-charcoal/40 transition-transform group-hover:translate-x-1 group-hover:text-gold-dark" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-navy">{cat.title}</h3>
                  <p className="mt-1 text-xs font-medium text-gold-dark uppercase tracking-wider">
                    {cat.subtitle}
                  </p>
                  <p className="mt-3 text-sm text-charcoal/75 leading-relaxed">
                    {cat.emotionalHook}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-charcoal/10 text-xs italic text-charcoal/65">
                  {cat.suggestedNote}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I — CAMPAIGN COMMUNITY */}
      <section className="bg-navy py-20 lg:py-28 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                Proposed UGC Framework · Illustrative Concept Cards
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
                #TheUpgradeEdit &nbsp;·&nbsp; #YourNextTitan
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-silver">
                Conceptual social posts illustrating how first-job and first-salary buyers
                could share their upgrade moments. These are academic campaign samples, not
                actual customer testimonials.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowStoryForm((s) => !s)}
                className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light transition-colors"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {showStoryForm ? "Close Story Preview" : "Share Your Milestone Story"}
              </button>
              <Link
                href="/campaign"
                className="inline-flex items-center gap-2 border border-gold/40 px-5 py-3 text-xs tracking-[0.18em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                View Storyboard & Reels
              </Link>
            </div>
          </Reveal>

          {showStoryForm && (
            <div className="mb-10 border border-gold/35 bg-navy-light/55 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs tracking-[0.2em] text-gold uppercase">
                  Conceptual Milestone Story Preview (Local Only — Not Published Externally)
                </p>
              </div>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!storyText.trim()) return;
                  setCustomStory({
                    handle: storyHandle.trim() || "@your_upgrade_story",
                    city: storyCity.trim() || "India",
                    milestone: storyMilestone,
                    caption: storyText.trim(),
                  });
                }}
                className="grid grid-cols-1 md:grid-cols-12 gap-3"
              >
                <input
                  type="text"
                  value={storyHandle}
                  onChange={(e) => setStoryHandle(e.target.value)}
                  placeholder="Your handle or name (e.g. @aarav_ahmedabad)"
                  className="md:col-span-3 border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory placeholder:text-silver/55 focus:border-gold focus:outline-none"
                />
                <input
                  type="text"
                  value={storyCity}
                  onChange={(e) => setStoryCity(e.target.value)}
                  placeholder="City"
                  className="md:col-span-2 border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory placeholder:text-silver/55 focus:border-gold focus:outline-none"
                />
                <select
                  value={storyMilestone}
                  onChange={(e) => setStoryMilestone(e.target.value)}
                  className="md:col-span-3 border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                >
                  <option value="First Interview">First Interview</option>
                  <option value="First Job">First Job</option>
                  <option value="First Salary Upgrade">First Salary Upgrade</option>
                  <option value="Promotion Milestone">Promotion Milestone</option>
                  <option value="Gifting Parents">Gifting Parents</option>
                </select>
                <input
                  type="text"
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  placeholder="Share your watch upgrade story..."
                  maxLength={140}
                  className="md:col-span-4 border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory placeholder:text-silver/55 focus:border-gold focus:outline-none"
                />
                <div className="md:col-span-12 flex justify-end">
                  <button
                    type="submit"
                    className="bg-gold px-5 py-2 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light"
                  >
                    Preview Story Card
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {customStory && (
              <div className="flex flex-col border-2 border-gold bg-navy-light/75 overflow-hidden">
                <div className="px-4 py-3 flex items-center justify-between border-b border-gold/25">
                  <div>
                    <p className="text-xs font-medium text-gold">{customStory.handle}</p>
                    <p className="text-[10px] text-silver/80">{customStory.city}</p>
                  </div>
                  <span className="text-[9px] tracking-[0.15em] uppercase bg-gold text-navy px-2 py-0.5 font-semibold">
                    Your Preview
                  </span>
                </div>
                <div className="aspect-square overflow-hidden bg-navy-deep">
                  <img
                    src="/images/hero-watch.jpg"
                    alt="Your conceptual milestone upgrade story"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-gold uppercase">
                      {customStory.milestone}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ivory">
                      {customStory.caption}
                    </p>
                  </div>
                  <p className="mt-3 pt-2 border-t border-gold/15 text-[10px] text-silver/80">
                    #TheUpgradeEdit #YourNextTitan · Local Preview
                  </p>
                </div>
              </div>
            )}
            {SAMPLE_UGC_POSTS.map((post) => (
              <div
                key={post.id}
                className="flex flex-col border border-gold/20 bg-navy-light/55 overflow-hidden"
              >
                <div className="px-4 py-3 flex items-center justify-between border-b border-gold/15">
                  <div>
                    <p className="text-xs font-medium text-ivory">{post.handle}</p>
                    <p className="text-[10px] text-silver/75">{post.city}</p>
                  </div>
                  <span className="text-[9px] tracking-[0.15em] uppercase border border-gold/30 px-2 py-0.5 text-gold">
                    Sample UGC
                  </span>
                </div>
                <div className="aspect-square overflow-hidden bg-navy-deep">
                  <img
                    src={post.image}
                    alt={`${post.milestone} conceptual social post`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-gold uppercase">
                      {post.milestone}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ivory/90">
                      {post.caption}
                    </p>
                  </div>
                  <p className="mt-3 pt-2 border-t border-gold/10 text-[10px] text-silver/75">
                    {post.formatLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION J — FINAL CONVERSION */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-navy-deep border-t border-gold/30">
        <img
          src="/images/gifting-box.jpg"
          alt="Luxury Titan presentation box in golden ambient lighting"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy/80 to-navy-deep/90" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.28em] text-gold uppercase">
              From Digital Discovery to Wrist Experience
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory">
              Your Next Chapter Starts Now.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-silver leading-relaxed">
              Browse curated analogue upgrades online or book a personal demonstration
              try-on at a Titan boutique in your city.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticHover>
                <Link
                  href="/collections"
                  className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-navy hover:bg-gold-light transition-colors"
                >
                  Explore Collections <ArrowRight className="h-4 w-4" />
                </Link>
              </MagneticHover>
              <MagneticHover>
                <Link
                  href="/store-visit"
                  className="inline-flex items-center gap-2 border border-gold text-ivory px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold hover:text-navy transition-colors"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Store Visit
                </Link>
              </MagneticHover>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

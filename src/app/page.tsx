"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
  PlusCircle,
} from "lucide-react";
import { WATCH_CATEGORIES, WATCH_PRODUCTS } from "@/data/watches";
import { GIFTING_CATEGORIES, SAMPLE_UGC_POSTS, SampleSocialPost } from "@/data/campaign";
import { ProductCard } from "@/components/ProductCard";
import { MilestoneTimeline } from "@/components/MilestoneTimeline";
import { Reveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showStoryComposer, setShowStoryComposer] = useState(false);
  const [storyAuthor, setStoryAuthor] = useState("");
  const [storyCity, setStoryCity] = useState("Ahmedabad");
  const [storyMilestone, setStoryMilestone] = useState("First Salary");
  const [storyText, setStoryText] = useState("");
  const [customStories, setCustomStories] = useState<SampleSocialPost[]>([]);

  const pageRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 700], [0, shouldReduce ? 0 : 90]);

  useEffect(() => {
    if (shouldReduce || !pageRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".gsap-story-frame", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gsap-story-frame",
          start: "top 82%",
          once: true,
        },
      });
    }, pageRef);
    return () => ctx.revert();
  }, [shouldReduce]);

  const displayedProducts = useMemo(() => {
    if (selectedCategory === "All") return WATCH_PRODUCTS.slice(0, 6);
    const filtered = WATCH_PRODUCTS.filter((w) => w.category === selectedCategory);
    return filtered.length > 0 ? filtered : WATCH_PRODUCTS.slice(0, 4);
  }, [selectedCategory]);

  const allUgcCards = useMemo(
    () => [...customStories, ...SAMPLE_UGC_POSTS],
    [customStories]
  );

  const handleAddConceptStory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyText.trim()) return;
    const handleBase = (storyAuthor.trim() || "your_story")
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "_");
    const newPost: SampleSocialPost = {
      id: `user-concept-${Date.now()}`,
      handle: `@${handleBase}`,
      city: storyCity,
      milestone: storyMilestone,
      pillar: "#MyFirstTitan",
      caption: storyText.trim(),
      hashtags: "#TheUpgradeEdit #MyFirstTitan",
      image: "/images/hero-watch.jpg",
      formatLabel: "Your Local Conceptual Preview",
    };
    setCustomStories((prev) => [newPost, ...prev]);
    setStoryText("");
    setStoryAuthor("");
    setShowStoryComposer(false);
  };

  return (
    <div ref={pageRef} className="overflow-x-hidden">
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
                THE UPGRADE EDIT · Conceptual MBA Campaign Showcase
              </span>
            </motion.div>

            <motion.h1
              initial={shouldReduce ? {} : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl font-normal tracking-[0.03em] leading-[1.06] text-ivory"
            >
              Every milestone
              <span className="block text-gold-gradient italic mt-1">
                deserves an upgrade.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduce ? {} : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24 }}
              className="mt-6 text-xl sm:text-2xl font-serif text-ivory/90 tracking-wide"
            >
              YOUR TIME. YOUR EVOLUTION.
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
              <Link
                href="/collections"
                className="group inline-flex items-center gap-3 bg-gold px-7 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-navy transition-all duration-300 hover:bg-gold-light hover:shadow-[0_0_30px_rgba(212,180,120,0.35)]"
              >
                Explore Your Next Titan
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/find-your-watch"
                className="inline-flex items-center gap-3 border border-gold/50 bg-navy/50 px-7 py-4 text-xs font-medium tracking-[0.2em] uppercase text-ivory backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
              >
                <Sparkles className="h-4 w-4 text-gold" />
                Find Your Perfect Watch
              </Link>
            </motion.div>
          </div>
        </div>

        <a
          href="#emotional-story"
          aria-label="Scroll to Emotional Brand Story"
          className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[10px] tracking-[0.26em] text-gold/80 uppercase hover:text-gold transition-colors"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      {/* SECTION C — EMOTIONAL BRAND STORY */}
      <section
        id="emotional-story"
        className="bg-ivory text-charcoal py-20 lg:py-28 border-t border-gold/30"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 gsap-story-frame">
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
            </div>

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
                Today, your world looks different. As smartwatch volumes soften and young
                professionals return to timeless craft, stepping into Titan&apos;s ₹5,000–₹25,000+
                analogue and automatic range honours how far you&apos;ve come.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-charcoal/15 pt-6">
                <div>
                  <span className="block font-serif text-3xl text-navy">23–30</span>
                  <span className="text-xs tracking-wider text-charcoal/70 uppercase">
                    First-Jobber Upgraders (Metros & Tier-2)
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-3xl text-navy">6 Stages</span>
                  <span className="text-xs tracking-wider text-charcoal/70 uppercase">
                    College Life to First Titan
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

      {/* SECTION D — INTERACTIVE 6-STAGE MILESTONE JOURNEY */}
      <section
        id="milestone-journey"
        className="bg-navy py-20 lg:py-28 border-t border-gold/20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                Interactive Timeline · 6 Life Chapters
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
                College Life to First Titan.
              </h2>
            </div>
            <p className="max-w-md text-sm text-silver">
              College Life → Graduation → First Interview → First Job → First Salary →
              First Titan. Click each dial stage to trace the upgrade journey.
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
                Featuring Titan Edge, Titan Automatic, Titan Neo, Titan Raga, and Titan
                Maritime. SKU prices below are illustrative academic demonstration figures.
              </p>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:text-gold-dark shrink-0"
            >
              View Full Catalogue <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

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
              Content Pillar 04 · Find Your Fit
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl text-ivory">
              Your Next Titan Is Waiting.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base text-silver leading-relaxed">
              Answer six quick questions about your milestone, current watch, style,
              budget, strap, and whether you&apos;re buying for yourself or gifting.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/find-your-watch"
                className="inline-flex items-center gap-2.5 bg-gold px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-navy transition-all hover:bg-gold-light"
              >
                <Sparkles className="h-4 w-4" />
                Find Your Perfect Watch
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

      {/* SECTION G — BEHIND THE DIAL / WATCHMAKING */}
      <section className="bg-navy-deep py-20 lg:py-28 border-t border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                Content Pillar 02 · Behind the Dial
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-ivory leading-[1.12]">
                Crafted in 11 Facilities. Measured on Global Stages.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-silver">
                Born in 1984 as a Tata Group and TIDCO venture, Titan pairs in-house
                watchmaking depth across 11 manufacturing and assembly facilities with
                ambitious complications—such as Titan Stellar Wandering Hours, which
                underwent nearly 18 months of engineering refinement.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-gold/20 pt-6">
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl text-gold">
                    11
                  </span>
                  <span className="text-[11px] text-silver uppercase tracking-wider">
                    Manufacturing Plants
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl text-gold">
                    18 Mos
                  </span>
                  <span className="text-[11px] text-silver uppercase tracking-wider">
                    Stellar Refinement
                  </span>
                </div>
                <div>
                  <span className="block font-serif text-2xl sm:text-3xl text-gold">
                    3,603
                  </span>
                  <span className="text-[11px] text-silver uppercase tracking-wider">
                    Stores (FY25–26)
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/craftsmanship"
                  className="inline-flex items-center gap-2 border border-gold/50 px-6 py-3.5 text-xs tracking-[0.18em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
                >
                  Step Behind the Dial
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
                    Analogue premiumisation in the ₹5,000–₹25,000+ segment backed by
                    in-house horological engineering.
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
                Secondary Audience · Milestone Gift-Givers
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-navy">
                Some Moments Deserve More Than Words.
              </h2>
            </div>
            <Link
              href="/gifting"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:text-gold-dark"
            >
              Open 7-Occasion Gifting Guide <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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

      {/* SECTION I — CAMPAIGN COMMUNITY (#TheUpgradeEdit & #MyFirstTitan) */}
      <section id="TheUpgradeEdit" className="bg-navy py-20 lg:py-28 border-t border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                Content Pillar 03 · Proposed UGC Concept
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
                #TheUpgradeEdit &nbsp;·&nbsp; #MyFirstTitan
              </h2>
              <p className="mt-3 max-w-2xl text-sm text-silver">
                Conceptual social posts illustrating the Saturday #MyFirstTitan wrist-shot
                prompt. These are academic demonstration cards—not real customer posts or
                engagement metrics.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowStoryComposer((s) => !s)}
                className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light transition-colors"
              >
                <PlusCircle className="h-3.5 w-3.5" />
                Share Your Milestone Story
              </button>
              <Link
                href="/social-hub"
                className="inline-flex items-center gap-2 border border-gold/40 px-5 py-3 text-xs tracking-[0.18em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                Open Social Campaign Hub
              </Link>
            </div>
          </Reveal>

          {/* Interactive Conceptual Story Composer */}
          {showStoryComposer && (
            <form
              onSubmit={handleAddConceptStory}
              className="mb-10 border border-gold/40 bg-navy-light/65 p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
                  Preview a Conceptual #MyFirstTitan Story (Local Demo Only)
                </p>
                <button
                  type="button"
                  onClick={() => setShowStoryComposer(false)}
                  className="text-xs text-silver hover:text-gold"
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={storyAuthor}
                  onChange={(e) => setStoryAuthor(e.target.value)}
                  placeholder="Your handle / name (e.g. Kabir)"
                  className="border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory placeholder:text-silver/60 focus:border-gold focus:outline-none"
                />
                <input
                  type="text"
                  value={storyCity}
                  onChange={(e) => setStoryCity(e.target.value)}
                  placeholder="City (e.g. Ahmedabad)"
                  className="border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory placeholder:text-silver/60 focus:border-gold focus:outline-none"
                />
                <select
                  value={storyMilestone}
                  onChange={(e) => setStoryMilestone(e.target.value)}
                  className="border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
                >
                  <option value="Graduation">Graduation</option>
                  <option value="First Job">First Job</option>
                  <option value="First Salary">First Salary</option>
                  <option value="Promotion">Promotion</option>
                  <option value="Personal Upgrade">Personal Upgrade</option>
                </select>
              </div>
              <textarea
                rows={2}
                required
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                placeholder="Write a short milestone wrist-shot caption to preview locally..."
                className="w-full border border-gold/30 bg-navy-deep px-3 py-2 text-xs text-ivory placeholder:text-silver/60 focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="bg-gold px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light"
              >
                Add Local Preview Card
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allUgcCards.slice(0, 4).map((post) => (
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
                      {post.milestone} · {post.pillar}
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
              try-on at a store in your city.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/collections"
                className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-navy hover:bg-gold-light transition-colors"
              >
                Explore Collections <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/store-visit"
                className="inline-flex items-center gap-2 border border-gold text-ivory px-8 py-4 text-xs font-medium tracking-[0.2em] uppercase hover:bg-gold hover:text-navy transition-colors"
              >
                <Calendar className="h-4 w-4" />
                Book a Store Visit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

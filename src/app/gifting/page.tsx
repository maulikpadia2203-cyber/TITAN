"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Calendar, Gift, Sparkles } from "lucide-react";
import { GIFTING_CATEGORIES } from "@/data/campaign";
import { WATCH_PRODUCTS } from "@/data/watches";
import { ProductCard } from "@/components/ProductCard";

function GiftingContent() {
  const params = useSearchParams();
  const initialOccasion = params.get("occasion") || GIFTING_CATEGORIES[0].id;
  const [activeId, setActiveId] = useState(initialOccasion);
  const [customMessage, setCustomMessage] = useState("");

  const activeCategory = useMemo(
    () =>
      GIFTING_CATEGORIES.find((c) => c.id === activeId) || GIFTING_CATEGORIES[0],
    [activeId]
  );

  const recommendedWatches = useMemo(
    () =>
      WATCH_PRODUCTS.filter((w) =>
        activeCategory.recommendedSlugs.includes(w.slug)
      ),
    [activeCategory]
  );

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-gold/20 pb-14">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.26em] text-gold uppercase">
              Milestone Gifting · Secondary Audience Pillar
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-6xl text-ivory leading-[1.08]">
              Some Moments Deserve More Than Words.
            </h1>
            <p className="mt-5 text-base text-silver leading-relaxed max-w-2xl">
              From a graduate&apos;s first-salary thank-you gift to weddings, promotions,
              and milestone birthdays—explore watches paired to the emotion of the
              occasion.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/find-your-watch"
                className="inline-flex items-center gap-2 bg-gold px-6 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:bg-gold-light"
              >
                <Sparkles className="h-4 w-4" /> Gift Quiz Finder
              </Link>
              <Link
                href="/store-visit"
                className="inline-flex items-center gap-2 border border-gold/45 px-6 py-3.5 text-xs tracking-[0.18em] uppercase text-ivory hover:border-gold hover:text-gold"
              >
                <Calendar className="h-4 w-4" /> In-Store Gift Consultation
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-gold/30 overflow-hidden shadow-2xl">
              <img
                src="/images/gifting-box.jpg"
                alt="Luxury watch presentation gift box on travertine marble"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Occasion Tabs */}
        <div className="mt-12">
          <p className="text-xs tracking-[0.24em] text-gold uppercase mb-4">
            Select a Gifting Occasion
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {GIFTING_CATEGORIES.map((cat) => {
              const active = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveId(cat.id)}
                  className={`p-4 text-left border transition-all ${
                    active
                      ? "border-gold bg-gold text-navy"
                      : "border-gold/25 bg-navy-light/45 text-ivory hover:border-gold"
                  }`}
                >
                  <Gift
                    className={`h-4 w-4 mb-2 ${active ? "text-navy" : "text-gold"}`}
                  />
                  <span className="block font-serif text-lg font-medium">
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Occasion Detail + Gift Note Preview */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 border border-gold/25 bg-ivory text-charcoal p-7 sm:p-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
              Curated Occasion · {activeCategory.title}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-navy">
              {activeCategory.subtitle}
            </h2>
            <p className="mt-4 text-base text-charcoal/85 leading-relaxed">
              {activeCategory.emotionalHook}
            </p>
          </div>

          <div className="lg:col-span-5 border border-charcoal/15 bg-white p-6">
            <p className="text-[10px] font-semibold tracking-[0.2em] text-gold-dark uppercase">
              Gift Keepsake Note Preview (Demo)
            </p>
            <p className="mt-3 font-serif text-xl italic text-navy min-h-[56px]">
              {customMessage.trim() || activeCategory.suggestedNote}
            </p>
            <input
              type="text"
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Write a personal note to preview..."
              maxLength={120}
              className="mt-4 w-full border border-charcoal/20 px-3 py-2 text-xs text-charcoal focus:border-navy focus:outline-none"
            />
          </div>
        </div>

        {/* Curated Watch Pairings */}
        <div className="mt-12">
          <h3 className="font-serif text-3xl text-ivory mb-6">
            Recommended for {activeCategory.title}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {recommendedWatches.map((w) => (
              <ProductCard key={w.id} product={w} variant="dark" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GiftingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-navy pt-32 text-center text-sm text-silver">
          Loading gifting guide...
        </div>
      }
    >
      <GiftingContent />
    </Suspense>
  );
}

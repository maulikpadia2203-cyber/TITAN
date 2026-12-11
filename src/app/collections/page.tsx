"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, GitCompare, X } from "lucide-react";
import {
  COLLECTION_OPTIONS,
  DIAL_OPTIONS,
  PRICE_RANGES,
  STRAP_OPTIONS,
  WATCH_CATEGORIES,
  WATCH_PRODUCTS,
} from "@/data/watches";
import { ProductCard } from "@/components/ProductCard";
import { useApp } from "@/context/AppContext";

function CollectionsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCat = searchParams.get("category") || "All";

  const [search, setSearch] = useState(initialQuery);
  const [collection, setCollection] = useState<string>("All");
  const [category, setCategory] = useState<string>(initialCat);
  const [priceLabel, setPriceLabel] = useState<string>("All Budgets");
  const [styleFilter, setStyleFilter] = useState<string>("All");
  const [strap, setStrap] = useState<string>("All");
  const [dial, setDial] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("featured");

  const { compareIds } = useApp();

  useEffect(() => {
    if (initialQuery) setSearch(initialQuery);
  }, [initialQuery]);

  const filtered = useMemo(() => {
    const priceObj =
      PRICE_RANGES.find((p) => p.label === priceLabel) || PRICE_RANGES[0];

    const list = WATCH_PRODUCTS.filter((w) => {
      if (collection !== "All" && w.collectionName !== collection) return false;
      if (category !== "All" && w.category !== category) return false;
      if (styleFilter !== "All" && w.style !== styleFilter) return false;
      if (strap !== "All" && w.strapType !== strap) return false;
      if (dial !== "All" && w.dialColour !== dial) return false;
      if (w.priceInr < priceObj.min || w.priceInr > priceObj.max) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        const hay =
          `${w.name} ${w.collectionName} ${w.subtitle} ${w.category} ${w.style} ${w.strapType} ${w.dialColour}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceInr - b.priceInr);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceInr - a.priceInr);
    }
    if (sortBy === "name") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [collection, category, priceLabel, styleFilter, strap, dial, search, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setCollection("All");
    setCategory("All");
    setPriceLabel("All Budgets");
    setStyleFilter("All");
    setStrap("All");
    setDial("All");
    setSortBy("featured");
  };

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-gold/20 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.26em] text-gold uppercase">
              Curated Catalogue · Conceptual Demonstration
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
              Watch Collections
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver leading-relaxed">
              Explore timepieces across Titan Edge, Titan Automatic, Titan Neo, Titan
              Raga, Titan Maritime, Regalia, and Karishma. Demonstration products and
              sample prices are clearly labelled.
            </p>
          </div>

          {compareIds.length > 0 && (
            <Link
              href="/wishlist"
              className="inline-flex items-center gap-2 bg-gold px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light shrink-0"
            >
              <GitCompare className="h-4 w-4" />
              Compare Selected ({compareIds.length}/3)
            </Link>
          )}
        </div>

        {/* Collection Quick Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {COLLECTION_OPTIONS.map((col) => {
            const active = collection === col;
            return (
              <button
                key={col}
                type="button"
                onClick={() => setCollection(col)}
                className={`px-3.5 py-1.5 text-xs tracking-[0.14em] uppercase border transition-all ${
                  active
                    ? "border-gold bg-gold text-navy font-semibold"
                    : "border-gold/25 bg-navy-light/40 text-ivory hover:border-gold"
                }`}
              >
                {col}
              </button>
            );
          })}
        </div>

        {/* Search & Filter Panel */}
        <div className="mt-5 border border-gold/25 bg-navy-light/45 p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by collection, style, dial, or strap..."
                aria-label="Search watches"
                className="w-full border border-gold/30 bg-navy-deep pl-10 pr-4 py-2.5 text-sm text-ivory placeholder:text-silver/60 focus:border-gold focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort watches"
                className="w-full border border-gold/30 bg-navy-deep px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3">
              <span className="text-xs text-silver tabular-nums">
                Showing {filtered.length} of {WATCH_PRODUCTS.length}
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs text-gold hover:underline"
              >
                <X className="h-3.5 w-3.5" /> Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-4 border-t border-gold/15">
            <div>
              <label className="block text-[10px] tracking-[0.18em] text-gold uppercase mb-1.5">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gold/25 bg-navy-deep px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
              >
                {WATCH_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.18em] text-gold uppercase mb-1.5">
                Price Range (Illustrative)
              </label>
              <select
                value={priceLabel}
                onChange={(e) => setPriceLabel(e.target.value)}
                className="w-full border border-gold/25 bg-navy-deep px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
              >
                {PRICE_RANGES.map((p) => (
                  <option key={p.label} value={p.label}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.18em] text-gold uppercase mb-1.5">
                Style
              </label>
              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="w-full border border-gold/25 bg-navy-deep px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
              >
                {["All", "Classic", "Minimalist", "Corporate", "Luxury", "Contemporary"].map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.18em] text-gold uppercase mb-1.5">
                Strap Type
              </label>
              <select
                value={strap}
                onChange={(e) => setStrap(e.target.value)}
                className="w-full border border-gold/25 bg-navy-deep px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
              >
                {STRAP_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.18em] text-gold uppercase mb-1.5">
                Dial Colour
              </label>
              <select
                value={dial}
                onChange={(e) => setDial(e.target.value)}
                className="w-full border border-gold/25 bg-navy-deep px-3 py-2 text-xs text-ivory focus:border-gold focus:outline-none"
              >
                {DIAL_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 border border-gold/25 bg-navy-light/30 p-12 text-center">
            <SlidersHorizontal className="mx-auto h-8 w-8 text-gold/70" />
            <h2 className="mt-4 font-serif text-2xl text-ivory">
              No Timepieces Match Current Filters
            </h2>
            <p className="mt-2 text-sm text-silver">
              Try widening your collection, strap, dial, or price bracket selections.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 bg-gold px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} variant="dark" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-navy pt-32 text-center text-sm text-silver">
          Loading collections...
        </div>
      }
    >
      <CollectionsContent />
    </Suspense>
  );
}

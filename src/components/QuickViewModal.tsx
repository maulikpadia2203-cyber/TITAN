"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, GitCompare, Calendar, ArrowUpRight, ExternalLink } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
  } = useApp();

  if (!quickViewProduct) return null;

  const isWishlisted = wishlistIds.includes(quickViewProduct.id);
  const isCompared = compareIds.includes(quickViewProduct.id);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/85 backdrop-blur-md p-4"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view ${quickViewProduct.name}`}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-4xl overflow-hidden border border-gold/35 bg-navy shadow-2xl grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close quick view"
            className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-navy/80 text-ivory hover:border-gold hover:text-gold"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Image Side */}
          <div className="relative aspect-square bg-navy-deep">
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-4 left-4 bg-navy/85 border border-gold/35 px-3 py-1 text-[10px] tracking-[0.2em] text-gold uppercase">
              {quickViewProduct.collectionName}
            </span>
          </div>

          {/* Info Side */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-gold uppercase">
                {quickViewProduct.category} · {quickViewProduct.style}
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ivory">
                {quickViewProduct.name}
              </h2>
              <p className="mt-1 text-xs text-silver">{quickViewProduct.subtitle}</p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-gold tabular-nums">
                  ₹{quickViewProduct.priceInr.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] tracking-[0.16em] text-silver/80 uppercase border border-gold/25 px-2 py-0.5">
                  {quickViewProduct.priceLabel}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-ivory/90">
                {quickViewProduct.description}
              </p>

              <div className="mt-4 border-l-2 border-gold/50 pl-3 text-xs italic text-gold-light">
                {quickViewProduct.upgradeNarrative}
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-xs border-t border-gold/15 pt-4">
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-silver/70">
                    Strap
                  </span>
                  <span className="text-ivory">{quickViewProduct.strapType}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-silver/70">
                    Dial
                  </span>
                  <span className="text-ivory">{quickViewProduct.dialColour}</span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-silver/70">
                    Movement
                  </span>
                  <span className="text-ivory line-clamp-1">
                    {quickViewProduct.specifications.movement}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-silver/70">
                    Crystal
                  </span>
                  <span className="text-ivory line-clamp-1">
                    {quickViewProduct.specifications.crystal}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleWishlist(quickViewProduct.id)}
                  className={`inline-flex items-center justify-center gap-2 border px-3 py-2.5 text-xs tracking-[0.14em] uppercase transition-colors ${
                    isWishlisted
                      ? "border-gold bg-gold/20 text-gold"
                      : "border-gold/30 text-ivory hover:border-gold"
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isWishlisted ? "fill-current" : ""}`} />
                  {isWishlisted ? "Saved" : "Wishlist"}
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(quickViewProduct.id)}
                  className={`inline-flex items-center justify-center gap-2 border px-3 py-2.5 text-xs tracking-[0.14em] uppercase transition-colors ${
                    isCompared
                      ? "border-gold bg-gold/20 text-gold"
                      : "border-gold/30 text-ivory hover:border-gold"
                  }`}
                >
                  <GitCompare className="h-3.5 w-3.5" />
                  {isCompared ? "Comparing" : "Compare"}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <Link
                  href={`/products/${quickViewProduct.slug}`}
                  onClick={closeQuickView}
                  className="inline-flex items-center justify-center gap-2 bg-gold px-4 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light"
                >
                  Full Details <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/store-visit?watch=${quickViewProduct.id}`}
                  onClick={closeQuickView}
                  className="inline-flex items-center justify-center gap-2 border border-gold text-gold px-4 py-3 text-xs font-medium tracking-[0.16em] uppercase hover:bg-gold hover:text-navy transition-colors"
                >
                  <Calendar className="h-3.5 w-3.5" /> Book Visit
                </Link>
              </div>

              <a
                href={quickViewProduct.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] text-silver/80 hover:text-gold pt-1"
              >
                Explore official {quickViewProduct.collectionName} collection on titan.co.in
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

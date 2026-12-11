"use client";

import React from "react";
import Link from "next/link";
import { Calendar, GitCompare, Heart, Trash2, ArrowRight, X } from "lucide-react";
import { WATCH_PRODUCTS } from "@/data/watches";
import { useApp } from "@/context/AppContext";

export default function WishlistPage() {
  const {
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
    clearWishlist,
    clearCompare,
  } = useApp();

  const savedWatches = WATCH_PRODUCTS.filter((w) => wishlistIds.includes(w.id));
  const comparedWatches = WATCH_PRODUCTS.filter((w) => compareIds.includes(w.id));

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="border-b border-gold/20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.26em] text-gold uppercase">
              Persisted Locally in Your Browser
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
              Wishlist & Watch Comparison
            </h1>
          </div>
          <Link
            href="/collections"
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-gold hover:underline"
          >
            Browse More Watches <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Section 1: Compare up to 3 Watches */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif text-3xl text-ivory flex items-center gap-2.5">
                <GitCompare className="h-6 w-6 text-gold" />
                Side-by-Side Comparison ({comparedWatches.length}/3)
              </h2>
              <p className="mt-1 text-xs text-silver">
                Compare illustrative prices, specifications, styles, and milestone
                suitability across up to three watches.
              </p>
            </div>
            {comparedWatches.length > 0 && (
              <button
                type="button"
                onClick={clearCompare}
                className="inline-flex items-center gap-1.5 border border-gold/30 px-3.5 py-2 text-xs uppercase tracking-wider text-silver hover:border-gold hover:text-gold"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear Comparison
              </button>
            )}
          </div>

          {comparedWatches.length === 0 ? (
            <div className="border border-gold/20 bg-navy-light/30 p-10 text-center">
              <p className="text-sm text-silver">
                No watches queued for comparison yet. Use the{" "}
                <strong className="text-gold">Compare</strong> icon on any watch card to
                add up to three pieces.
              </p>
              <Link
                href="/collections"
                className="mt-5 inline-flex items-center gap-2 bg-gold px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-navy"
              >
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto border border-gold/25 bg-navy-deep">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-gold/20">
                    <th className="p-4 text-xs tracking-[0.2em] text-gold uppercase w-44 align-top">
                      Attribute
                    </th>
                    {comparedWatches.map((w) => (
                      <th key={w.id} className="p-4 align-top border-l border-gold/15">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${w.slug}`}
                            className="font-serif text-xl text-ivory hover:text-gold"
                          >
                            {w.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleCompare(w.id)}
                            aria-label={`Remove ${w.name} from comparison`}
                            className="text-silver hover:text-gold"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                        <img
                          src={w.image}
                          alt={w.name}
                          className="mt-3 h-36 w-full object-cover border border-gold/20"
                        />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gold/15 text-xs">
                  <tr>
                    <td className="p-4 text-silver uppercase tracking-wider">
                      Illustrative Price
                    </td>
                    {comparedWatches.map((w) => (
                      <td
                        key={w.id}
                        className="p-4 border-l border-gold/15 text-base font-semibold text-gold tabular-nums"
                      >
                        ₹{w.priceInr.toLocaleString("en-IN")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-silver uppercase tracking-wider">
                      Collection & Style
                    </td>
                    {comparedWatches.map((w) => (
                      <td key={w.id} className="p-4 border-l border-gold/15 text-ivory">
                        {w.collectionName} · {w.style}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-silver uppercase tracking-wider">
                      Strap & Dial
                    </td>
                    {comparedWatches.map((w) => (
                      <td key={w.id} className="p-4 border-l border-gold/15 text-ivory">
                        {w.strapType} · {w.dialColour}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-silver uppercase tracking-wider">Movement</td>
                    {comparedWatches.map((w) => (
                      <td key={w.id} className="p-4 border-l border-gold/15 text-ivory">
                        {w.specifications.movement}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-silver uppercase tracking-wider">Crystal</td>
                    {comparedWatches.map((w) => (
                      <td key={w.id} className="p-4 border-l border-gold/15 text-ivory">
                        {w.specifications.crystal}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-silver uppercase tracking-wider">
                      Milestone Suitability
                    </td>
                    {comparedWatches.map((w) => (
                      <td key={w.id} className="p-4 border-l border-gold/15 text-silver">
                        {w.suitableOccasions.join(", ")}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 text-silver uppercase tracking-wider">Action</td>
                    {comparedWatches.map((w) => (
                      <td key={w.id} className="p-4 border-l border-gold/15">
                        <Link
                          href={`/store-visit?watch=${w.id}`}
                          className="inline-flex items-center gap-1.5 bg-gold px-3.5 py-2 text-[10px] font-semibold tracking-[0.15em] uppercase text-navy hover:bg-gold-light"
                        >
                          <Calendar className="h-3 w-3" /> Book Visit
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Section 2: Saved Wishlist */}
        <section>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-serif text-3xl text-ivory flex items-center gap-2.5">
                <Heart className="h-6 w-6 text-gold" />
                Saved Wishlist ({savedWatches.length})
              </h2>
            </div>
            {savedWatches.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="inline-flex items-center gap-1.5 border border-gold/30 px-3.5 py-2 text-xs uppercase tracking-wider text-silver hover:border-gold hover:text-gold"
              >
                <Trash2 className="h-3.5 w-3.5" /> Clear Wishlist
              </button>
            )}
          </div>

          {savedWatches.length === 0 ? (
            <div className="border border-gold/20 bg-navy-light/30 p-10 text-center">
              <p className="text-sm text-silver">
                Your wishlist is empty. Save your favourite milestone upgrades while
                browsing collections or after completing the Watch Finder quiz.
              </p>
              <Link
                href="/find-your-watch"
                className="mt-5 inline-flex items-center gap-2 border border-gold px-5 py-2.5 text-xs tracking-[0.16em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                Take Watch Finder Quiz
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedWatches.map((watch) => {
                const inCompare = compareIds.includes(watch.id);
                return (
                  <div
                    key={watch.id}
                    className="border border-gold/25 bg-navy-light/45 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        href={`/products/${watch.slug}`}
                        className="block aspect-square overflow-hidden border border-gold/15 bg-navy-deep"
                      >
                        <img
                          src={watch.image}
                          alt={watch.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <p className="mt-4 text-[10px] tracking-[0.2em] text-gold uppercase">
                        {watch.collectionName}
                      </p>
                      <Link href={`/products/${watch.slug}`}>
                        <h3 className="mt-1 font-serif text-2xl text-ivory hover:text-gold">
                          {watch.name}
                        </h3>
                      </Link>
                      <p className="mt-1 text-base font-semibold text-gold tabular-nums">
                        ₹{watch.priceInr.toLocaleString("en-IN")}{" "}
                        <span className="text-[10px] font-normal text-silver">
                          ({watch.priceLabel})
                        </span>
                      </p>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => toggleCompare(watch.id)}
                        className={`border px-3 py-2 text-xs uppercase tracking-wider ${
                          inCompare
                            ? "border-gold bg-gold/20 text-gold"
                            : "border-gold/30 text-ivory hover:border-gold"
                        }`}
                      >
                        {inCompare ? "In Compare" : "Compare"}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(watch.id)}
                        className="border border-gold/25 px-3 py-2 text-xs uppercase tracking-wider text-silver hover:border-red-300 hover:text-red-300"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

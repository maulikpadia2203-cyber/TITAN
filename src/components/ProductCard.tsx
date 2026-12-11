"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { Eye, GitCompare, Heart, ArrowUpRight } from "lucide-react";
import { WatchProduct } from "@/types";
import { useApp } from "@/context/AppContext";

export function ProductCard({
  product,
  variant = "dark",
}: {
  product: WatchProduct;
  variant?: "dark" | "light";
}) {
  const { wishlistIds, compareIds, toggleWishlist, toggleCompare, openQuickView } = useApp();
  const shouldReduce = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const isLight = variant === "light";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 5, ry: x * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: shouldReduce
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 0.25s ease-out, border-color 0.3s ease, box-shadow 0.3s ease",
      }}
      className={`group relative flex flex-col overflow-hidden border will-change-transform ${
        isLight
          ? "border-charcoal/15 bg-white hover:border-gold hover:shadow-xl"
          : "border-gold/20 bg-navy-light/60 hover:border-gold/70 hover:bg-navy-light"
      }`}
    >
      {/* Top Action Badges */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
        <span
          className={`px-2.5 py-1 text-[10px] font-medium tracking-[0.18em] uppercase backdrop-blur-md ${
            isLight
              ? "bg-navy/90 text-gold"
              : "bg-navy/80 text-gold border border-gold/30"
          }`}
        >
          {product.category}
        </span>
      </div>

      <div className="absolute top-3 right-3 z-10 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
            isWishlisted
              ? "border-gold bg-gold text-navy"
              : "border-gold/30 bg-navy/75 text-ivory hover:border-gold hover:text-gold"
          }`}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
        </button>

        <button
          type="button"
          onClick={() => toggleCompare(product.id)}
          aria-label={isCompared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
          title="Compare up to 3 watches"
          className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
            isCompared
              ? "border-gold bg-gold text-navy"
              : "border-gold/30 bg-navy/75 text-ivory hover:border-gold hover:text-gold"
          }`}
        >
          <GitCompare className="h-4 w-4" />
        </button>
      </div>

      {/* Product Image */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-navy-deep"
      >
        <img
          src={product.image}
          alt={`${product.name} — ${product.subtitle}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] tracking-[0.18em] uppercase">
          <span className={isLight ? "text-gold-dark font-semibold" : "text-gold"}>
            {product.collectionName}
          </span>
          <span className={isLight ? "text-charcoal/60" : "text-silver/80"}>
            {product.strapType}
          </span>
        </div>

        <Link href={`/products/${product.slug}`} className="mt-2 block">
          <h3
            className={`font-serif text-xl font-medium tracking-wide transition-colors group-hover:text-gold ${
              isLight ? "text-charcoal" : "text-ivory"
            }`}
          >
            {product.name}
          </h3>
        </Link>

        <p
          className={`mt-1 text-xs line-clamp-2 ${
            isLight ? "text-charcoal/70" : "text-silver"
          }`}
        >
          {product.subtitle}
        </p>

        <div className="mt-4 pt-4 border-t border-gold/15 flex items-baseline justify-between gap-2">
          <div>
            <p
              className={`text-lg font-semibold tabular-nums ${
                isLight ? "text-navy" : "text-ivory"
              }`}
            >
              ₹{product.priceInr.toLocaleString("en-IN")}
            </p>
            <p className={`text-[10px] tracking-wider uppercase ${isLight ? "text-charcoal/55" : "text-silver/70"}`}>
              {product.priceLabel}
            </p>
          </div>
          <span
            className={`text-[11px] px-2 py-0.5 border ${
              isLight
                ? "border-charcoal/15 text-charcoal/75"
                : "border-gold/25 text-gold-light"
            }`}
          >
            {product.style}
          </span>
        </div>

        {/* Bottom CTAs */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs tracking-[0.14em] uppercase border transition-colors ${
              isLight
                ? "border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory"
                : "border-gold/35 text-ivory hover:border-gold hover:text-gold"
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            Quick View
          </button>

          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 bg-gold px-3 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-navy transition-colors hover:bg-gold-light"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  ExternalLink,
  GitCompare,
  Heart,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { WATCH_PRODUCTS } from "@/data/watches";
import { useApp } from "@/context/AppContext";
import { ProductCard } from "@/components/ProductCard";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = WATCH_PRODUCTS.find((w) => w.slug === params?.slug);

  const {
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
    logEvent,
    isHydrated,
  } = useApp();

  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    if (product && isHydrated) {
      logEvent("product_view", `Viewed ${product.name}`, product.collectionName);
    }
  }, [product, isHydrated, logEvent]);

  if (!product) {
    return (
      <div className="min-h-screen bg-navy pt-32 pb-20 px-4 text-center">
        <h1 className="font-serif text-4xl text-ivory">Timepiece Not Found</h1>
        <p className="mt-3 text-sm text-silver">
          The requested demonstration product could not be located.
        </p>
        <Link
          href="/collections"
          className="mt-6 inline-flex items-center gap-2 bg-gold px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy"
        >
          Return to Collections
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const related = WATCH_PRODUCTS.filter((w) => w.id !== product.id).slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/collections"
          className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-gold hover:text-gold-light"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Collections
        </Link>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery & Zoom */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onMouseMove={handleMouseMove}
              onClick={() => setZoomed((z) => !z)}
              className="relative aspect-square overflow-hidden border border-gold/30 bg-navy-deep cursor-zoom-in"
            >
              <img
                src={product.gallery[activeImage] || product.image}
                alt={product.name}
                className="h-full w-full object-cover transition-transform duration-300"
                style={
                  zoomed
                    ? {
                        transform: "scale(1.85)",
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                      }
                    : undefined
                }
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomed((z) => !z);
                }}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 border border-gold/40 bg-navy/85 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase text-gold"
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" /> Reset Zoom
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" /> Click to Zoom
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => {
                    setActiveImage(i);
                    setZoomed(false);
                  }}
                  className={`aspect-square overflow-hidden border transition-all ${
                    i === activeImage
                      ? "border-gold ring-1 ring-gold"
                      : "border-gold/20 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              {product.collectionName} · {product.category}
            </p>
            <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-silver">{product.subtitle}</p>

            <div className="mt-6 flex flex-wrap items-baseline gap-3 pb-6 border-b border-gold/20">
              <span className="text-3xl font-semibold text-gold tabular-nums">
                ₹{product.priceInr.toLocaleString("en-IN")}
              </span>
              <span className="border border-gold/30 bg-navy-light px-3 py-1 text-[10px] tracking-[0.18em] text-gold-light uppercase">
                {product.priceLabel}
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-ivory/90">
              {product.description}
            </p>

            <div className="mt-5 border-l-2 border-gold pl-4 py-1">
              <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
                Upgrade Narrative
              </p>
              <p className="mt-1 text-sm italic text-ivory/95">
                {product.upgradeNarrative}
              </p>
            </div>

            {/* Watch Style & Suitable Occasions */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="border border-gold/40 bg-gold/10 px-3 py-1 text-xs text-gold">
                Style: {product.style}
              </span>
              {product.suitableOccasions.map((occ) => (
                <span
                  key={occ}
                  className="border border-gold/20 bg-navy-light/60 px-3 py-1 text-xs text-ivory/85"
                >
                  {occ}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  href={`/store-visit?watch=${product.id}`}
                  className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:bg-gold-light transition-colors"
                >
                  <Calendar className="h-4 w-4" />
                  Book a Store Visit
                </Link>

                <a
                  href={product.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-gold text-gold px-6 py-4 text-xs font-medium tracking-[0.18em] uppercase hover:bg-gold hover:text-navy transition-colors"
                >
                  Official Collection <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  className={`inline-flex items-center justify-center gap-2 border px-4 py-3 text-xs tracking-[0.16em] uppercase transition-colors ${
                    isWishlisted
                      ? "border-gold bg-gold/20 text-gold"
                      : "border-gold/30 text-ivory hover:border-gold"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isWishlisted ? "fill-current" : ""}`} />
                  {isWishlisted ? "Saved in Wishlist" : "Add to Wishlist"}
                </button>

                <button
                  type="button"
                  onClick={() => toggleCompare(product.id)}
                  className={`inline-flex items-center justify-center gap-2 border px-4 py-3 text-xs tracking-[0.16em] uppercase transition-colors ${
                    isCompared
                      ? "border-gold bg-gold/20 text-gold"
                      : "border-gold/30 text-ivory hover:border-gold"
                  }`}
                >
                  <GitCompare className="h-4 w-4" />
                  {isCompared ? "Added to Compare" : "Compare Watch"}
                </button>
              </div>
            </div>

            {/* Verified Notes + Specifications */}
            <div className="mt-8 border border-gold/25 bg-navy-light/40 p-6 space-y-4">
              <div className="flex items-start gap-2.5 border-b border-gold/15 pb-4">
                <ShieldCheck className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                <p className="text-xs text-silver leading-relaxed">
                  <strong className="text-ivory">Source Integrity:</strong>{" "}
                  {product.verifiedCollectionNotes} Conceptual demonstration SKU details
                  below are provided for academic e-commerce prototyping; no payment is
                  processed.
                </p>
              </div>

              <h2 className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                Illustrative Specifications
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <dt className="text-silver/70 uppercase tracking-wider text-[10px]">
                    Movement
                  </dt>
                  <dd className="mt-1 text-ivory">{product.specifications.movement}</dd>
                </div>
                <div>
                  <dt className="text-silver/70 uppercase tracking-wider text-[10px]">
                    Case Profile
                  </dt>
                  <dd className="mt-1 text-ivory">
                    {product.specifications.caseDimension}
                  </dd>
                </div>
                <div>
                  <dt className="text-silver/70 uppercase tracking-wider text-[10px]">
                    Crystal
                  </dt>
                  <dd className="mt-1 text-ivory">{product.specifications.crystal}</dd>
                </div>
                <div>
                  <dt className="text-silver/70 uppercase tracking-wider text-[10px]">
                    Strap Material
                  </dt>
                  <dd className="mt-1 text-ivory">
                    {product.specifications.strapMaterial}
                  </dd>
                </div>
                <div>
                  <dt className="text-silver/70 uppercase tracking-wider text-[10px]">
                    Water Resistance
                  </dt>
                  <dd className="mt-1 text-ivory">
                    {product.specifications.waterResistance}
                  </dd>
                </div>
                <div>
                  <dt className="text-silver/70 uppercase tracking-wider text-[10px]">
                    Collection Origin
                  </dt>
                  <dd className="mt-1 text-ivory">
                    {product.specifications.collectionOrigin}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20 pt-14 border-t border-gold/20">
          <h2 className="font-serif text-3xl text-ivory mb-8">
            Complementary Upgrades
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} variant="dark" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

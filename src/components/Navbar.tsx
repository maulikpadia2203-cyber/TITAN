"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  Search,
  X,
  GitCompare,
  ArrowRight,
  Compass,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { WATCH_PRODUCTS } from "@/data/watches";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/campaign", label: "The Upgrade Edit" },
  { href: "/collections", label: "Collections" },
  { href: "/find-your-watch", label: "Find Your Watch" },
  { href: "/gifting", label: "Gifting" },
  { href: "/store-visit", label: "Store Visit" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { wishlistIds, compareIds, isSearchOpen, openSearch, closeSearch, isHydrated } =
    useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    closeSearch();
  }, [pathname, closeSearch]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WATCH_PRODUCTS.slice(0, 4);
    return WATCH_PRODUCTS.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.collectionName.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.dialColour.toLowerCase().includes(q) ||
        w.strapType.toLowerCase().includes(q)
    );
  }, [query]);

  const isTransparentHero = pathname === "/" && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isTransparentHero
            ? "bg-gradient-to-b from-navy/80 via-navy/35 to-transparent border-b border-transparent"
            : "bg-navy/95 backdrop-blur-md border-b border-gold/20 shadow-xl"
        }`}
      >
        {/* Subtle Top Academic Prototype Strip */}
        <div className="hidden sm:flex items-center justify-between border-b border-gold/15 bg-navy-deep/70 px-6 py-1 text-[10px] tracking-[0.22em] text-silver uppercase">
          <span>
            Independent MBA Academic Prototype · Not an Official Titan Website
          </span>
          <div className="flex items-center gap-4">
            <Link href="/craftsmanship" className="hover:text-gold transition-colors">
              Behind the Dial
            </Link>
            <Link href="/social-hub" className="hover:text-gold transition-colors">
              Social Hub
            </Link>
            <Link href="/about" className="hover:text-gold transition-colors">
              Academic Project
            </Link>
            <Link href="/analytics" className="text-gold hover:text-gold-light transition-colors">
              Campaign Analytics
            </Link>
          </div>
        </div>

        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-20"
        >
          {/* Brand Identification */}
          <Link href="/" className="group flex items-center gap-3 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 bg-navy-light/80 transition-transform duration-500 group-hover:scale-105">
              <Compass className="h-4 w-4 text-gold" />
            </div>
            <div className="leading-none">
              <span className="block font-serif text-xl sm:text-2xl tracking-[0.26em] text-ivory font-semibold">
                TITAN
              </span>
              <span className="block text-[9px] tracking-[0.28em] text-gold uppercase mt-0.5">
                The Upgrade Edit
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-xs tracking-[0.18em] uppercase transition-colors py-1 ${
                    active ? "text-gold" : "text-ivory/85 hover:text-gold"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 inset-x-0 h-px bg-gold" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search watches and collections"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-ivory/90 transition-colors hover:border-gold hover:text-gold"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/wishlist"
              aria-label="Wishlist and Comparison"
              className="relative flex items-center gap-1.5 rounded-full border border-gold/25 px-3 py-1.5 text-xs tracking-[0.14em] uppercase text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <Heart className="h-3.5 w-3.5 text-gold" />
              <span className="hidden sm:inline">Wishlist</span>
              {isHydrated && wishlistIds.length > 0 && (
                <span className="ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-navy tabular-nums">
                  {wishlistIds.length}
                </span>
              )}
              {isHydrated && compareIds.length > 0 && (
                <span
                  title="Watches queued for comparison"
                  className="hidden md:inline-flex items-center gap-0.5 ml-1 border-l border-gold/30 pl-1.5 text-[10px] text-gold-light tabular-nums"
                >
                  <GitCompare className="h-3 w-3" />
                  {compareIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-ivory hover:border-gold hover:text-gold"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-gold/20 bg-navy/98 backdrop-blur-xl"
            >
              <div className="flex flex-col px-6 py-6 space-y-4">
                {[
                  ...NAV_LINKS,
                  { href: "/craftsmanship", label: "Behind the Dial" },
                  { href: "/social-hub", label: "Social Campaign Hub" },
                  { href: "/wishlist", label: "Wishlist & Compare" },
                  { href: "/analytics", label: "Campaign Analytics" },
                  { href: "/about", label: "About Academic Project" },
                ].map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between border-b border-gold/10 pb-3 text-sm tracking-[0.18em] uppercase ${
                        active ? "text-gold" : "text-ivory/90"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-gold/70" />
                    </Link>
                  );
                })}
                <p className="pt-2 text-[10px] tracking-[0.18em] text-silver/70 uppercase">
                  Independent MBA Campaign Prototype · Not Official Titan
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Instant Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-start justify-center bg-navy-deep/85 backdrop-blur-md pt-20 px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Search Titan timepieces"
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="w-full max-w-2xl border border-gold/35 bg-navy p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-gold/25 pb-3">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="h-4 w-4 text-gold shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search collections, straps, dials (e.g. Edge, Raga, Navy, Mesh)..."
                    autoFocus
                    className="w-full bg-transparent text-sm text-ivory placeholder:text-silver/60 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="ml-3 text-silver hover:text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 divide-y divide-gold/10 max-h-80 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="py-8 text-center text-sm text-silver">
                    No matching demonstration watches found for &ldquo;{query}&rdquo;.
                  </p>
                ) : (
                  searchResults.map((watch) => (
                    <button
                      key={watch.id}
                      type="button"
                      onClick={() => {
                        closeSearch();
                        router.push(`/products/${watch.slug}`);
                      }}
                      className="flex w-full items-center gap-4 py-3 text-left transition-colors hover:bg-navy-light/60 px-2"
                    >
                      <img
                        src={watch.image}
                        alt={watch.name}
                        className="h-14 w-14 object-cover border border-gold/20 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
                          {watch.collectionName} · {watch.category}
                        </p>
                        <p className="font-serif text-lg text-ivory truncate">{watch.name}</p>
                        <p className="text-xs text-silver truncate">{watch.subtitle}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-semibold text-gold tabular-nums">
                          ₹{watch.priceInr.toLocaleString("en-IN")}
                        </p>
                        <p className="text-[10px] text-silver/70">Illustrative</p>
                      </div>
                    </button>
                  ))
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-gold/15 flex items-center justify-between text-xs text-silver">
                <span>Press any watch to view full specifications</span>
                <Link
                  href={`/collections${query ? `?q=${encodeURIComponent(query)}` : ""}`}
                  onClick={closeSearch}
                  className="text-gold hover:underline inline-flex items-center gap-1"
                >
                  Browse all collections <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

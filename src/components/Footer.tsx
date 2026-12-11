import React from "react";
import Link from "next/link";
import { Compass, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-navy-deep text-ivory">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/45">
                <Compass className="h-4 w-4 text-gold" />
              </div>
              <div>
                <span className="block font-serif text-xl tracking-[0.26em] text-ivory font-semibold">
                  TITAN
                </span>
                <span className="block text-[9px] tracking-[0.28em] text-gold uppercase">
                  The Upgrade Edit
                </span>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-silver">
              Every milestone deserves an upgrade. Your Journey. Your Upgrade. Your Titan.
            </p>
            <p className="mt-4 border-l-2 border-gold/40 pl-3 text-[11px] leading-relaxed text-silver/85">
              Independent MBA Academic Prototype (DSMM · MB03092171). Not affiliated with,
              endorsed by, or operated by Titan Company Limited.
            </p>
          </div>

          {/* Campaign & Discovery */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Campaign & Discovery
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-silver">
              <li>
                <Link href="/campaign" className="hover:text-gold transition-colors">
                  The Upgrade Edit Campaign
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-gold transition-colors">
                  Watch Collections
                </Link>
              </li>
              <li>
                <Link href="/find-your-watch" className="hover:text-gold transition-colors">
                  Find Your Next Titan Quiz
                </Link>
              </li>
              <li>
                <Link href="/gifting" className="hover:text-gold transition-colors">
                  Milestone Gifting
                </Link>
              </li>
              <li>
                <Link href="/craftsmanship" className="hover:text-gold transition-colors">
                  Behind the Dial & Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/social-hub" className="hover:text-gold transition-colors">
                  Social Media Campaign Hub
                </Link>
              </li>
            </ul>
          </div>

          {/* Omnichannel & Tools */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              Experience & Tools
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-silver">
              <li>
                <Link href="/store-visit" className="hover:text-gold transition-colors">
                  Book a Store Visit (Demo)
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-gold transition-colors">
                  Wishlist & Watch Compare
                </Link>
              </li>
              <li>
                <a
                  href="https://www.titan.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                >
                  Official Titan India <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.titan.co.in/extras-storelocator/storelocator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                >
                  Official Store Locator <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Academic & Analytics */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
              MBA Project & Strategy
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-silver">
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About the Academic Project
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="hover:text-gold transition-colors">
                  Campaign Analytics Dashboard
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-silver/80 leading-relaxed">
                Shri Jairambhai Patel Institute of Business Management & Computer
                Applications (NICM), Gandhinagar · Batch 2025–27
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 gold-hairline" />

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-silver/75">
          <p>
            Conceptual Showcase: Aaditya Pancholi, Maulik Padia & Vidhi Patel · Guided by
            Dr. Krunal Joshi
          </p>
          <p className="text-center sm:text-right">
            Illustrative pricing & simulated campaign metrics for academic demonstration only.
          </p>
        </div>
      </div>
    </footer>
  );
}

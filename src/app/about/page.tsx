import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About the Academic Project",
  description:
    "MBA Semester III DSMM Academic Campaign Prototype for Titan Company Limited — NICM Gandhinagar.",
};
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  FileWarning,
  GraduationCap,
  ShieldAlert,
  Users,
} from "lucide-react";
import { ACADEMIC_INFO } from "@/data/campaign";

export default function AboutAcademicPage() {
  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Academic Disclaimer Hero */}
        <section className="border-b border-gold/25 pb-10">
          <div className="border border-gold bg-gold/10 p-4 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-gold shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-ivory leading-relaxed">
              <strong>Academic Disclaimer:</strong> This website is an independent MBA
              academic project and a conceptual digital marketing campaign prototype. It is
              not affiliated with, endorsed by, or operated by Titan Company Limited.
            </p>
          </div>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                {ACADEMIC_INFO.subject} · Code {ACADEMIC_INFO.subjectCode}
              </p>
              <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-ivory">
                About The Upgrade Edit Project
              </h1>
              <p className="mt-3 max-w-2xl text-sm text-silver leading-relaxed">
                Developed for {ACADEMIC_INFO.programme} ({ACADEMIC_INFO.batch}) to
                demonstrate how emotional lifecycle storytelling, personalised discovery,
                and website-to-store journeys can convert existing Fastrack and Sonata
                consumers into Titan analogue watch owners.
              </p>
            </div>

            <Link
              href="/analytics"
              className="inline-flex items-center gap-2 bg-gold px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-navy hover:bg-gold-light shrink-0"
            >
              <BarChart3 className="h-4 w-4" />
              Open Campaign Analytics Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Institute, Faculty & Group Members */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gold/25 bg-navy-light/45 p-6">
            <GraduationCap className="h-6 w-6 text-gold" />
            <h2 className="mt-4 text-xs tracking-[0.22em] text-gold uppercase">
              Academic Institution
            </h2>
            <p className="mt-2 font-serif text-xl text-ivory leading-snug">
              {ACADEMIC_INFO.institute}
            </p>
            <p className="mt-3 text-xs text-silver">
              {ACADEMIC_INFO.programme} · Batch {ACADEMIC_INFO.batch}
            </p>
          </div>

          <div className="border border-gold/25 bg-navy-light/45 p-6">
            <BookOpen className="h-6 w-6 text-gold" />
            <h2 className="mt-4 text-xs tracking-[0.22em] text-gold uppercase">
              Faculty Mentor
            </h2>
            <p className="mt-2 font-serif text-2xl text-ivory">
              {ACADEMIC_INFO.faculty}
            </p>
            <p className="mt-3 text-xs text-silver">
              Subject: {ACADEMIC_INFO.subject} ({ACADEMIC_INFO.subjectCode})
            </p>
          </div>

          <div className="border border-gold/25 bg-navy-light/45 p-6">
            <Users className="h-6 w-6 text-gold" />
            <h2 className="mt-4 text-xs tracking-[0.22em] text-gold uppercase">
              Project Team
            </h2>
            <ul className="mt-2 space-y-1.5 font-serif text-xl text-ivory">
              {ACADEMIC_INFO.members.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Strategy, Objectives & Methodology */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-gold/25 bg-navy-deep p-7 space-y-4">
            <h2 className="font-serif text-3xl text-ivory">
              Campaign Objectives & Strategy
            </h2>
            <ul className="space-y-3 text-sm text-silver leading-relaxed">
              <li>
                <strong className="text-gold">1. Cross-Brand Upgrade Funnel:</strong>{" "}
                Respect Fastrack and Sonata as college-era milestones while framing Titan
                analogue watches as natural symbols of career evolution (ages 23–30).
              </li>
              <li>
                <strong className="text-gold">2. Milestone Gifting Activation:</strong>{" "}
                Capture high-intent celebratory occasions—First Salary, Promotions,
                Weddings, Anniversaries, and Convocations.
              </li>
              <li>
                <strong className="text-gold">3. Interactive Personalisation:</strong>{" "}
                Reduce choice overload with a transparent 6-step local scoring engine
                (&ldquo;Find Your Next Titan&rdquo;) and 3-watch side-by-side compare.
              </li>
              <li>
                <strong className="text-gold">4. Website-to-Store (O2O) Bridge:</strong>{" "}
                Drive digital leads into tactile wrist trials at flagship Titan World
                stores across Indian metros.
              </li>
            </ul>
          </div>

          <div className="border border-gold/25 bg-navy-deep p-7 space-y-4">
            <h2 className="font-serif text-3xl text-ivory">
              Research Methodology & Scope
            </h2>
            <p className="text-sm text-silver leading-relaxed">
              This prototype translates the DSMM campaign blueprint into a live
              interactive full-stack Next.js application. Genuine brand heritage notes
              (Titan&apos;s 1984 Tata–TIDCO origin, Hosur manufacturing hub, and Edge,
              Raga, Maritime, Regalia, Karishma, and Mechanical collections) are paired
              with clearly labelled illustrative product SKUs and planning estimates.
            </p>
            <p className="text-sm text-silver leading-relaxed">
              No external paid APIs, live payment gateways, third-party ad trackers, or
              real CRM databases are connected. Wishlist items, watch comparisons, UTM
              parameters, demo store bookings, and interaction telemetry persist strictly
              inside local browser storage.
            </p>
          </div>
        </section>

        {/* Source Material Disclosure & Limitations */}
        <section className="border border-gold/30 bg-ivory text-charcoal p-7 sm:p-9 space-y-5">
          <div className="flex items-start gap-3">
            <FileWarning className="h-6 w-6 text-gold-dark shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-3xl text-navy">
                Source References, Missing Workspace Files & Limitations
              </h2>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                In accordance with academic integrity guidelines, the following local
                reference documents listed in the project brief were not present in the
                development workspace:
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {ACADEMIC_INFO.missingSourceFiles.map((file) => (
              <li
                key={file}
                className="border border-charcoal/15 bg-white px-4 py-3 font-medium text-navy"
              >
                Missing from workspace: {file}
              </li>
            ))}
          </ul>

          <div className="border-t border-charcoal/15 pt-4 text-xs text-charcoal/80 space-y-2 leading-relaxed">
            <p>
              <strong>Campaign Limitations & Assumptions:</strong> Because those four
              internal source documents were unavailable in the local workspace, all
              strategic structure follows the Master Development Prompt specifications
              combined with verified public Titan India collection context (
              <a
                href="https://www.titan.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-navy"
              >
                titan.co.in
              </a>
              ).
            </p>
            <p>
              <strong>Non-Fabrication Commitment:</strong> Individual demonstration watch
              prices, conceptual storyboard reels, UGC concept posts, ₹2.4 crore budget
              splits, and funnel conversion targets are explicitly marked as{" "}
              <em>Illustrative Demonstration Data</em> and do not represent official
              Titan Company Limited sales, pricing, or media performance.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

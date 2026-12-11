import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  FileCheck2,
  GraduationCap,
  ShieldAlert,
  Users,
} from "lucide-react";
import { ACADEMIC_INFO, STRATEGIC_ALTERNATIVES } from "@/data/campaign";

export const metadata: Metadata = {
  title: "About the Academic Project",
  description:
    "MBA-II Semester III DSMM Academic Campaign Prototype grounded in Titan_DSMM_Revised_Report.docx — NICM Gandhinagar.",
};

export default function AboutAcademicPage() {
  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Academic Disclaimer Hero */}
        <section className="border-b border-gold/25 pb-10">
          <div className="border border-gold bg-gold/10 p-4 flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-gold shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-ivory leading-relaxed">
              <strong>Disclaimer:</strong> &ldquo;This website is an independent MBA
              academic project and proposed digital marketing campaign. It is not an
              official Titan website and is not affiliated with or endorsed by Titan
              Company Limited.&rdquo;
            </p>
          </div>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                {ACADEMIC_INFO.subject} · Subject Code {ACADEMIC_INFO.subjectCode}
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-ivory leading-tight">
                About The Upgrade Edit Project
              </h1>
              <p className="mt-3 text-xs tracking-[0.14em] text-gold-light uppercase">
                Case Title: {ACADEMIC_INFO.reportTitle}
              </p>
              <p className="mt-3 max-w-2xl text-sm text-silver leading-relaxed">
                Prepared for {ACADEMIC_INFO.programme} ({ACADEMIC_INFO.batch}) ·
                Submission Date: {ACADEMIC_INFO.submissionDate}. Grounded in{" "}
                <span className="text-ivory font-medium">
                  Titan_DSMM_Revised_Report.docx
                </span>{" "}
                covering April 2025 – November 2026.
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
              Institute Information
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
              Faculty Information
            </h2>
            <p className="mt-2 font-serif text-2xl text-ivory">
              Submitted to: {ACADEMIC_INFO.faculty}
            </p>
            <p className="mt-3 text-xs text-silver">
              {ACADEMIC_INFO.subject} ({ACADEMIC_INFO.subjectCode}) · Credit 3
            </p>
          </div>

          <div className="border border-gold/25 bg-navy-light/45 p-6">
            <Users className="h-6 w-6 text-gold" />
            <h2 className="mt-4 text-xs tracking-[0.22em] text-gold uppercase">
              Group Members
            </h2>
            <ul className="mt-2 space-y-1.5 font-serif text-xl text-ivory">
              {ACADEMIC_INFO.members.map((m, idx) => (
                <li key={m}>
                  {idx + 1}. {m}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Research Objectives & Marketing Dilemma */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="border border-gold/25 bg-navy-deep p-7 space-y-4">
            <h2 className="font-serif text-3xl text-ivory">Research Objectives</h2>
            <ul className="space-y-3 text-sm text-silver leading-relaxed">
              <li>
                <strong className="text-gold">1. Digital Media Evaluation:</strong>{" "}
                Evaluate Titan&apos;s paid, owned, and earned digital ecosystem across
                Tanishq, Titan Watches, Fastrack, Titan Eye+, SKINN, IRTH, and Taneira.
              </li>
              <li>
                <strong className="text-gold">2. Campaign & Metric Audit:</strong>{" "}
                Compare campaign objectives, creative execution, and publicly reported
                outcomes while distinguishing verified facts from inferences.
              </li>
              <li>
                <strong className="text-gold">3. Segmentation & Gaps:</strong> Identify
                buyer personas and competitive gaps (smartwatch contraction vs.
                analogue premiumisation).
              </li>
              <li>
                <strong className="text-gold">4. Measurable Upgrade Pilot:</strong>{" "}
                Evaluate three strategic alternatives and design a measurable 14-week
                premium-watch upgrade pilot (&ldquo;The Upgrade Edit&rdquo;).
              </li>
            </ul>
          </div>

          <div className="border border-gold/25 bg-navy-deep p-7 space-y-4">
            <h2 className="font-serif text-3xl text-ivory">
              The Central Marketing Dilemma
            </h2>
            <p className="text-sm text-ivory/90 italic border-l-2 border-gold pl-4 py-1 leading-relaxed">
              &ldquo;How can Titan convert the digital attention earned by youth-culture
              brands such as Fastrack into premium-brand consideration for Titan watches,
              with measurable returns, while its trust-led jewellery messaging and
              smartwatch category face intensifying competition?&rdquo;
            </p>
            <p className="text-sm text-silver leading-relaxed">
              While Titan crossed ₹78,089 crore standalone income (FY 2025–26) and grew
              omni sales over 50% to ~₹15,000 crore, IDC reported a 17.6% drop in India
              smartwatch shipments in 2025 and Counterpoint reported a 14% volume decline
              for Titan smartwatches in Q4 2025. Meanwhile, analogue watches grew in the
              early thirties percent in Q2 FY27—making the 23–30 Fastrack/Sonata upgrade
              path Titan&apos;s highest-leverage watch opportunity.
            </p>
          </div>
        </section>

        {/* Campaign Strategy Summary */}
        <section className="border border-gold/25 bg-navy-light/40 p-7 space-y-5">
          <h2 className="font-serif text-3xl text-ivory">
            Recommended Campaign Strategy (Option A: Weighted Score 4.15 / 5)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STRATEGIC_ALTERNATIVES.map((alt) => (
              <div
                key={alt.option}
                className={`border p-4 text-xs space-y-2 ${
                  alt.recommended
                    ? "border-gold bg-navy-deep"
                    : "border-gold/20 bg-navy-deep/60"
                }`}
              >
                <div className="flex justify-between items-center text-gold font-semibold">
                  <span>{alt.option}</span>
                  <span className="tabular-nums">{alt.weightedScore.toFixed(2)}</span>
                </div>
                <p className="text-silver">{alt.rationale}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Source Documents, References & Project Limitations */}
        <section className="border border-gold/30 bg-ivory text-charcoal p-7 sm:p-9 space-y-6">
          <div className="flex items-start gap-3">
            <FileCheck2 className="h-6 w-6 text-gold-dark shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-3xl text-navy">
                Source Documents, Key References & Project Limitations
              </h2>
              <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">
                This website directly implements the strategy, benchmarks, budget,
                roadmap, and KPI framework from your uploaded MBA report and DSMM
                guidelines:
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-2.5 text-xs">
            {ACADEMIC_INFO.sourceDocumentsUsed.map((doc) => (
              <li
                key={doc}
                className="border border-charcoal/15 bg-white px-4 py-3 font-medium text-navy"
              >
                {doc}
              </li>
            ))}
          </ul>

          <div className="border-t border-charcoal/15 pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gold-dark mb-3">
              Key Research References Cited in Report
            </h3>
            <ul className="space-y-1.5 text-xs text-charcoal/85">
              {ACADEMIC_INFO.keyReferences.map((ref) => (
                <li key={ref}>• {ref}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-charcoal/15 pt-4 text-xs text-charcoal/80 space-y-2 leading-relaxed">
            <p>
              <strong>Project Limitations:</strong> Per Section 5.7 of{" "}
              <em>Titan_DSMM_Revised_Report.docx</em>, the underlying study relies on
              public desk-research sources (including brand-supplied press releases);
              Titan does not publish platform-level digital budgets, CPCs, or SEO
              scores; Appendix A live social/website audit counts remain pending group
              fieldwork; and all ₹2.4 crore pilot budgets, demo product SKUs/prices, and
              target KPIs are illustrative student assumptions—never actual Titan
              company performance.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

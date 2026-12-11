"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  Filter,
  Layers,
  ShieldCheck,
  Target,
  Trash2,
} from "lucide-react";
import {
  BUDGET_ALLOCATION,
  FUNNEL_STAGES,
  IMPLEMENTATION_ROADMAP,
  KPI_FRAMEWORK,
  PLATFORM_STRATEGIES,
  RISK_MANAGEMENT,
  STRATEGIC_ALTERNATIVES,
  VERIFIED_TITAN_CONTEXT,
} from "@/data/campaign";
import { useApp } from "@/context/AppContext";
import { AnimatedCounter } from "@/components/MotionPrimitives";

export default function AnalyticsDashboardPage() {
  const { demoEvents, bookings, wishlistIds, compareIds, utmAttribution, resetDemoEvents } =
    useApp();
  const [selectedFunnelIdx, setSelectedFunnelIdx] = useState(0);
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState(2);

  const activeFunnel = FUNNEL_STAGES[selectedFunnelIdx];
  const activePhase = IMPLEMENTATION_ROADMAP[selectedPhaseIdx];

  const eventSummary = useMemo(() => {
    const views = demoEvents.filter(
      (e) => e.type === "product_view" || e.type === "quick_view"
    ).length;
    const quizzes = demoEvents.filter((e) => e.type === "quiz_complete").length;
    return {
      views,
      quizzes,
      wishlists: wishlistIds.length,
      compares: compareIds.length,
      bookings: bookings.length,
    };
  }, [demoEvents, wishlistIds.length, compareIds.length, bookings.length]);

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Disclaimer & Dashboard Title */}
        <section className="border-b border-gold/25 pb-10">
          <div className="border border-gold bg-gold/10 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">
              ILLUSTRATIVE DEMONSTRATION DATA — NOT ACTUAL TITAN CAMPAIGN RESULTS.
            </span>
            <Link
              href="/about"
              className="text-xs text-ivory underline hover:text-gold"
            >
              Back to Academic Project Overview
            </Link>
          </div>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.26em] text-gold uppercase">
                Titan_DSMM_Revised_Report · Strategy & Measurement Dashboard
              </p>
              <h1 className="mt-2 font-serif text-3xl sm:text-5xl text-ivory">
                THE UPGRADE EDIT — CAMPAIGN PERFORMANCE FRAMEWORK
              </h1>
              <p className="mt-3 max-w-3xl text-sm text-silver leading-relaxed">
                Grounded in Titan&apos;s FY 2025–26 Annual Report & Q2 FY27 updates.
                Verified company benchmarks sit alongside our proposed Option A
                (₹2.4 crore 14-week pilot) assumptions and live browser session telemetry.
              </p>
            </div>
            <div className="border border-gold/30 bg-navy-light/50 px-5 py-3 text-right shrink-0">
              <span className="block text-[10px] tracking-[0.2em] text-silver uppercase">
                Proposed Pilot Budget (Table 12)
              </span>
              <span className="font-serif text-3xl text-gold tabular-nums">
                ₹<AnimatedCounter value={2.4} decimals={1} /> Crore
              </span>
            </div>
          </div>
        </section>

        {/* Verified Titan FY25-26 Context Cards */}
        <section>
          <div className="mb-5">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Verified Baseline Context (Titan Annual Report 2025–26)
            </p>
            <h2 className="mt-1 font-serif text-3xl text-ivory">
              Corporate & Watches Division Benchmarks
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERIFIED_TITAN_CONTEXT.map((stat) => (
              <div
                key={stat.label}
                className="border border-gold/25 bg-navy-deep p-5"
              >
                <span className="block text-[10px] tracking-[0.18em] text-gold uppercase">
                  {stat.label}
                </span>
                <span className="mt-2 block font-serif text-3xl text-ivory tabular-nums">
                  {stat.value}
                </span>
                <p className="mt-2 text-xs text-silver leading-relaxed">{stat.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Target Audience Segmentation */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gold/25 bg-navy-light/45 p-6">
            <Target className="h-5 w-5 text-gold" />
            <h2 className="mt-3 font-serif text-2xl text-ivory">Primary Segment</h2>
            <p className="mt-2 text-xs text-gold uppercase tracking-wider">
              First-Jobber Upgraders (Ages 23–30)
            </p>
            <p className="mt-2 text-sm text-silver leading-relaxed">
              Existing Fastrack & Sonata buyers in metros and Tier-2/3/4 cities ready
              for Titan&apos;s ₹5,000–₹25,000+ analogue & automatic upgrade ladder.
            </p>
          </div>

          <div className="border border-gold/25 bg-navy-light/45 p-6">
            <Layers className="h-5 w-5 text-gold" />
            <h2 className="mt-3 font-serif text-2xl text-ivory">Secondary Segment</h2>
            <p className="mt-2 text-xs text-gold uppercase tracking-wider">
              Milestone Gift-Givers
            </p>
            <p className="mt-2 text-sm text-silver leading-relaxed">
              Graduates, first-salary earners thanking parents, promotion celebrants, and
              wedding or anniversary gift buyers.
            </p>
          </div>

          <div className="border border-gold/25 bg-navy-light/45 p-6">
            <BarChart3 className="h-5 w-5 text-gold" />
            <h2 className="mt-3 font-serif text-2xl text-ivory">CRM Seeding Engine</h2>
            <p className="mt-2 text-xs text-gold uppercase tracking-wider">
              ~49M Encircle Loyalty Base (With Consent)
            </p>
            <p className="mt-2 text-sm text-silver leading-relaxed">
              Consent-documented first-party customer cohorts used to seed efficient
              look-alike audiences rather than broad untargeted spend.
            </p>
          </div>
        </section>

        {/* Strategic Alternatives (Tables 8 & 9) */}
        <section className="border border-gold/25 bg-navy-deep p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
              Report Section 4.2 · Weighted Strategic Evaluation (Tables 8 & 9)
            </p>
            <h2 className="mt-1 font-serif text-3xl text-ivory">
              Why &lsquo;The Upgrade Edit&rsquo; (Option A) Was Selected
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {STRATEGIC_ALTERNATIVES.map((alt) => (
              <div
                key={alt.option}
                className={`border p-6 flex flex-col justify-between ${
                  alt.recommended
                    ? "border-gold bg-navy-light/70"
                    : "border-gold/20 bg-navy/60 opacity-90"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 ${
                        alt.recommended
                          ? "bg-gold text-navy"
                          : "border border-gold/30 text-silver"
                      }`}
                    >
                      {alt.recommended ? "Recommended" : "Evaluated"}
                    </span>
                    <span className="font-serif text-2xl text-gold tabular-nums">
                      {alt.weightedScore.toFixed(2)} / 5
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl text-ivory">{alt.option}</h3>
                  <p className="mt-2 text-xs text-silver leading-relaxed">{alt.scope}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-gold/15 text-xs space-y-1">
                  <p className="text-gold-light">Illustrative Budget: {alt.budget}</p>
                  <p className="text-silver/85">{alt.rationale}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Budget Allocation Doughnut Chart + Conversion Funnel */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 border border-gold/25 bg-navy-deep p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                  Report Table 12 · Illustrative Pilot Budget
                </p>
                <h2 className="mt-1 font-serif text-3xl text-ivory">
                  ₹2.4 Crore Media & Activation Split
                </h2>
              </div>
              <span className="border border-gold/30 px-2.5 py-1 text-[10px] text-silver uppercase">
                Authors&apos; Est.
              </span>
            </div>

            <div className="mt-6 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={BUDGET_ALLOCATION}
                    dataKey="amountLakh"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={68}
                    outerRadius={105}
                    paddingAngle={3}
                  >
                    {BUDGET_ALLOCATION.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} stroke="#091525" />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [
                      `₹${value} Lakh`,
                      name,
                    ]}
                    contentStyle={{
                      backgroundColor: "#091525",
                      borderColor: "#D4B478",
                      color: "#F5F0E6",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 space-y-2.5">
              {BUDGET_ALLOCATION.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 border-b border-gold/10 pb-2 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-3 w-3 shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <span className="text-ivory font-medium">{item.name}</span>
                      <span className="block text-[10px] text-silver/75">{item.note}</span>
                    </div>
                  </div>
                  <div className="text-right tabular-nums shrink-0">
                    <span className="text-gold font-semibold">₹{item.amountLakh}L</span>
                    <span className="ml-2 text-silver">({item.percentage}%)</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-[11px] text-silver/75 italic">
              Note: ₹96 lakh paid media covers Instagram & YouTube. Search ads require
              explicit reallocation; ₹12 lakh covers analytics, listening & contingency.
            </p>
          </div>

          <div className="lg:col-span-6 border border-gold/25 bg-navy-deep p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                    Success Logic · Attention → Intent → Sales → Loyalty
                  </p>
                  <h2 className="mt-1 font-serif text-3xl text-ivory">
                    Interactive Conversion Funnel
                  </h2>
                </div>
                <Filter className="h-5 w-5 text-gold" />
              </div>

              <div className="mt-6 space-y-2.5">
                {FUNNEL_STAGES.map((stage, idx) => {
                  const widthPct = Math.max(28, 100 - idx * 11);
                  const active = idx === selectedFunnelIdx;
                  return (
                    <button
                      key={stage.stage}
                      type="button"
                      onClick={() => setSelectedFunnelIdx(idx)}
                      className="w-full text-left group"
                    >
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span
                          className={`font-medium ${
                            active ? "text-gold" : "text-ivory/90 group-hover:text-gold"
                          }`}
                        >
                          {idx + 1}. {stage.stage}
                        </span>
                        <span className="text-silver tabular-nums">
                          {stage.illustrativeCount} · {stage.rate}
                        </span>
                      </div>
                      <div className="h-6 w-full bg-navy border border-gold/15 flex items-center px-1">
                        <div
                          className={`h-4 transition-all duration-300 ${
                            active ? "bg-gold" : "bg-gold/45 group-hover:bg-gold/75"
                          }`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border border-gold/30 bg-navy-light/55 p-4">
              <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
                Selected Stage · {activeFunnel.stage}
              </p>
              <p className="mt-1 text-sm text-ivory">{activeFunnel.description}</p>
              <p className="mt-1 text-xs text-silver tabular-nums">
                Target / Reference: {activeFunnel.illustrativeCount} ({activeFunnel.rate})
              </p>
            </div>
          </div>
        </section>

        {/* Conversion Tracking Methodology (Report Section 5.5.1) */}
        <section className="border border-gold/25 bg-navy-light/40 p-6 sm:p-8">
          <p className="text-xs tracking-[0.24em] text-gold uppercase">
            Report Section 5.5.1 · Measurement & Attribution Protocol
          </p>
          <h2 className="mt-1 font-serif text-3xl text-ivory">
            Conversion Tracking Methodology
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-silver leading-relaxed">
            <div className="border border-gold/20 bg-navy-deep p-5">
              <CheckCircle2 className="h-4 w-4 text-gold mb-2" />
              <p className="font-semibold text-ivory mb-1">UTM & Consent-Based Events</p>
              Use tagged campaign links and consent-based event tracking for product
              views, quiz completions, clicks, and store-visit bookings.
            </div>
            <div className="border border-gold/20 bg-navy-deep p-5">
              <CheckCircle2 className="h-4 w-4 text-gold mb-2" />
              <p className="font-semibold text-ivory mb-1">Online–Offline Deduplication</p>
              Match attributed purchases only where permitted, deduplicating website
              sessions against redeemed in-store booking codes.
            </div>
            <div className="border border-gold/20 bg-navy-deep p-5">
              <CheckCircle2 className="h-4 w-4 text-gold mb-2" />
              <p className="font-semibold text-ivory mb-1">Exposed vs. Control Lift</p>
              Evaluate cross-brand uplift using pre-specified control groups, reporting
              sample size, Phase 1 baseline, and CPA guardrail (paid media + creator cost
              only).
            </div>
          </div>
        </section>

        {/* SEPARATE LIVE LOCAL DEMONSTRATION EVENT LOG */}
        <section className="border border-gold/40 bg-navy-light/50 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-gold/20 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] text-gold uppercase">
                <Activity className="h-3.5 w-3.5" />
                Live Local Demonstration Event Log (Separated from Report Targets)
              </div>
              <h2 className="mt-2 font-serif text-3xl text-ivory">
                Your Interactive Session Telemetry
              </h2>
              <p className="mt-1 text-xs text-silver">
                Records actual interactions performed in this browser prototype—kept
                strictly distinct from the illustrative targets above.
              </p>
              {(utmAttribution.utmSource || utmAttribution.utmCampaign) && (
                <p className="mt-2 inline-block border border-gold/35 bg-navy-deep px-3 py-1 text-[11px] text-gold">
                  Active UTM Attribution: source={utmAttribution.utmSource || "direct"} ·
                  campaign={utmAttribution.utmCampaign || "none"}
                  {utmAttribution.utmMedium ? ` · medium=${utmAttribution.utmMedium}` : ""}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={resetDemoEvents}
              className="inline-flex items-center gap-1.5 border border-gold/35 px-3.5 py-2 text-xs uppercase tracking-wider text-silver hover:border-gold hover:text-gold"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear Log
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="border border-gold/20 bg-navy-deep p-4">
              <span className="block text-[10px] uppercase tracking-wider text-silver">
                Product / Quick Views
              </span>
              <span className="mt-1 block font-serif text-3xl text-gold tabular-nums">
                {eventSummary.views}
              </span>
            </div>
            <div className="border border-gold/20 bg-navy-deep p-4">
              <span className="block text-[10px] uppercase tracking-wider text-silver">
                Quiz Completions
              </span>
              <span className="mt-1 block font-serif text-3xl text-gold tabular-nums">
                {eventSummary.quizzes}
              </span>
            </div>
            <div className="border border-gold/20 bg-navy-deep p-4">
              <span className="block text-[10px] uppercase tracking-wider text-silver">
                Active Wishlist
              </span>
              <span className="mt-1 block font-serif text-3xl text-gold tabular-nums">
                {eventSummary.wishlists}
              </span>
            </div>
            <div className="border border-gold/20 bg-navy-deep p-4">
              <span className="block text-[10px] uppercase tracking-wider text-silver">
                Active Compare
              </span>
              <span className="mt-1 block font-serif text-3xl text-gold tabular-nums">
                {eventSummary.compares}
              </span>
            </div>
            <div className="border border-gold/20 bg-navy-deep p-4">
              <span className="block text-[10px] uppercase tracking-wider text-silver">
                Demo Bookings
              </span>
              <span className="mt-1 block font-serif text-3xl text-gold tabular-nums">
                {eventSummary.bookings}
              </span>
            </div>
          </div>

          <div className="mt-6 border border-gold/15 bg-navy-deep p-4 max-h-64 overflow-y-auto">
            {demoEvents.length === 0 ? (
              <p className="text-xs text-silver/75 text-center py-6">
                No interactions logged yet. Browse watches, complete the Watch Finder quiz,
                save a watch to Wishlist, or submit a Simulated Store Booking to see live
                local telemetry appear here.
              </p>
            ) : (
              <ul className="divide-y divide-gold/10 text-xs">
                {demoEvents.map((ev) => (
                  <li
                    key={ev.id}
                    className="py-2.5 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div>
                      <span className="inline-block border border-gold/30 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold mr-2">
                        {ev.type}
                      </span>
                      <span className="text-ivory font-medium">{ev.label}</span>
                      {ev.detail && (
                        <span className="text-silver ml-2">· {ev.detail}</span>
                      )}
                      {ev.utmSource && (
                        <span className="ml-2 text-[10px] text-gold-light">
                          [UTM: {ev.utmSource}]
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-silver/70 tabular-nums">
                      {new Date(ev.timestamp).toLocaleTimeString()}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Interactive Gantt-Style Roadmap (Table 11) */}
        <section className="border border-gold/25 bg-navy-deep p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                Report Table 11 · 14-Week Pilot Starting January 2027
              </p>
              <h2 className="mt-1 font-serif text-3xl text-ivory flex items-center gap-2.5">
                <CalendarRange className="h-6 w-6 text-gold" />
                Implementation Roadmap (Phases 0–4)
              </h2>
            </div>
            <span className="text-xs text-silver">Click any phase bar to inspect deliverables</span>
          </div>

          <div className="space-y-3">
            {IMPLEMENTATION_ROADMAP.map((item, idx) => {
              const leftPct = (item.startWeek / item.totalSpan) * 100;
              const widthPct = (item.durationWeeks / item.totalSpan) * 100;
              const active = idx === selectedPhaseIdx;
              return (
                <button
                  key={item.phase}
                  type="button"
                  onClick={() => setSelectedPhaseIdx(idx)}
                  className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 items-center py-2 border-b border-gold/10 group"
                >
                  <div className="md:col-span-4">
                    <span
                      className={`block text-xs font-semibold ${
                        active ? "text-gold" : "text-ivory group-hover:text-gold"
                      }`}
                    >
                      {item.phase}
                    </span>
                    <span className="block text-[10px] text-silver/75">{item.timing}</span>
                  </div>
                  <div className="md:col-span-8 relative h-7 bg-navy border border-gold/15">
                    <div
                      className={`absolute top-1 bottom-1 transition-all ${
                        active ? "bg-gold" : "bg-gold/45 group-hover:bg-gold/75"
                      }`}
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 border border-gold/30 bg-navy-light/45 p-5">
            <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
              {activePhase.phase} · {activePhase.timing}
            </p>
            <ul className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-ivory/90">
              {activePhase.deliverables.map((d) => (
                <li key={d} className="border-l-2 border-gold pl-3 py-1">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Report Table 13 KPI Framework */}
        <section>
          <div className="mb-6">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Report Table 13 · Calibrated Against Phase 1 Baseline
            </p>
            <h2 className="mt-1 font-serif text-3xl text-ivory">
              11-Metric Campaign KPI Dashboard
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KPI_FRAMEWORK.map((kpi) => (
              <div
                key={kpi.metric}
                className="border border-gold/20 bg-navy-light/40 p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] tracking-[0.2em] text-gold uppercase">
                    {kpi.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl text-ivory">{kpi.metric}</h3>
                </div>
                <div className="mt-4 pt-3 border-t border-gold/10">
                  <p className="text-sm font-semibold text-gold-light tabular-nums">
                    {kpi.targetIllustrative}
                  </p>
                  <p className="mt-1 text-[11px] text-silver/80">{kpi.measurement}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Platform Strategy */}
        <section>
          <div className="mb-6">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Full-Funnel Media Architecture
            </p>
            <h2 className="mt-1 font-serif text-3xl text-ivory">
              9-Channel Platform Strategy
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PLATFORM_STRATEGIES.map((p) => (
              <div
                key={p.platform}
                className="border border-gold/20 bg-navy-deep p-5 space-y-2"
              >
                <span className="text-[10px] tracking-[0.2em] text-gold uppercase">
                  {p.role}
                </span>
                <h3 className="font-serif text-2xl text-ivory">{p.platform}</h3>
                <p className="text-xs text-silver">
                  <strong className="text-ivory/90">Format:</strong> {p.format}
                </p>
                <p className="text-xs text-silver">
                  <strong className="text-ivory/90">Objective:</strong> {p.objective}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Risk Management */}
        <section>
          <div className="mb-6">
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Report Section 5.6 · Governance & Brand Stewardship
            </p>
            <h2 className="mt-1 font-serif text-3xl text-ivory flex items-center gap-2.5">
              <ShieldCheck className="h-6 w-6 text-gold" />
              Risk Management & Escalation Matrix
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {RISK_MANAGEMENT.map((r) => (
              <div
                key={r.risk}
                className="border border-gold/25 bg-navy-light/40 p-5 flex items-start gap-4"
              >
                <AlertTriangle className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-serif text-xl text-ivory">{r.risk}</h3>
                    <span className="border border-gold/30 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
                      {r.impact} Priority
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-silver">
                    {r.mitigation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

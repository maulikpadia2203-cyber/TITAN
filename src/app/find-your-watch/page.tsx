"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  GitCompare,
  Heart,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { QUIZ_QUESTIONS, scoreWatchRecommendations } from "@/lib/recommendation";
import { useApp } from "@/context/AppContext";
import { QuizAnswers } from "@/types";

const INITIAL_ANSWERS: QuizAnswers = {
  milestone: "",
  currentWatch: "",
  style: "",
  budget: "",
  strap: "",
  buyingFor: "",
};

export default function FindYourWatchPage() {
  const {
    quizAnswers,
    setQuizResult,
    wishlistIds,
    compareIds,
    toggleWishlist,
    toggleCompare,
  } = useApp();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(quizAnswers || INITIAL_ANSWERS);
  const [completed, setCompleted] = useState<boolean>(
    Boolean(quizAnswers && quizAnswers.buyingFor)
  );

  const currentQuestion = QUIZ_QUESTIONS[step];
  const progressPct = completed
    ? 100
    : Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100);

  const recommendations = useMemo(() => {
    if (!completed) return [];
    return scoreWatchRecommendations(answers);
  }, [answers, completed]);

  const handleSelectOption = (option: string) => {
    const key = currentQuestion.id as keyof QuizAnswers;
    const updated = { ...answers, [key]: option };
    setAnswers(updated);

    if (step < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => setStep((s) => s + 1), 180);
    } else {
      setQuizResult(updated);
      setCompleted(true);
    }
  };

  const handleRestart = () => {
    setAnswers(INITIAL_ANSWERS);
    setQuizResult(null);
    setStep(0);
    setCompleted(false);
  };

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center border-b border-gold/20 pb-8">
          <div className="inline-flex items-center gap-2 border border-gold/40 bg-navy-light/70 px-4 py-1 text-[10px] tracking-[0.22em] text-gold uppercase">
            <Compass className="h-3.5 w-3.5" />
            Prototype Recommendation System · Not an Official Titan AI Service
          </div>
          <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-ivory tracking-wide">
            FIND YOUR NEXT TITAN
          </h1>
          <p className="mt-3 max-w-xl mx-auto text-sm text-silver">
            A transparent, rule-based recommendation engine aligning your life milestone,
            watch history, aesthetic, and budget to three tailored timepieces.
          </p>
        </div>

        {/* Progress Dial Indicator */}
        <div className="mt-8">
          <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-gold mb-2">
            <span>
              {completed
                ? "Curated Results Ready"
                : `Question ${step + 1} of ${QUIZ_QUESTIONS.length}`}
            </span>
            <span className="tabular-nums">{progressPct}%</span>
          </div>
          <div className="h-1.5 w-full bg-navy-deep border border-gold/25 overflow-hidden">
            <motion.div
              className="h-full bg-gold"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {!completed ? (
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 border border-gold/30 bg-navy-light/40 p-6 sm:p-10"
          >
            <p className="text-xs tracking-[0.24em] text-gold uppercase">
              Step 0{currentQuestion.step}
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory">
              {currentQuestion.question}
            </h2>
            <p className="mt-2 text-sm text-silver">{currentQuestion.helper}</p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {currentQuestion.options.map((opt) => {
                const selected =
                  answers[currentQuestion.id as keyof QuizAnswers] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSelectOption(opt)}
                    className={`flex items-center justify-between border px-5 py-4 text-left transition-all ${
                      selected
                        ? "border-gold bg-gold text-navy font-semibold"
                        : "border-gold/25 bg-navy-deep/70 text-ivory hover:border-gold hover:bg-navy-light"
                    }`}
                  >
                    <span className="text-sm tracking-wide">{opt}</span>
                    <ArrowRight
                      className={`h-4 w-4 ${selected ? "text-navy" : "text-gold"}`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between pt-5 border-t border-gold/15">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-silver hover:text-gold disabled:opacity-35"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </button>
              <span className="text-[11px] text-silver/70">
                Select an option to continue
              </span>
            </div>
          </motion.div>
        ) : (
          <div className="mt-10 space-y-8">
            {/* Summary Bar */}
            <div className="border border-gold/30 bg-navy-light/50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.22em] text-gold uppercase">
                  Your Selected Upgrade Profile
                </p>
                <p className="mt-1 text-sm text-ivory">
                  <strong className="text-gold">{answers.milestone}</strong> · Currently:{" "}
                  {answers.currentWatch} · {answers.style} · {answers.budget} ·{" "}
                  {answers.strap} · {answers.buyingFor}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2 text-xs tracking-[0.16em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
              </button>
            </div>

            {/* Top 3 Recommendations */}
            <div className="space-y-6">
              {recommendations.map((rec, idx) => {
                const isWish = wishlistIds.includes(rec.watch.id);
                const isComp = compareIds.includes(rec.watch.id);
                return (
                  <div
                    key={rec.watch.id}
                    className="grid grid-cols-1 md:grid-cols-12 border border-gold/35 bg-navy-deep overflow-hidden"
                  >
                    <div className="md:col-span-4 relative aspect-square md:aspect-auto bg-black">
                      <img
                        src={rec.watch.image}
                        alt={rec.watch.name}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-gold text-navy px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase">
                        #{idx + 1} Match · {rec.matchScore}%
                      </span>
                    </div>

                    <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div>
                            <p className="text-[10px] tracking-[0.2em] text-gold uppercase">
                              {rec.watch.collectionName} · {rec.watch.category}
                            </p>
                            <h3 className="mt-1 font-serif text-3xl text-ivory">
                              {rec.watch.name}
                            </h3>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-semibold text-gold tabular-nums">
                              ₹{rec.watch.priceInr.toLocaleString("en-IN")}
                            </p>
                            <p className="text-[10px] text-silver/70 uppercase">
                              {rec.watch.priceLabel}
                            </p>
                          </div>
                        </div>

                        <p className="mt-3 text-sm text-ivory/90 leading-relaxed">
                          {rec.summaryReason}
                        </p>

                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-b border-gold/15 py-4 text-xs">
                          <div>
                            <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-gold">
                              <Sparkles className="h-3 w-3" /> Style Match
                            </span>
                            <p className="mt-1 text-silver">{rec.styleMatchReason}</p>
                          </div>
                          <div>
                            <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-gold">
                              <CheckCircle2 className="h-3 w-3" /> Milestone Relevance
                            </span>
                            <p className="mt-1 text-silver">{rec.milestoneRelevance}</p>
                          </div>
                          <div>
                            <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-gold">
                              <CheckCircle2 className="h-3 w-3" /> Budget Suitability
                            </span>
                            <p className="mt-1 text-silver">{rec.budgetSuitability}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          href={`/store-visit?watch=${rec.watch.id}`}
                          className="inline-flex items-center gap-2 bg-gold px-5 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light"
                        >
                          <Calendar className="h-3.5 w-3.5" /> Book Store Visit
                        </Link>
                        <Link
                          href={`/products/${rec.watch.slug}`}
                          className="inline-flex items-center gap-2 border border-gold/40 px-4 py-2.5 text-xs tracking-[0.14em] uppercase text-ivory hover:border-gold hover:text-gold"
                        >
                          View Details
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleCompare(rec.watch.id)}
                          className={`inline-flex items-center gap-1.5 border px-3.5 py-2.5 text-xs uppercase tracking-wider ${
                            isComp
                              ? "border-gold bg-gold/20 text-gold"
                              : "border-gold/25 text-silver hover:border-gold"
                          }`}
                        >
                          <GitCompare className="h-3.5 w-3.5" />
                          {isComp ? "Comparing" : "Compare"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(rec.watch.id)}
                          className={`inline-flex items-center gap-1.5 border px-3.5 py-2.5 text-xs uppercase tracking-wider ${
                            isWish
                              ? "border-gold bg-gold/20 text-gold"
                              : "border-gold/25 text-silver hover:border-gold"
                          }`}
                        >
                          <Heart className={`h-3.5 w-3.5 ${isWish ? "fill-current" : ""}`} />
                          {isWish ? "Saved" : "Save"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {compareIds.length > 0 && (
              <div className="text-center pt-2">
                <Link
                  href="/wishlist"
                  className="inline-flex items-center gap-2 border border-gold px-6 py-3 text-xs tracking-[0.18em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
                >
                  Open Side-by-Side Comparison ({compareIds.length}/3)
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

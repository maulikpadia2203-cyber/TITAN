import { WATCH_PRODUCTS } from "@/data/watches";
import { QuizAnswers, QuizRecommendation, WatchProduct } from "@/types";

export const QUIZ_QUESTIONS = [
  {
    id: "milestone",
    step: 1,
    question: "What milestone are you celebrating?",
    helper: "Every chapter carries a different emotional weight and wrist presence.",
    options: [
      "Graduation",
      "First Job",
      "First Salary",
      "Promotion",
      "Wedding",
      "Birthday",
      "Personal Upgrade",
    ],
  },
  {
    id: "currentWatch",
    step: 2,
    question: "Which watch brand do you currently own?",
    helper: "Helps calibrate the step-up in refinement and silhouette.",
    options: ["Fastrack", "Sonata", "Titan", "Another Brand", "First Watch"],
  },
  {
    id: "style",
    step: 3,
    question: "What is your preferred style?",
    helper: "Select the dial and case language that feels most like you.",
    options: ["Classic", "Minimalist", "Corporate", "Luxury", "Contemporary"],
  },
  {
    id: "budget",
    step: 4,
    question: "What is your budget?",
    helper: "Used to match illustrative demonstration price tiers cleanly.",
    options: [
      "Below ₹5,000",
      "₹5,000–₹10,000",
      "₹10,000–₹20,000",
      "Above ₹20,000",
    ],
  },
  {
    id: "strap",
    step: 5,
    question: "Which strap material do you prefer?",
    helper: "Comfort on the wrist matters as much as dial design.",
    options: ["Leather", "Stainless Steel", "Mesh", "No Preference"],
  },
  {
    id: "buyingFor",
    step: 6,
    question: "Are you purchasing for yourself or gifting?",
    helper: "Determines whether we prioritise personal daily wear or celebratory presentation.",
    options: [
      "For Myself — Personal Upgrade",
      "Gifting — Celebrating Someone's Milestone",
    ],
  },
] as const;

function matchesBudget(price: number, budget: string): { score: number; reason: string } {
  switch (budget) {
    case "Below ₹5,000":
      if (price < 5000) return { score: 25, reason: "Fits comfortably within your Below ₹5,000 tier." };
      if (price <= 7500) return { score: 12, reason: "Slightly stretches above ₹5,000 for added upgrade longevity." };
      return { score: 2, reason: "Positioned in a higher price bracket than selected." };
    case "₹5,000–₹10,000":
      if (price >= 5000 && price <= 10000)
        return { score: 25, reason: "Sits squarely inside your ₹5,000–₹10,000 sweet spot." };
      if (price < 5000 || price <= 12500)
        return { score: 14, reason: "Close to your ₹5,000–₹10,000 comfort range." };
      return { score: 4, reason: "Higher flagship tier beyond ₹10,000." };
    case "₹10,000–₹20,000":
      if (price > 10000 && price <= 20000)
        return { score: 25, reason: "Ideal match for your ₹10,000–₹20,000 milestone tier." };
      if (price >= 8500 && price <= 23500)
        return { score: 14, reason: "Near your ₹10,000–₹20,000 target range." };
      return { score: 5, reason: "Outside your primary ₹10,000–₹20,000 bracket." };
    case "Above ₹20,000":
      if (price > 20000)
        return { score: 25, reason: "Matches your flagship Above ₹20,000 luxury investment." };
      if (price >= 14000)
        return { score: 13, reason: "Offers accessible craftsmanship just below ₹20,000." };
      return { score: 4, reason: "Priced in an entry/mid tier below ₹20,000." };
    default:
      return { score: 15, reason: "Aligned with illustrative demonstration pricing." };
  }
}

function getUpgradeAngle(currentWatch: string, watch: WatchProduct): string {
  switch (currentWatch) {
    case "Fastrack":
      return `A purposeful step up from casual Fastrack sportiness into ${watch.collectionName} poise.`;
    case "Sonata":
      return `Elevates everyday Sonata reliability into ${watch.collectionName}'s signature detailing.`;
    case "Titan":
      return `Adds a distinct ${watch.style.toLowerCase()} silhouette to your existing Titan rotation.`;
    case "First Watch":
      return `A memorable inaugural dress timepiece designed to grow with your career.`;
    default:
      return `Showcases ${watch.collectionName}'s Indian horological identity with refined presence.`;
  }
}

export function scoreWatchRecommendations(answers: QuizAnswers): QuizRecommendation[] {
  const isGifting = answers.buyingFor.toLowerCase().includes("gifting");

  const scored = WATCH_PRODUCTS.map((watch) => {
    let score = 0;

    // 1. Style (up to 25 pts)
    let styleMatchReason = "";
    if (watch.style === answers.style) {
      score += 25;
      styleMatchReason = `Direct match for your ${answers.style} aesthetic via its ${watch.dialColour.toLowerCase()} dial and ${watch.subtitle.toLowerCase()}.`;
    } else if (
      (answers.style === "Classic" && watch.style === "Corporate") ||
      (answers.style === "Corporate" && watch.style === "Classic") ||
      (answers.style === "Minimalist" && watch.style === "Contemporary") ||
      (answers.style === "Luxury" && watch.style === "Minimalist")
    ) {
      score += 15;
      styleMatchReason = `Complements your ${answers.style} preference with refined ${watch.style.toLowerCase()} proportions.`;
    } else {
      score += 6;
      styleMatchReason = `Brings a fresh ${watch.style.toLowerCase()} perspective alongside your taste.`;
    }

    // 2. Milestone relevance (up to 22 pts)
    const milestoneMatch = watch.suitableOccasions.some(
      (occ) => occ.toLowerCase() === answers.milestone.toLowerCase()
    );
    let milestoneRelevance = "";
    if (milestoneMatch) {
      score += 22;
      milestoneRelevance = `Curated specifically for ${answers.milestone} moments—${watch.upgradeNarrative}`;
    } else {
      score += 8;
      milestoneRelevance = `${getUpgradeAngle(answers.currentWatch, watch)}`;
    }

    // 3. Budget suitability (up to 25 pts)
    const budgetEval = matchesBudget(watch.priceInr, answers.budget);
    score += budgetEval.score;

    // 4. Strap preference (up to 14 pts)
    if (answers.strap === "No Preference") {
      score += 12;
    } else if (
      watch.strapType === answers.strap ||
      (answers.strap === "Stainless Steel" && watch.strapType === "Ceramic & Steel")
    ) {
      score += 14;
    } else {
      score += 3;
    }

    // 5. Personal upgrade vs Gifting intent (up to 14 pts)
    if (isGifting) {
      const giftFriendly =
        watch.purposes.includes("Gifting") || watch.purposes.includes("Special Occasions");
      score += giftFriendly ? 14 : 6;
    } else {
      const selfWearFriendly =
        watch.purposes.includes("Office Wear") ||
        watch.purposes.includes("Everyday Wear") ||
        watch.purposes.includes("Premium Lifestyle");
      score += selfWearFriendly ? 14 : 6;
    }

    const normalizedScore = Math.min(98, Math.max(54, Math.round(score)));
    const intentLabel = isGifting ? "milestone gifting presentation" : "personal everyday & career wear";

    const summaryReason = `${getUpgradeAngle(answers.currentWatch, watch)} Ideal for ${intentLabel} on ${answers.milestone.toLowerCase()}.`;

    return {
      watch,
      matchScore: normalizedScore,
      styleMatchReason,
      milestoneRelevance,
      budgetSuitability: budgetEval.reason,
      summaryReason,
    };
  });

  return scored.sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
}

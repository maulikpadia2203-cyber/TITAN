import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Find Your Next Titan — Watch Finder Quiz",
  description:
    "Take the 6-step interactive recommendation quiz to match your career milestone, current watch, style, and budget to three tailored timepieces.",
  openGraph: {
    title: "Find Your Next Titan | Interactive Recommendation Engine",
    description: "Personalised prototype watch recommendations for every life milestone.",
  },
};

export default function FindYourWatchLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

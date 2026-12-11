import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Milestone Gifting",
  description:
    "Curated watch gifting ideas for First Salary, Promotion, Birthday, Anniversary, Wedding, and Personal Achievements.",
  openGraph: {
    title: "Milestone Gifting | TITAN — THE UPGRADE EDIT",
    description: "Some moments deserve more than words. Discover milestone watch pairings.",
  },
};

export default function GiftingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Upgrade Edit Campaign",
  description:
    "Explore the conceptual 25-second storyboard, campaign poster, Instagram Reel & YouTube Shorts creatives for TITAN — THE UPGRADE EDIT.",
  openGraph: {
    title: "The Upgrade Edit Campaign | TITAN",
    description:
      "Every milestone deserves an upgrade. Interactive 25s storyboard and proposed creative suite.",
  },
};

export default function CampaignLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

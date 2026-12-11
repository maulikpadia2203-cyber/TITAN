import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Watch Collections",
  description:
    "Browse curated Titan-inspired demonstration timepieces across Edge, Raga, Maritime, Regalia, Karishma, Mechanical, and Neo collections.",
  openGraph: {
    title: "Watch Collections | TITAN — THE UPGRADE EDIT",
    description: "Filter by category, style, strap, dial colour, and illustrative price range.",
  },
};

export default function CollectionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

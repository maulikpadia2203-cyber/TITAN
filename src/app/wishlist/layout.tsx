import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist & Watch Comparison",
  description:
    "Review saved timepieces and compare up to three watches side-by-side across price, movement, crystal, style, and milestone suitability.",
  openGraph: {
    title: "Wishlist & Watch Comparison | TITAN — THE UPGRADE EDIT",
    description: "Side-by-side comparison matrix and locally saved wishlist.",
  },
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Watchmaking & Craftsmanship",
  description:
    "Discover Titan's verified 1984 Tata–TIDCO heritage in Hosur, Tamil Nadu, Edge ultra-slim innovation, Raga, and Mechanical craft.",
  openGraph: {
    title: "Watchmaking & Craftsmanship | TITAN — THE UPGRADE EDIT",
    description: "Precision born in Hosur. Measured on global horological stages.",
  },
};

export default function CraftsmanshipLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

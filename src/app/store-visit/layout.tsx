import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Store Visit (Demo)",
  description:
    "Schedule an illustrative in-store watch trial across Ahmedabad, Mumbai, Delhi NCR, Bengaluru, and other Indian cities.",
  openGraph: {
    title: "Book a Store Visit | TITAN — THE UPGRADE EDIT",
    description: "Website-to-store demonstration booking prototype.",
  },
};

export default function StoreVisitLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

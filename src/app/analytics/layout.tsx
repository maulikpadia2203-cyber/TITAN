import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Campaign Analytics Dashboard",
  description:
    "THE UPGRADE EDIT — Campaign Performance Framework featuring illustrative ₹2.4 Cr budget split, conversion funnel, KPIs, Jan 2027 roadmap, and live local telemetry.",
  openGraph: {
    title: "Campaign Analytics Dashboard | THE UPGRADE EDIT",
    description: "MBA DSMM strategic marketing measurement and risk governance framework.",
  },
};

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

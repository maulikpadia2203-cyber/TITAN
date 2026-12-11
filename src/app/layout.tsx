import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/600-italic.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/dm-sans/700.css";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { PagePreloader } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: {
    default: "TITAN — THE UPGRADE EDIT | Your Journey. Your Upgrade. Your Titan.",
    template: "%s | TITAN — THE UPGRADE EDIT",
  },
  description:
    "Every milestone deserves an upgrade. Conceptual digital marketing campaign prototype and interactive luxury analogue watch showcase for Titan Company Limited (MBA DSMM Academic Project).",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "TITAN — THE UPGRADE EDIT | The Evolution of Time",
    description:
      "Every milestone deserves an upgrade. Explore the college-to-career timepiece journey, Watch Finder quiz, and campaign strategy framework.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-navy text-ivory antialiased selection:bg-gold selection:text-navy">
        <AppProvider>
          <PagePreloader />
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <QuickViewModal />
        </AppProvider>
      </body>
    </html>
  );
}

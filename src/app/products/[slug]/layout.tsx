import type { Metadata } from "next";
import { WATCH_PRODUCTS } from "@/data/watches";

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const watch = WATCH_PRODUCTS.find((w) => w.slug === params.slug);
  if (!watch) {
    return {
      title: "Timepiece Details",
      description: "Conceptual demonstration timepiece showcase.",
    };
  }
  return {
    title: `${watch.name} (${watch.collectionName})`,
    description: `${watch.subtitle} — ${watch.description}`,
    openGraph: {
      title: `${watch.name} | TITAN — THE UPGRADE EDIT`,
      description: watch.upgradeNarrative,
    },
  };
}

export default function ProductSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

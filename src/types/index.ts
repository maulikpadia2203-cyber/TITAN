export type WatchCategory =
  | "Everyday Elegance"
  | "Corporate Classics"
  | "Premium Analogue"
  | "Minimalist Collection"
  | "Milestone Gifting";

export type WatchStyle = "Classic" | "Minimalist" | "Corporate" | "Luxury" | "Contemporary";

export type StrapType = "Leather" | "Stainless Steel" | "Mesh" | "Ceramic & Steel";

export type DialColour = "Midnight Navy" | "Warm Ivory" | "Champagne Gold" | "Slate Silver" | "Skeleton Gold";

export type GenderStyle = "Men" | "Women" | "Unisex";

export type MilestoneTag =
  | "College Life"
  | "Graduation"
  | "First Interview"
  | "First Job"
  | "First Salary"
  | "Promotion"
  | "Wedding"
  | "Birthday"
  | "Anniversary"
  | "Personal Achievement"
  | "Personal Upgrade";

export type WatchPurpose =
  | "Office Wear"
  | "Everyday Wear"
  | "Special Occasions"
  | "Gifting"
  | "Premium Lifestyle";

export interface WatchProduct {
  id: string;
  slug: string;
  name: string;
  collectionName: string;
  subtitle: string;
  priceInr: number;
  priceLabel: string;
  isIllustrativeSku: boolean;
  category: WatchCategory;
  style: WatchStyle;
  gender: GenderStyle;
  strapType: StrapType;
  dialColour: DialColour;
  image: string;
  gallery: string[];
  description: string;
  upgradeNarrative: string;
  suitableOccasions: MilestoneTag[];
  purposes: WatchPurpose[];
  officialUrl: string;
  verifiedCollectionNotes: string;
  specifications: {
    movement: string;
    caseDimension: string;
    crystal: string;
    strapMaterial: string;
    waterResistance: string;
    collectionOrigin: string;
  };
  featured?: boolean;
}

export interface QuizAnswers {
  milestone: string;
  currentWatch: string;
  style: string;
  budget: string;
  strap: string;
  buyingFor: string;
}

export interface QuizRecommendation {
  watch: WatchProduct;
  matchScore: number;
  styleMatchReason: string;
  milestoneRelevance: string;
  budgetSuitability: string;
  summaryReason: string;
}

export interface StoreBooking {
  id: string;
  customerName: string;
  email: string;
  city: string;
  storeName: string;
  date: string;
  time: string;
  collectionPreference: string;
  watchId: string;
  watchName: string;
  message: string;
  createdAt: string;
}

export type DemoEventType =
  | "page_view"
  | "product_view"
  | "quick_view"
  | "wishlist_add"
  | "wishlist_remove"
  | "compare_add"
  | "quiz_complete"
  | "store_booking";

export interface DemoEventLog {
  id: string;
  type: DemoEventType;
  label: string;
  detail?: string;
  utmSource?: string;
  utmCampaign?: string;
  timestamp: string;
}

export interface MilestoneStage {
  id: string;
  stepNumber: string;
  stage: string;
  ageTag: string;
  watchStyle: string;
  emotionalMessage: string;
  achievement: string;
  ctaLabel: string;
  recommendedSlug: string;
  image: string;
}

export const MILESTONE_STAGES: MilestoneStage[] = [
  {
    id: "college-life",
    stepNumber: "01",
    stage: "College Life",
    ageTag: "Age 18–21 · Campus Era",
    watchStyle: "Sporty Fastrack & Entry Originals",
    emotionalMessage:
      "Late-night exam prep, hostel chai, and spontaneous road trips. Your Fastrack or Sonata kept pace with every unfiltered campus memory.",
    achievement: "Building curiosity, friendships, and your first sense of independence.",
    ctaLabel: "Explore Entry Classics",
    recommendedSlug: "titan-karishma-slate-mesh",
    image: "/images/watch-karishma-mesh.jpg",
  },
  {
    id: "graduation",
    stepNumber: "02",
    stage: "Graduation",
    ageTag: "Age 21–22 · Convocation",
    watchStyle: "Refined Steel & Milestone Dress",
    emotionalMessage:
      "Tassel turned, degree in hand, and parents beaming from the auditorium rows. A chapter closes so a more intentional era can begin.",
    achievement: "Completing your degree and preparing to step into the professional world.",
    ctaLabel: "View Graduation Watches",
    recommendedSlug: "titan-neo-workwear-navy",
    image: "/images/watch-raga-gold.jpg",
  },
  {
    id: "first-interview",
    stepNumber: "03",
    stage: "First Interview",
    ageTag: "Age 22–23 · The Turning Point",
    watchStyle: "Minimalist Workwear & Clean Steel",
    emotionalMessage:
      "Pressed shirt, portfolio in hand, waiting outside the glass conference room. Every detail on your wrist signals calm readiness.",
    achievement: "Stepping into formal rooms with quiet self-assurance.",
    ctaLabel: "View Interview Watches",
    recommendedSlug: "titan-regalia-ivory-classic",
    image: "/images/watch-regalia-ivory.jpg",
  },
  {
    id: "first-job",
    stepNumber: "04",
    stage: "First Job",
    ageTag: "Age 23–25 · Onboarding",
    watchStyle: "Structured Corporate Analogue",
    emotionalMessage:
      "Your first access card, your first desk, and calendars filled with morning stand-ups. Your rhythm has evolved—your timepiece should too.",
    achievement: "Transforming classroom ambition into daily professional craft.",
    ctaLabel: "Discover Corporate Classics",
    recommendedSlug: "titan-neo-workwear-navy",
    image: "/images/story-evolution.jpg",
  },
  {
    id: "first-salary",
    stepNumber: "05",
    stage: "First Salary",
    ageTag: "Age 24–27 · Milestone Moment",
    watchStyle: "Premium Chronograph & Jewellery Timepieces",
    emotionalMessage:
      "That first salary SMS isn't just a number—it's proof you made it. Whether it's a watch for yourself or an upgrade gifted to your parents.",
    achievement: "Earning the freedom to honour your journey and those who backed it.",
    ctaLabel: "Shop First-Salary Icons",
    recommendedSlug: "titan-maritime-navigator-steel",
    image: "/images/gifting-box.jpg",
  },
  {
    id: "first-titan",
    stepNumber: "06",
    stage: "First Titan",
    ageTag: "Age 25–30 · The Upgrade Edit",
    watchStyle: "Titan Edge & Titan Automatic Heirloom",
    emotionalMessage:
      "Ultra-slim sapphire poise or exposed automatic craft. You didn't outgrow where you started—you evolved into who you always intended to be.",
    achievement: "Owning a signature Titan in the ₹5,000–₹25,000+ upgrade tier.",
    ctaLabel: "Explore Flagship Edge",
    recommendedSlug: "titan-edge-midnight-edition",
    image: "/images/hero-watch.jpg",
  },
];

export const CONTENT_PILLARS = [
  {
    id: "milestone-stories",
    number: "01",
    title: "Milestone Stories",
    description:
      "Before-and-after narrative arcs (first interview, first salary, convocation, first wedding invite) connecting Fastrack and Sonata roots to a grown-up Titan moment.",
    format: "15–30s Reels, YouTube Shorts & Carousels",
  },
  {
    id: "behind-the-dial",
    number: "02",
    title: "Behind the Dial",
    description:
      "Short horological craft proof highlighting Titan's in-house movement assembly, Edge ultra-slim architecture, and Stellar Wandering Hours (~18 months of engineering refinement).",
    format: "Macro Craft Reels & Interactive Dial Stories",
  },
  {
    id: "my-first-titan",
    number: "03",
    title: "#MyFirstTitan",
    description:
      "Community wrist-shot UGC prompt inviting young upgraders to share their first Titan milestone story alongside the hashtag #TheUpgradeEdit.",
    format: "Saturday UGC Wave & Creator Unboxing",
  },
  {
    id: "find-your-fit",
    number: "04",
    title: "Find Your Fit",
    description:
      "High-intent conversion posts linking social viewers directly to the interactive Watch Finder quiz, collection filters, and city store-visit booking.",
    format: "Sunday Conversion Posts & Story Link Stickers",
  },
];

export interface StoryboardScene {
  id: string;
  timeRange: string;
  startSec: number;
  endSec: number;
  title: string;
  visualDirection: string;
  voiceover: string;
  caption: string;
  moodBadge: string;
  image: string;
}

export const STORYBOARD_SCENES: StoryboardScene[] = [
  {
    id: "scene-1",
    timeRange: "0–4s",
    startSec: 0,
    endSec: 4,
    title: "College Life & Entry-Level Watch",
    visualDirection:
      "Warm morning sun over an Indian university quadrangle. Aarav (22) checks his sporty entry-level watch while packing textbooks and sketching notes on a stone bench.",
    voiceover: "“Every journey begins with a moment.”",
    caption: "0–4s · Campus mornings & the watch that started it all.",
    moodBadge: "Nostalgia · Fastrack Era",
    image: "/images/watch-karishma-mesh.jpg",
  },
  {
    id: "scene-2",
    timeRange: "4–8s",
    startSec: 4,
    endSec: 8,
    title: "Graduation & Transition",
    visualDirection:
      "Quick match-cut from a graduation convocation stole on a desk to Aarav hanging up college hoodies and steaming a tailored midnight-navy blazer.",
    voiceover: "“With every milestone, you become more.”",
    caption: "4–8s · Turning the tassel—leaving backpacks for tailored lapels.",
    moodBadge: "Graduation · Evolution",
    image: "/images/watch-regalia-ivory.jpg",
  },
  {
    id: "scene-3",
    timeRange: "8–12s",
    startSec: 8,
    endSec: 12,
    title: "The First Interview",
    visualDirection:
      "Close-up in an elevator mirror. Aarav straightens his collar, glances at his wrist before the conference doors slide open—recognising it's time for a refined upgrade.",
    voiceover: "“New rooms demand a quieter kind of confidence.”",
    caption: "8–12s · Moments before the door opens—time feels intentional.",
    moodBadge: "Anticipation · Ambition",
    image: "/images/story-evolution.jpg",
  },
  {
    id: "scene-4",
    timeRange: "12–16s",
    startSec: 12,
    endSec: 16,
    title: "First Salary Celebration",
    visualDirection:
      "Golden evening light in a warm Indian home. Aarav receives his first salary credit notification, smiles quietly, and walks into a flagship Titan World boutique.",
    voiceover: "“And when that first milestone lands—you honour every late night.”",
    caption: "12–16s · First salary earned. A promise kept to yourself.",
    moodBadge: "Pride · Celebration",
    image: "/images/gifting-box.jpg",
  },
  {
    id: "scene-5",
    timeRange: "16–21s",
    startSec: 16,
    endSec: 21,
    title: "Premium Analogue Watch Reveal",
    visualDirection:
      "Macro slow-motion sweep: a midnight-navy velvet box opens. Champagne-gold light glides across the ultra-slim sapphire bezel as Aarav clasps his first Titan onto his wrist.",
    voiceover: "“Every milestone deserves an upgrade.”",
    caption: "16–21s · The Upgrade Edit — #MyFirstTitan reveal.",
    moodBadge: "Prestige · Horology",
    image: "/images/hero-watch.jpg",
  },
  {
    id: "scene-6",
    timeRange: "21–25s",
    startSec: 21,
    endSec: 25,
    title: "Campaign Tagline & CTA",
    visualDirection:
      "Split editorial frame: Aarav stepping out into a sunlit corporate skyline with his Titan catching golden rim light. Fade to Midnight Navy card with gold typography.",
    voiceover: "“Your Journey. Your Upgrade. Your Titan.”",
    caption: "21–25s · Explore Your Next Titan.",
    moodBadge: "Brand Sign-off · CTA",
    image: "/images/craftsmanship-macro.jpg",
  },
];

export interface GiftingCategory {
  id: string;
  title: string;
  subtitle: string;
  emotionalHook: string;
  suggestedNote: string;
  recommendedSlugs: string[];
  image: string;
}

export const GIFTING_CATEGORIES: GiftingCategory[] = [
  {
    id: "graduation",
    title: "Graduation",
    subtitle: "Mark convocation day with a timeless transition piece",
    emotionalHook:
      "Celebrate years of academic dedication as graduates step from campus hallways into their professional future.",
    suggestedNote: "“For every exam, late night, and big dream ahead—wear your time proudly.”",
    recommendedSlugs: ["titan-neo-workwear-navy", "titan-raga-champagne-aura"],
    image: "/images/watch-regalia-ivory.jpg",
  },
  {
    id: "first-job",
    title: "First Job",
    subtitle: "Confidence for day one, stand-ups, and client rooms",
    emotionalHook:
      "Gift a structured corporate analogue watch that elevates tailored shirts and smart-casual office wear from day one.",
    suggestedNote: "“To new beginnings, bold rooms, and owning every hour of your career.”",
    recommendedSlugs: ["titan-karishma-slate-mesh", "titan-neo-workwear-navy"],
    image: "/images/story-evolution.jpg",
  },
  {
    id: "first-salary",
    title: "First Salary",
    subtitle: "Honour your breakthrough or thank the ones who stood by",
    emotionalHook:
      "Turn the thrill of your first paycheque into a lasting keepsake—for your own wrist or for your parents.",
    suggestedNote: "“For every quiet sacrifice that got me to my first salary.”",
    recommendedSlugs: ["titan-maritime-navigator-steel", "titan-raga-champagne-aura"],
    image: "/images/gifting-box.jpg",
  },
  {
    id: "promotion",
    title: "Promotion",
    subtitle: "Celebrate stepped-up responsibility and leadership",
    emotionalHook:
      "When the title elevates, mark the milestone with ultra-slim ceramic poise or open-heart automatic craft.",
    suggestedNote: "“Here’s to leading rooms and owning every hour ahead.”",
    recommendedSlugs: ["titan-edge-midnight-edition", "titan-mechanical-automata-skeleton"],
    image: "/images/hero-watch.jpg",
  },
  {
    id: "anniversary",
    title: "Anniversary",
    subtitle: "Time shared, remembered in brushed gold and ivory",
    emotionalHook:
      "Pair timeless Regalia Roman numerals with sculpted Raga gold links to honour chapters written together.",
    suggestedNote: "“To every minute we’ve kept, and every decade still to come.”",
    recommendedSlugs: ["titan-regalia-ivory-classic", "titan-raga-champagne-aura"],
    image: "/images/watch-raga-gold.jpg",
  },
  {
    id: "birthday",
    title: "Birthday",
    subtitle: "A thoughtful yearly signature beyond fleeting trends",
    emotionalHook:
      "Gift an everyday classic that stays on their wrist through meetings, travels, and quiet Sunday mornings.",
    suggestedNote: "“May every hour of this new year feel distinctly yours.”",
    recommendedSlugs: ["titan-karishma-slate-mesh", "titan-edge-midnight-edition"],
    image: "/images/watch-karishma-mesh.jpg",
  },
  {
    id: "professional-achievements",
    title: "Professional Achievements",
    subtitle: "CA Finals, MBA Convocation, First Venture, Patents",
    emotionalHook:
      "Some victories are deeply personal. Reward months of discipline with an heirloom automatic or flagship Edge timepiece.",
    suggestedNote: "“Proof that patience and persistence always keep time.”",
    recommendedSlugs: ["titan-edge-obsidian-gold", "titan-mechanical-automata-skeleton"],
    image: "/images/craftsmanship-macro.jpg",
  },
];

export interface SampleSocialPost {
  id: string;
  handle: string;
  city: string;
  milestone: string;
  pillar: string;
  caption: string;
  hashtags: string;
  image: string;
  formatLabel: string;
}

export const SAMPLE_UGC_POSTS: SampleSocialPost[] = [
  {
    id: "ugc-1",
    handle: "@conceptual_creator_arjun",
    city: "Ahmedabad",
    milestone: "First Job Upgrade",
    pillar: "Milestone Stories",
    caption:
      "Retired my battered college Fastrack into the memory drawer today. First consulting project calls for clean midnight navy steel.",
    hashtags: "#TheUpgradeEdit #MyFirstTitan",
    image: "/images/story-evolution.jpg",
    formatLabel: "Proposed UGC Concept · Carousel",
  },
  {
    id: "ugc-2",
    handle: "@conceptual_creator_meera",
    city: "Bengaluru",
    milestone: "First Salary Gift",
    pillar: "#MyFirstTitan",
    caption:
      "First salary credited at 11:04 AM. By 6 PM we were at Titan World picking a Raga Champagne piece for Maa.",
    hashtags: "#MyFirstTitan #TheUpgradeEdit",
    image: "/images/gifting-box.jpg",
    formatLabel: "Proposed UGC Concept · Reel Frame",
  },
  {
    id: "ugc-3",
    handle: "@conceptual_creator_rohan",
    city: "Mumbai",
    milestone: "Promotion Milestone",
    pillar: "Behind the Dial",
    caption:
      "From campus hostels to leading client pitches—an ultra-slim Edge silhouette feels like quiet progress on the wrist.",
    hashtags: "#TheUpgradeEdit #MyFirstTitan",
    image: "/images/watch-edge-midnight.jpg",
    formatLabel: "Proposed UGC Concept · Story",
  },
  {
    id: "ugc-4",
    handle: "@conceptual_creator_ananya",
    city: "Gandhinagar",
    milestone: "MBA Graduation",
    pillar: "Find Your Fit",
    caption:
      "Two years of case studies, internships, and sleepless nights wrapped in warm ivory and gold. Ready for Chapter Two.",
    hashtags: "#MyFirstTitan #YourNextTitan",
    image: "/images/watch-regalia-ivory.jpg",
    formatLabel: "Proposed UGC Concept · Post",
  },
];

export const WEEKLY_CONTENT_CALENDAR = [
  { day: "Monday", pillar: "Behind the Dial", format: "Instagram Reel", focus: "Macro craft: Edge slimness & Stellar Wandering Hours engineering" },
  { day: "Tuesday", pillar: "Milestone Stories", format: "Instagram Story Poll", focus: "Interactive poll: 'Still wearing your college watch to work?'" },
  { day: "Wednesday", pillar: "Milestone Stories", format: "YouTube Short", focus: "25s before-and-after graduation-to-first-job emotional cutdown" },
  { day: "Thursday", pillar: "Find Your Fit", format: "Product Carousel", focus: "₹5,000–₹25,000+ upgrade pairings across Edge, Neo, Automatic & Raga" },
  { day: "Friday", pillar: "Milestone Stories", format: "Creator Reel", focus: "Tier 1–3 young professionals unpacking their career milestone" },
  { day: "Saturday", pillar: "#MyFirstTitan", format: "UGC Challenge Wave", focus: "Community wrist-shot prompt celebrating first-salary purchases" },
  { day: "Sunday", pillar: "Find Your Fit", format: "Conversion Post", focus: "Direct link to Watch Finder Quiz & city Store Visit Booking" },
];

export const CREATOR_TIERS = [
  {
    tier: "Tier 1 · Macro Storytellers",
    profile: "Career coaches, finance creators & young metro voices",
    role: "Anchor hero 25s milestone films and drive high-reach awareness across metros.",
  },
  {
    tier: "Tier 2 · Mid-Tier Lifestyle",
    profile: "Design, corporate fashion & regional Tier-2/3 creators (Hindi + regional subtitles)",
    role: "Demonstrate watch styling for interviews, office wear, and parent gifting.",
  },
  {
    tier: "Tier 3 · Campus & Micro UGC",
    profile: "Recent graduates, MBA/CA qualifiers & #MyFirstTitan community",
    role: "Authentic unscripted wrist shots powering peer trust at low incremental cost.",
  },
];

export const VERIFIED_TITAN_CONTEXT = [
  { label: "Standalone Total Income (FY25–26)", value: "₹78,089 Cr", note: "Crossed ₹75,000 Cr milestone (Annual Report 2025–26)" },
  { label: "Watches Division Income (FY25–26)", value: "₹5,267 Cr", note: "+14.5% YoY; Q2 FY27 watches grew ~30% YoY" },
  { label: "Omni Sales Growth (FY25–26)", value: "~₹15,000 Cr", note: ">50% growth; 25–30% digitally assisted walk-ins" },
  { label: "Encircle Loyalty Base", value: "~49M Members", note: "First-party CRM asset across 3,603 stores & 440+ towns" },
];

export const STRATEGIC_ALTERNATIVES = [
  {
    option: "Option A: Creator-Led 'Upgrade Edit'",
    scope: "Instagram Reels & YouTube Shorts guiding 23–30 Fastrack/Sonata buyers into Titan ₹5K–₹25K+ analogue watches + store booking",
    budget: "₹2.0–2.5 Cr (Pilot: ₹2.4 Cr)",
    weightedScore: 4.15,
    recommended: true,
    rationale: "Best strategic fit with analogue premiumisation (+30s% Q2 FY27 growth) & Fastrack youth funnel.",
  },
  {
    option: "Option B: Performance & Omni Push",
    scope: "Heavy shift into search, marketplace, quick-commerce, and hyperlocal store-linked conversion ads",
    budget: "₹3.0–4.0 Cr",
    weightedScore: 4.00,
    recommended: false,
    rationale: "Strong short-term measurability (incorporated as conversion layer inside Option A), weaker brand storytelling.",
  },
  {
    option: "Option C: 'Trust Studio' for Tanishq",
    scope: "Regional-language explainers on gold purity, diamonds, and Gold Exchange transparency",
    budget: "₹1.5–2.0 Cr",
    weightedScore: 3.65,
    recommended: false,
    rationale: "Supports contested jewellery exchange, but misses the urgent watch analogue upgrade opportunity.",
  },
];

// Exact Table 12 Budget Allocation from Titan_DSMM_Revised_Report.docx
export const BUDGET_ALLOCATION = [
  {
    name: "Paid media (Instagram, YouTube)",
    amountLakh: 96,
    percentage: 40,
    color: "#D4B478",
    note: "Reels and Shorts, retargeting, look-alike audiences",
  },
  {
    name: "Creators and UGC incentives",
    amountLakh: 72,
    percentage: 30,
    color: "#E8D5B0",
    note: "Three creator tiers and #MyFirstTitan challenge rewards",
  },
  {
    name: "Content production",
    amountLakh: 36,
    percentage: 15,
    color: "#B9BEC5",
    note: "Hero film cut-downs, Behind the Dial craft videos, subtitling",
  },
  {
    name: "Conversion enablers & local activations",
    amountLakh: 24,
    percentage: 10,
    color: "#6C839E",
    note: "Store-visit booking, store-linked ads, in-store signage",
  },
  {
    name: "Analytics, social listening & contingency",
    amountLakh: 12,
    percentage: 5,
    color: "#364E6B",
    note: "Attribution tools, daily monitoring, escalation reserve",
  },
];

export const FUNNEL_STAGES = [
  { stage: "Attention · Reach & Views", illustrativeCount: "Phase 1 Baseline", rate: "Top of Funnel", description: "Unique 23–30 urban & Tier-2 upgraders reached via Instagram Reels & YouTube Shorts" },
  { stage: "Engagement · Saves & Shares", illustrativeCount: "≥ 1.5% ER", rate: "vs. IRTH 1.44%", description: "Reel interactions, saves, and #MyFirstTitan shares per 1,000 reach" },
  { stage: "Intent · Link Clicks", illustrativeCount: "Baseline + Lift", rate: "CTR Tracked", description: "Tagged UTM clicks from Find Your Fit posts to campaign landing & Watch Finder" },
  { stage: "Discovery · Quiz & Compare", illustrativeCount: "Interactive", rate: "Prototype Hub", description: "Personalised Watch Finder completions, specs zoom, and 3-watch comparisons" },
  { stage: "O2O · Store Bookings", illustrativeCount: "25–30% Ref.", rate: "Digitally Assisted", description: "Scheduled city boutique try-ons echoing Titan's 25–30% digitally assisted walk-ins" },
  { stage: "Sales · Attributed Purchases", illustrativeCount: "CPA ≤ 5–6% AOV", rate: "Guardrail", description: "Deduplicated online and booked-store purchases vs. non-exposed control group" },
  { stage: "Loyalty & Advocacy", illustrativeCount: "NPS ≥ 86", rate: "Titan World Ref.", description: "12-month repeat/gifting LTV & #MyFirstTitan customer advocacy" },
];

// Exact Table 13 KPI Dashboard from Titan_DSMM_Revised_Report.docx
export const KPI_FRAMEWORK = [
  { metric: "Unique Reach", category: "Attention", targetIllustrative: "Set after Phase 1 baseline", measurement: "Unique users reached in target metros & Tier-2 cities (Weekly)" },
  { metric: "Engagement Rate", category: "Attention", targetIllustrative: "≥ 1.5% (Ref: IRTH 1.44%)", measurement: "Interactions / reach on Instagram (Weekly)" },
  { metric: "Saves & Shares / 1,000 Reach", category: "Attention", targetIllustrative: "Improve on Phase 1 baseline", measurement: "Content value & gifting intent indicator (Weekly)" },
  { metric: "Click-Through Rate (CTR)", category: "Intent", targetIllustrative: "Set after Phase 1 baseline", measurement: "Clicks to product page / impressions (Weekly)" },
  { metric: "Store-Visit Bookings", category: "Intent", targetIllustrative: "Ref: 25–30% walk-ins share", measurement: "Bookings via campaign links & store share (Weekly)" },
  { metric: "Cost per Attributed Purchase (CPA)", category: "Sales", targetIllustrative: "≤ 5–6% of Avg. Order Value", measurement: "(Paid media + creator cost) / attributed purchases (Fortnightly)" },
  { metric: "Booking-to-Purchase Conversion", category: "Sales", targetIllustrative: "Improve on Phase 1 baseline", measurement: "Attributed store purchases / bookings (Fortnightly)" },
  { metric: "Cross-Brand Uplift", category: "Loyalty", targetIllustrative: "Positive significant uplift", measurement: "Titan purchase rate among exposed Fastrack/Sonata vs. control" },
  { metric: "Customer Lifetime Value (LTV)", category: "Loyalty", targetIllustrative: "Compare vs. non-campaign buyers", measurement: "12-month repeat and milestone gifting purchases (Quarterly)" },
  { metric: "NPS of Campaign Buyers", category: "Advocacy", targetIllustrative: "≥ 86 (Titan World benchmark)", measurement: "Post-purchase Net Promoter survey (Monthly)" },
  { metric: "Sentiment & Response Time", category: "Brand Safety", targetIllustrative: "≥ 85% pos/neutral · ≤ 2h SLA", measurement: "Daily social listening & escalation protocol (Daily)" },
];

export const IMPLEMENTATION_ROADMAP = [
  {
    phase: "Phase 0: Preparation",
    timing: "Two weeks before pilot (Late Dec 2026)",
    startWeek: 0,
    durationWeeks: 2,
    totalSpan: 16,
    deliverables: [
      "Record baseline KPIs & confirm Encircle CRM consent audit",
      "Shortlist 3 creator tiers & brief factual craft guidelines",
      "Set up social-listening & 2-hour escalation protocol",
    ],
  },
  {
    phase: "Phase 1: A/B Testing",
    timing: "Weeks 1–3 (Jan 2027)",
    startWeek: 2,
    durationWeeks: 3,
    totalSpan: 16,
    deliverables: [
      "Test 3 hooks (Milestone, Behind the Dial, UGC) across 2 audiences",
      "Test weekday evenings (7–10 pm IST), weekend mid-mornings & 3rd slot",
      "Lock winning hook & window with statistical confidence",
    ],
  },
  {
    phase: "Phase 2: Campaign Launch",
    timing: "Weeks 4–8 (Late Jan – Feb 2027)",
    startWeek: 5,
    durationWeeks: 5,
    totalSpan: 16,
    deliverables: [
      "Roll out hero Reels & YouTube Shorts; activate 3 creator tiers",
      "Open #MyFirstTitan UGC challenge across metros & Tier-2 cities",
      "Enable Meta retargeting & verify city store booking flow",
    ],
  },
  {
    phase: "Phase 3: Optimisation",
    timing: "Weeks 9–12 (Mar 2027)",
    startWeek: 10,
    durationWeeks: 4,
    totalSpan: 16,
    deliverables: [
      "Reallocate budget to top-converting creatives & cities",
      "Refresh creatives to prevent wear-out & add gifting variants",
      "Maintain CPA within ≤ 5–6% of average order value guardrail",
    ],
  },
  {
    phase: "Phase 4: Review & Scale Decision",
    timing: "Weeks 13–14 (Late Mar 2027)",
    startWeek: 14,
    durationWeeks: 2,
    totalSpan: 16,
    deliverables: [
      "Compare exposed vs. control cohorts for true incremental lift",
      "Audit Fastrack/Sonata cross-brand value uplift",
      "Deliver scale-or-stop recommendation & documented playbook",
    ],
  },
];

export const PLATFORM_STRATEGIES = [
  {
    platform: "Instagram Reels (Hero)",
    role: "Primary Discovery & Emotion",
    format: "15–30s vertical milestone & Behind the Dial films (Hindi/English + regional subs)",
    objective: "Reach 23–30 upgraders during 7–10 pm IST & weekend windows",
  },
  {
    platform: "YouTube Shorts",
    role: "Incremental Reach & Sound-On Craft",
    format: "25s hero cutdowns & mechanical storytelling",
    objective: "Capture Tier-2/3/4 graduate growth highlighted in Titan AR 2026",
  },
  {
    platform: "Instagram Stories & Polls",
    role: "Interactive Consideration",
    format: "Tuesday polls + Quiz & Find Your Fit link stickers",
    objective: "Bridge passive viewers into personalised watch discovery",
  },
  {
    platform: "Three-Tier Creators",
    role: "Relatable Social Proof",
    format: "Macro career voices, mid-tier stylists & campus micro-creators",
    objective: "Normalise Titan as the natural post-Fastrack career milestone",
  },
  {
    platform: "#MyFirstTitan UGC",
    role: "Community Advocacy",
    format: "Saturday wrist-shot challenge & first-salary unboxing",
    objective: "Generate low-cost peer influence and authentic testimonials",
  },
  {
    platform: "Meta Retargeting & Look-Alikes",
    role: "Mid-Funnel Recovery",
    format: "Consent-seeded Encircle CRM look-alikes & quiz-finisher reminders",
    objective: "Lift store-visit booking intent without inflating CPA",
  },
  {
    platform: "Website Conversion Hub",
    role: "Interactive Flagship Experience",
    format: "6-stage Milestone Journey + Watch Finder Quiz + 3-Watch Compare",
    objective: "Shortlist specific Titan Edge/Automatic/Neo/Raga/Maritime models",
  },
  {
    platform: "Marketplaces & Search (Test Option)",
    role: "High-Intent Capture",
    format: "Explicit test reallocation option alongside Titan own website",
    objective: "Capture active gifting & formal watch searches",
  },
  {
    platform: "Titan World & Helios Integration",
    role: "Omnichannel Closing",
    format: "Simulated city store-visit booking & endless-aisle support",
    objective: "Build on Titan's 25–30% digitally assisted walk-in engine",
  },
];

// Exact Section 5.6 Risks and Governance from Titan_DSMM_Revised_Report.docx
export const RISK_MANAGEMENT = [
  {
    risk: "Reputation & Social-Listening Risk",
    impact: "High",
    mitigation: "Informed by the 2020 Tanishq Ekatvam backlash: pre-clear sensitive scripts, monitor mentions daily, target ≥85% positive/neutral sentiment, and enforce a 2-hour escalation SLA.",
  },
  {
    risk: "Creator Authenticity & Disclosure",
    impact: "High",
    mitigation: "Select creators genuinely aligned with career-upgrade personas, brief strictly on factual watch claims, and mandate transparent paid-partnership disclosure.",
  },
  {
    risk: "Data Privacy & Encircle Consent",
    impact: "High",
    mitigation: "Use Titan's ~49M Encircle CRM base for look-alikes or retargeting only with documented user consent; prototype collects zero external PII.",
  },
  {
    risk: "Fastrack-to-Titan Cannibalisation",
    impact: "High",
    mitigation: "Both brands sit within Titan Company; track portfolio-level value per customer and use control groups to ensure upgrades increase net ticket size (₹5K–₹25K+).",
  },
  {
    risk: "Category Softness in Smartwatches",
    impact: "Medium",
    mitigation: "With IDC reporting -17.6% smartwatch shipments in 2025 and Titan smartwatch volume -14% in Q4 2025, lead strictly with high-growth analogue watches.",
  },
  {
    risk: "Attribution & Online–Offline Deduplication",
    impact: "Medium",
    mitigation: "Enforce UTM-tagged campaign links, unique store-visit booking codes, and exposed-vs-control comparisons with deduplicated event measurement.",
  },
  {
    risk: "Creative Wear-Out & Festive Ad Crowding",
    impact: "Medium",
    mitigation: "Launch outside the Aug–Dec jewellery peak (Jan 2027) and rotate Milestone, Craft, and UGC hooks during Weeks 9–12.",
  },
  {
    risk: "Audit & Live Benchmark Gaps",
    impact: "Low",
    mitigation: "Calibrate all Phase 2–4 targets against Phase 1 live baselines and complete Appendix A dated social/website screenshots before final rollout.",
  },
];

export const DEMONSTRATION_STORES_BY_CITY: Record<string, string[]> = {
  Ahmedabad: [
    "Titan World — CG Road Flagship (Demo Store)",
    "Titan World — AlphaOne Mall, Vastrapur (Demo Store)",
    "Helios Watch Store — Sindhu Bhavan Road (Demo Store)",
  ],
  Gandhinagar: [
    "Titan World — Sector 11, Gandhinagar (Demo Store)",
    "Titan World — Infocity / Kudasan Road (Demo Store)",
  ],
  Mumbai: [
    "Titan World — Linking Road, Bandra (Demo Store)",
    "Titan World — Phoenix Palladium, Lower Parel (Demo Store)",
    "Helios Watch Store — Colaba Causeway (Demo Store)",
  ],
  "Delhi NCR": [
    "Titan World — Connaught Place, New Delhi (Demo Store)",
    "Titan World — Select Citywalk, Saket (Demo Store)",
    "Helios Watch Store — CyberHub, Gurugram (Demo Store)",
  ],
  Bengaluru: [
    "Titan World — Brigade Road Flagship (Demo Store)",
    "Titan World — Indiranagar 100 Feet Road (Demo Store)",
    "Helios Watch Store — UB City (Demo Store)",
  ],
  Pune: [
    "Titan World — JM Road, Pune (Demo Store)",
    "Helios Watch Store — Phoenix Marketcity, Viman Nagar (Demo Store)",
  ],
  Hyderabad: [
    "Titan World — Jubilee Hills, Road No. 36 (Demo Store)",
    "Helios Watch Store — Banjara Hills (Demo Store)",
  ],
  Chennai: [
    "Titan World — T. Nagar, Usman Road (Demo Store)",
    "Helios Watch Store — Express Avenue (Demo Store)",
  ],
  Kolkata: [
    "Titan World — Park Street (Demo Store)",
    "Helios Watch Store — South City Mall (Demo Store)",
  ],
  Surat: [
    "Titan World — VR Mall, Dumas Road (Demo Store)",
    "Titan World — Ghod Dod Road (Demo Store)",
  ],
};

export const ACADEMIC_INFO = {
  reportTitle:
    "TITAN COMPANY LIMITED: BUILDING TRUST, YOUTH CULTURE AND OMNICHANNEL GROWTH THROUGH DIGITAL AND SOCIAL MEDIA MARKETING",
  subject: "Digital and Social Media Marketing",
  subjectCode: "MB03092171",
  programme: "MBA-II | Semester III",
  batch: "2025–27 | Academic Year 2026–27",
  submissionDate: "12/12/2026",
  institute:
    "Shri Jairambhai Patel Institute of Business Management and Computer Applications, NICM Group of Institutions, Gandhinagar",
  faculty: "Dr. Krunal Joshi",
  members: ["Aaditya Pancholi", "Maulik Padia", "Vidhi Patel"],
  sourceDocumentsUsed: [
    "Titan_DSMM_Revised_Report.docx (Primary Source — Objectives, Strategy, Budget, Roadmap, KPIs & References)",
    "PROJECT WORK GUIDELINES - DSMM.pdf (MBA-II Semester III Rubrics & Evaluation Criteria)",
    "Titan Dsmm Case Study.docx & The Upgrade Edit Titan Digital Marketing Proposal.pdf (Supporting Reference)",
  ],
  keyReferences: [
    "Titan Company Limited (2026a) — 42nd Annual Report 2025–26: Fuelled by ideas, scaling frontiers",
    "Titan Company Limited (2025) — Annual Report 2024–25 (Digitally assisted walk-ins & endless-aisle data)",
    "BW Marketing World (Oct 2026) — Titan consumer businesses grow 25% in Q2, watches lead (~30%)",
    "IDC (2026a, 2026b) & Counterpoint Research (Apr 2026) — India smartwatch market contraction vs. analogue premiumisation",
    "Exchange4media (2025) & TAM Media Research — Festive jewellery television & digital ad volume benchmarks",
    "Campaign India Team (2025) & Sambamurthy (2025) — Titan Eye+ 'Eye Test Menu' Cannes Lions & Spikes Asia Grand Prix",
    "VMPL / Business Standard (Jul 2026) — Fastrack Gelato Maxxing youth culture activation",
  ],
};

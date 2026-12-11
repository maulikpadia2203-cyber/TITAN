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
    watchStyle: "Sporty Fastrack & Campus Originals",
    emotionalMessage:
      "Late-night exam prep, hostel chai, and spontaneous road trips. Your Fastrack or Sonata kept pace with every unfiltered memory.",
    achievement: "Building curiosity, friendships, and your first sense of independence.",
    ctaLabel: "Explore Entry Classics",
    recommendedSlug: "titan-karishma-slate-mesh",
    image: "/images/watch-karishma-mesh.jpg",
  },
  {
    id: "first-interview",
    stepNumber: "02",
    stage: "First Interview",
    ageTag: "Age 22–23 · The Turning Point",
    watchStyle: "Minimalist Workwear & Clean Steel",
    emotionalMessage:
      "Pressed shirt, portfolio in hand, waiting outside the glass conference room. Suddenly, every detail on your wrist tells them you're ready.",
    achievement: "Stepping into formal rooms with quiet self-assurance.",
    ctaLabel: "View Interview Watches",
    recommendedSlug: "titan-regalia-ivory-classic",
    image: "/images/watch-regalia-ivory.jpg",
  },
  {
    id: "first-job",
    stepNumber: "03",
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
    stepNumber: "04",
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
    stepNumber: "05",
    stage: "First Titan",
    ageTag: "Age 25–30 · The Upgrade Edit",
    watchStyle: "Titan Edge & Mechanical Heirloom",
    emotionalMessage:
      "Ultra-slim sapphire poise or exposed mechanical craft. You didn't outgrow where you started—you evolved into who you always intended to be.",
    achievement: "Owning a signature Titan that marks every chapter ahead.",
    ctaLabel: "Explore Flagship Edge",
    recommendedSlug: "titan-edge-midnight-edition",
    image: "/images/hero-watch.jpg",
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
    title: "College Life & The Campus Watch",
    visualDirection:
      "Warm morning sun over an Indian university quadrangle. Aarav (22) checks his worn campus watch while packing textbooks and sketching notes on a stone bench.",
    voiceover: "“It started with late lectures, big dreams, and a watch built for chaos.”",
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
      "Quick match-cut from a folded graduation stole on a bed to Aarav hanging up college hoodies and steaming a tailored midnight-navy blazer.",
    voiceover: "“Four years flew by. Overnight, the campus chapters closed.”",
    caption: "4–8s · Turning the tassel—leaving backpacks for tailored lapels.",
    moodBadge: "Transition · Evolution",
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
    caption: "8–12s · Moments before the door opens—time feels heavier.",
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
      "Golden evening light in a warm Indian living room. Aarav receives his first salary credit notification, smiles quietly, and walks past an iconic Titan boutique display.",
    voiceover: "“And when that first milestone lands—you remember every late night.”",
    caption: "12–16s · First salary earned. A promise kept to yourself.",
    moodBadge: "Pride · Celebration",
    image: "/images/gifting-box.jpg",
  },
  {
    id: "scene-5",
    timeRange: "16–21s",
    startSec: 16,
    endSec: 21,
    title: "The Premium Titan Reveal",
    visualDirection:
      "Macro slow-motion sweep: a midnight-navy velvet box opens. Champagne-gold light glides across the ultra-slim Titan Edge sapphire bezel as Aarav clasps it onto his wrist.",
    voiceover: "“Every milestone deserves an upgrade.”",
    caption: "16–21s · The Upgrade Edit — Titan Edge Midnight reveal.",
    moodBadge: "Prestige · Horology",
    image: "/images/hero-watch.jpg",
  },
  {
    id: "scene-6",
    timeRange: "21–25s",
    startSec: 21,
    endSec: 25,
    title: "Campaign Signature & CTA",
    visualDirection:
      "Split editorial frame: Aarav stepping out into a sunlit corporate skyline with his Titan catching golden rim light. Fade to Midnight Navy card with gold typography.",
    voiceover: "“Your Journey. Your Upgrade. Your Titan.”",
    caption: "21–25s · YOUR TIME. YOUR EVOLUTION. Find your next Titan.",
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
      "When the title changes, mark the elevation with ultra-slim ceramic poise or open-heart mechanical precision.",
    suggestedNote: "“Here’s to leading rooms and owning every hour ahead.”",
    recommendedSlugs: ["titan-edge-midnight-edition", "titan-mechanical-automata-skeleton"],
    image: "/images/hero-watch.jpg",
  },
  {
    id: "birthday",
    title: "Birthday",
    subtitle: "A thoughtful yearly signature beyond fleeting trends",
    emotionalHook:
      "Gift an everyday classic that stays on their wrist through meetings, travels, and quiet Sunday mornings.",
    suggestedNote: "“May every hour of this new year feel distinctly yours.”",
    recommendedSlugs: ["titan-karishma-slate-mesh", "titan-neo-workwear-navy"],
    image: "/images/watch-karishma-mesh.jpg",
  },
  {
    id: "anniversary",
    title: "Anniversary",
    subtitle: "Time shared, remembered in brushed gold and ivory",
    emotionalHook:
      "Pair timeless Regalia Roman numerals with sculpted Raga gold links to honour chapters written together.",
    suggestedNote: "“To every minute we’ve kept, and every decade still to come.”",
    recommendedSlugs: ["titan-regalia-ivory-classic", "titan-raga-champagne-aura"],
    image: "/images/watch-regalia-ivory.jpg",
  },
  {
    id: "wedding",
    title: "Wedding",
    subtitle: "Heirloom-grade silhouettes for auspicious beginnings",
    emotionalHook:
      "Refined wedding trousseau watches combining traditional warmth with modern Indian tailoring.",
    suggestedNote: "“Wishing you timeless harmony from this auspicious day forward.”",
    recommendedSlugs: ["titan-mechanical-automata-skeleton", "titan-raga-champagne-aura"],
    image: "/images/watch-raga-gold.jpg",
  },
  {
    id: "personal-achievement",
    title: "Personal Achievement",
    subtitle: "CA Finals, MBA Convocation, First Venture, Marathon",
    emotionalHook:
      "Some victories are deeply personal. Reward months of discipline with a timepiece you earned on your own terms.",
    suggestedNote: "“Proof that patience and persistence always keep time.”",
    recommendedSlugs: ["titan-edge-obsidian-gold", "titan-edge-midnight-edition"],
    image: "/images/craftsmanship-macro.jpg",
  },
];

export interface SampleSocialPost {
  id: string;
  handle: string;
  city: string;
  milestone: string;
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
    caption:
      "Retired my battered college Fastrack into the memory drawer today. First consulting project calls for clean slate steel. #TheUpgradeEdit",
    hashtags: "#TheUpgradeEdit #YourNextTitan",
    image: "/images/story-evolution.jpg",
    formatLabel: "Proposed UGC Concept · Carousel",
  },
  {
    id: "ugc-2",
    handle: "@conceptual_creator_meera",
    city: "Bengaluru",
    milestone: "First Salary Gift",
    caption:
      "First salary credited at 11:04 AM. By 6 PM we were at Titan World picking a Raga Champagne piece for Maa. #YourNextTitan",
    hashtags: "#TheUpgradeEdit #YourNextTitan",
    image: "/images/gifting-box.jpg",
    formatLabel: "Proposed UGC Concept · Reel Frame",
  },
  {
    id: "ugc-3",
    handle: "@conceptual_creator_rohan",
    city: "Mumbai",
    milestone: "Promotion Milestone",
    caption:
      "From campus hostels to leading client pitches—an ultra-slim Edge silhouette feels like quiet progress on the wrist.",
    hashtags: "#TheUpgradeEdit #EvolutionOfTime",
    image: "/images/watch-edge-midnight.jpg",
    formatLabel: "Proposed UGC Concept · Story",
  },
  {
    id: "ugc-4",
    handle: "@conceptual_creator_ananya",
    city: "Delhi NCR",
    milestone: "MBA Convocation",
    caption:
      "Two years of case studies, internships, and sleepless nights wrapped in warm ivory and gold. Ready for Chapter Two.",
    hashtags: "#TheUpgradeEdit #YourNextTitan",
    image: "/images/watch-regalia-ivory.jpg",
    formatLabel: "Proposed UGC Concept · Post",
  },
];

export const BUDGET_ALLOCATION = [
  {
    name: "Paid Advertising",
    amountLakh: 96,
    percentage: 40,
    color: "#D4B478",
    note: "Meta Reels/Stories & Google Search intent capture",
  },
  {
    name: "Creators & UGC",
    amountLakh: 72,
    percentage: 30,
    color: "#E8D5B0",
    note: "Young-professional & lifestyle milestone storytellers",
  },
  {
    name: "Content Production",
    amountLakh: 36,
    percentage: 15,
    color: "#B9BEC5",
    note: "25s Hero film, Reels cutdowns, macro studio photography",
  },
  {
    name: "Store Activations",
    amountLakh: 24,
    percentage: 10,
    color: "#6C839E",
    note: "Titan World in-store 'Upgrade Edit' gifting corners",
  },
  {
    name: "Analytics & Monitoring",
    amountLakh: 12,
    percentage: 5,
    color: "#364E6B",
    note: "UTM attribution, brand-lift polls, funnel reporting",
  },
];

export const FUNNEL_STAGES = [
  { stage: "Reach", illustrativeCount: "8.5M", rate: "100%", description: "Unique 18–30 urban professionals & gift buyers reached" },
  { stage: "Engagement", illustrativeCount: "425K", rate: "5.0%", description: "Reel saves, shares, comments & story poll interactions" },
  { stage: "Clicks", illustrativeCount: "148K", rate: "1.74%", description: "Outbound swipe-ups & Search ad clicks to campaign landing" },
  { stage: "Website Visits", illustrativeCount: "126K", rate: "85% landing", description: "Interactive Milestone Dial & Watch Finder quiz sessions" },
  { stage: "Store Bookings", illustrativeCount: "6,300", rate: "5.0% of visits", description: "Scheduled boutique try-ons & gift consultations" },
  { stage: "Purchases", illustrativeCount: "2,205", rate: "35% booking conv.", description: "Attributed upgrades via store booking & online discovery" },
  { stage: "Loyalty", illustrativeCount: "1,100+", rate: "50% repeat/advocacy", description: "Encircle enrolment, gifting referrals & #TheUpgradeEdit UGC" },
];

export const KPI_FRAMEWORK = [
  { metric: "Unique Reach", category: "Awareness", targetIllustrative: "8.5M+", measurement: "Meta & YouTube de-duplicated reach" },
  { metric: "Impressions", category: "Awareness", targetIllustrative: "22M+", measurement: "Cross-platform paid + creator delivery" },
  { metric: "Engagement Rate", category: "Engagement", targetIllustrative: "4.5% – 6.0%", measurement: "(Likes + Comments + Shares + Saves) / Reach" },
  { metric: "Saves & Shares", category: "Engagement", targetIllustrative: "95K+", measurement: "High-intent gifting & upgrade bookmarking" },
  { metric: "Click-Through Rate (CTR)", category: "Traffic", targetIllustrative: "1.6% – 2.2%", measurement: "Outbound clicks / paid impressions" },
  { metric: "Website Visits", category: "Traffic", targetIllustrative: "125K+", measurement: "UTM-tagged campaign landing sessions" },
  { metric: "Store Bookings", category: "Conversion", targetIllustrative: "6,000+", measurement: "Completed appointment submissions" },
  { metric: "Cost per Attributed Purchase", category: "Efficiency", targetIllustrative: "Illustrative target benchmark", measurement: "Campaign spend / attributed conversions" },
  { metric: "Booking-to-Purchase Conversion", category: "Conversion", targetIllustrative: "30% – 38%", measurement: "In-store redemption of booked visit codes" },
  { metric: "Cross-Brand Purchase Uplift", category: "Upgrade Strategy", targetIllustrative: "+12% – 18% lift", measurement: "Fastrack/Sonata CRM cohort upgrading to Titan" },
  { metric: "Customer Lifetime Value (CLV)", category: "Retention", targetIllustrative: "Long-term horizon", measurement: "Repeat watch & gifting spend across 3–5 years" },
  { metric: "Customer Advocacy", category: "Loyalty", targetIllustrative: "15K+ UGC mentions", measurement: "#TheUpgradeEdit posts & Net Promoter sentiment" },
];

export const IMPLEMENTATION_ROADMAP = [
  {
    phase: "Phase 0: Preparation",
    timing: "Two weeks before launch (Late Dec 2026)",
    startWeek: 0,
    durationWeeks: 2,
    totalSpan: 16,
    deliverables: [
      "Finalise hero storyboard & creator briefs",
      "Configure UTM taxonomy & local booking QA",
      "Brief flagship Titan World retail teams",
    ],
  },
  {
    phase: "Phase 1: A/B Testing",
    timing: "Weeks 1–3 (Jan 2027)",
    startWeek: 2,
    durationWeeks: 3,
    totalSpan: 16,
    deliverables: [
      "Test emotional 'First Salary' vs. 'First Interview' hooks",
      "Compare quiz CTA vs. collection carousel CTR",
      "Validate early booking drop-off rates",
    ],
  },
  {
    phase: "Phase 2: Campaign Launch",
    timing: "Weeks 4–8 (Late Jan – Feb 2027)",
    startWeek: 5,
    durationWeeks: 5,
    totalSpan: 16,
    deliverables: [
      "Full 25s hero film rollout across Reels & Shorts",
      "Creator milestone storytelling wave + #TheUpgradeEdit prompt",
      "In-store Upgrade Edit consultation corners live",
    ],
  },
  {
    phase: "Phase 3: Optimisation",
    timing: "Weeks 9–12 (Mar 2027)",
    startWeek: 10,
    durationWeeks: 4,
    totalSpan: 16,
    deliverables: [
      "Shift paid budget toward highest booking-converting creatives",
      "Deploy Meta retargeting to quiz-completers & wishlist savers",
      "Rotate gifting messaging for appraisal & spring wedding windows",
    ],
  },
  {
    phase: "Phase 4: Review & Scale Decision",
    timing: "Weeks 13–14 (Late Mar 2027)",
    startWeek: 14,
    durationWeeks: 2,
    totalSpan: 16,
    deliverables: [
      "Audit Fastrack/Sonata-to-Titan cohort uplift",
      "Evaluate store booking redemption & cost per purchase",
      "Document playbook for festive & graduation seasonal waves",
    ],
  },
];

export const PLATFORM_STRATEGIES = [
  {
    platform: "Instagram Reels",
    role: "Primary Discovery & Emotion",
    format: "15s–25s vertical milestone transformations",
    objective: "Reach 23–30 young professionals & spark nostalgia",
  },
  {
    platform: "Instagram Stories",
    role: "Interactive Consideration",
    format: "Polls ('Still wearing your college watch?') + Quiz link stickers",
    objective: "Drive direct traffic to Find Your Next Titan",
  },
  {
    platform: "YouTube Shorts",
    role: "Incremental Reach & Sound-On Storytelling",
    format: "25s cutdowns + wrist-check transition edits",
    objective: "Capture Tier-1 & Tier-2 graduate audiences",
  },
  {
    platform: "Creator Collaborations",
    role: "Relatable Social Proof",
    format: "Career coaches, finance creators & young lifestyle voices",
    objective: "Normalise Titan as the quintessential career milestone symbol",
  },
  {
    platform: "UGC Campaigns",
    role: "Community Advocacy",
    format: "#TheUpgradeEdit & #YourNextTitan milestone unboxing prompts",
    objective: "Turn first-salary pride into organic peer influence",
  },
  {
    platform: "Proposed Google Search Ads",
    role: "High-Intent Capture",
    format: "Keywords: 'best formal watch India', 'first salary gift watch'",
    objective: "Convert active gifting & upgrade searches",
  },
  {
    platform: "Proposed Meta Retargeting",
    role: "Mid-Funnel Recovery",
    format: "Dynamic reminders to quiz finishers & wishlist viewers",
    objective: "Convert consideration into Store Visit bookings",
  },
  {
    platform: "Website Conversion",
    role: "Interactive Flagship Hub",
    format: "Milestone Dial + Rule-Based Quiz + 3-Watch Compare",
    objective: "Personalise SKU choice before store entry",
  },
  {
    platform: "Store Integration",
    role: "Omnichannel Closing",
    format: "Pre-selected watch trial booking across major Indian cities",
    objective: "Bridge digital emotion to tactile wrist experience",
  },
];

export const RISK_MANAGEMENT = [
  {
    risk: "Creator Authenticity",
    impact: "High",
    mitigation: "Partner with creators genuinely in career-transition life stages; prioritise personal unscripted milestone stories over rigid ad scripts.",
  },
  {
    risk: "Customer Consent",
    impact: "High",
    mitigation: "Explicit opt-in for any UGC reposting (#TheUpgradeEdit) and transparent appointment data-use disclosures before form submission.",
  },
  {
    risk: "Data Privacy",
    impact: "High",
    mitigation: "Minimise PII collection, avoid unconsented third-party tracking scripts, and store demo preferences locally in-browser.",
  },
  {
    risk: "Incorrect Attribution",
    impact: "Medium",
    mitigation: "Standardise UTM tagging across Reels, Shorts, and Search, paired with unique in-store booking codes to measure O2O conversion.",
  },
  {
    risk: "Brand Safety",
    impact: "Medium",
    mitigation: "Vet creator content history carefully and enforce clear tone guidelines aligning with Tata & Titan dignity.",
  },
  {
    risk: "Negative Social Feedback",
    impact: "Medium",
    mitigation: "Avoid mocking Fastrack/Sonata; celebrate them as proud early chapters so existing sister-brand loyalists feel honoured, not judged.",
  },
  {
    risk: "Advertising Fatigue",
    impact: "Medium",
    mitigation: "Rotate 3–4 milestone creative hooks (First Interview, First Salary, Parent Gifting, Promotion) during Weeks 4–12.",
  },
  {
    risk: "Fastrack-to-Titan Cannibalisation",
    impact: "High",
    mitigation: "Position Titan explicitly for ages 23–30 milestone & formal occasions while Fastrack owns 16–22 campus expression—growing total Tata Group share of wrist.",
  },
];

export const ACADEMIC_INFO = {
  subject: "Digital and Social Media Marketing",
  subjectCode: "MB03092171",
  programme: "MBA Semester III",
  batch: "2025–27",
  institute: "Shri Jairambhai Patel Institute of Business Management and Computer Applications, NICM Group of Institutions, Gandhinagar",
  faculty: "Dr. Krunal Joshi",
  members: ["Aaditya Pancholi", "Maulik Padia", "Vidhi Patel"],
  missingSourceFiles: [
    "Titan Dsmm Case Study.docx",
    "PROJECT WORK GUIDELINES – DSMM.pdf",
    "Titan presentation master prompt",
    "The Upgrade Edit campaign strategy",
  ],
};

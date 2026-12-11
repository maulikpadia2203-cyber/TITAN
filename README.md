# TITAN — THE UPGRADE EDIT (Academic Campaign Prototype)

> **Every milestone deserves an upgrade.**  
> *Your Journey. Your Upgrade. Your Titan.*

## Academic Disclaimer
“This website is an independent MBA academic project and proposed digital marketing campaign. It is not an official Titan website and is not affiliated with or endorsed by Titan Company Limited.”

- **Subject:** Digital and Social Media Marketing (`MB03092171`)
- **Programme:** MBA-II | Semester III | Batch 2025–27 | Academic Year 2026–27
- **Institute:** Shri Jairambhai Patel Institute of Business Management and Computer Applications, NICM Group of Institutions, Gandhinagar
- **Faculty:** Dr. Krunal Joshi
- **Group Members:** Aaditya Pancholi, Maulik Padia, Vidhi Patel
- **Primary Source:** `Titan_DSMM_Revised_Report.docx` & `PROJECT WORK GUIDELINES - DSMM.pdf`

---

## Technology Stack
- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS (Midnight Navy `#091525`, Champagne Gold `#D4B478`, Warm Ivory `#F5F0E6`, Charcoal Black `#232323`, Metallic Silver `#B9BEC5`)
- **Typography:** Local `@fontsource/cormorant-garamond` & `@fontsource/dm-sans`
- **Motion & Effects:** Framer Motion + GSAP ScrollTrigger + Subtle 3D product card tilt (with `prefers-reduced-motion` support)
- **Analytics Charts:** Recharts
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage` (Wishlist, 3-Watch Compare, Quiz Result, Demo Store Bookings, Local Telemetry Event Log, UTM Attribution)

---

## Implemented Pages & Routes (12 Pages)
1. `/` — **Homepage** (Hero `"Every milestone deserves an upgrade."`, 6-Stage Milestone Journey *College Life → Graduation → First Interview → First Job → First Salary → First Titan*, Featured Collections, Watch Finder CTA, Behind the Dial preview, 7 Gifting categories, interactive `#TheUpgradeEdit` / `#MyFirstTitan` story previewer)
2. `/campaign` — **The Upgrade Edit Experience** (4 Content Pillars: *Milestone Stories, Behind the Dial, #MyFirstTitan, Find Your Fit*; Interactive 25s 6-scene Storyboard Player; Campaign Poster, Reels & Shorts mockups; Copyable Caption)
3. `/social-hub` — **Social Media Campaign Hub** (Instagram Reels, YouTube Shorts & Poster mockups, 7-Day Weekly Pilot Calendar Mon–Sun, 3 Creator Collaboration Tiers, `#MyFirstTitan` UGC concepts with zero fictional engagement metrics)
4. `/collections` — **Watch Collections** (Search + Collection, Category, Price, Style, Strap, Dial filters + Sort + 3D tilt cards + Quick View + Wishlist + Compare)
5. `/products/[slug]` — **Product Details** (Gallery + Click Zoom, Illustrative Price & Specs, Suitable Occasions, Store Booking & Official `titan.co.in` links)
6. `/find-your-watch` — **Interactive Watch Finder Quiz** (6 questions incl. self-upgrade vs. gifting + local rule-based scoring engine returning top 3 matches)
7. `/gifting` — **Milestone Gifting** (7 occasions: *Graduation, First Job, First Salary, Promotion, Anniversary, Birthday, Professional Achievements* + live gift-note preview)
8. `/craftsmanship` — **Behind the Dial** (Interactive animated mechanical watch SVG + clickable component stories: *Titan Stellar Wandering Hours* 18-month refinement, *Titan Edge* ultra-slim, 11 manufacturing facilities, analogue premiumisation)
9. `/store-visit` — **Store Visit Booking** (City + Demo Store selection, Date, Time, Watch Collection preference, Validated local confirmation screen + official Titan Store Locator link)
10. `/wishlist` — **Wishlist & Watch Comparison** (Side-by-side comparison matrix for up to 3 watches + local saved wishlist)
11. `/analytics` — **Marketing Analytics Dashboard** (Verified FY 2025–26 benchmarks, Option A/B/C weighted strategic comparison, ₹2.4 Cr Table 12 Recharts Doughnut Chart, Funnel, 11-Metric Table 13 KPIs, Jan 2027 Phase 0–4 Gantt Roadmap, Section 5.6 Risks & Ekatvam protocol, plus separated Live Local Telemetry)
12. `/about` — **Academic Project Page** (Report title, research objectives, marketing dilemma, references, limitations, and exact disclaimer)

---

## Local Installation & Running Instructions

```bash
cd "C:\Users\Shivani padia\.gemini\antigravity\scratch\titan-upgrade-edit"
npm install
npm run dev
# Visit http://localhost:3000

# Typecheck & Production Build
npm run typecheck
npm run build
npm run start
```

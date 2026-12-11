# TITAN — THE UPGRADE EDIT (Academic Campaign Prototype)

> **Every milestone deserves an upgrade.**  
> *Your Journey. Your Upgrade. Your Titan.*

## Academic Disclaimer
This website is an **independent MBA academic project** and a conceptual digital marketing campaign prototype for the subject **Digital and Social Media Marketing (MB03092171)**, MBA Semester III (Batch 2025–27), **Shri Jairambhai Patel Institute of Business Management and Computer Applications, NICM Group of Institutions, Gandhinagar**, guided by **Dr. Krunal Joshi** and created by **Aaditya Pancholi, Maulik Padia, and Vidhi Patel**.  
It is **not affiliated with, endorsed by, or operated by Titan Company Limited**.

---

## Technology Stack
- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS (Midnight Navy `#091525`, Champagne Gold `#D4B478`, Warm Ivory `#F5F0E6`, Charcoal Black `#232323`, Metallic Silver `#B9BEC5`)
- **Typography:** Cormorant Garamond (editorial headings) & DM Sans (UI + tabular numbers)
- **Motion:** Framer Motion (with `prefers-reduced-motion` support)
- **Analytics Charts:** Recharts
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage` (Wishlist, 3-Watch Compare, Quiz Result, Demo Store Bookings, Local Telemetry Event Log, UTM Attribution)

---

## Implemented Pages & Routes (11 Pages)
1. `/` — **Homepage** (Sections A–J: Transparent-to-Navy Nav, Cinematic Hero, Emotional Story, 5-Stage Interactive Milestone Dial, Featured Collections, Watch Finder Intro, Watchmaking Craftsmanship, Milestone Gifting, #TheUpgradeEdit Community, Final Conversion)
2. `/campaign` — **The Upgrade Edit Campaign** (Interactive 25s 6-scene Storyboard Player, Poster, Instagram Reel & YouTube Shorts Mockups, Copyable Caption, `PROPOSED GROUP CREATIVE` disclaimer)
3. `/collections` — **Watch Collections** (Search, Category, Price Range, Gender, Strap, Dial Colour filters, Sorting, Quick View, Wishlist, Compare)
4. `/products/[slug]` — **Product Details** (Gallery + Interactive Zoom, Illustrative Price & Specs, Suitable Occasions, Store Booking & Official Titan Collection links)
5. `/find-your-watch` — **Interactive Recommendation Quiz** (6 questions + transparent local rule-based scoring engine returning top 3 matches)
6. `/gifting` — **Milestone Gifting** (6 occasion tabs + interactive gift note preview + watch pairings)
7. `/craftsmanship` — **Watchmaking & Heritage** (Verified Hosur 1984/1987, Raga 1992, Edge 2002/GPHG, Mechanical heritage)
8. `/store-visit` — **Store Visit Booking** (Validated local demonstration booking form + official Titan Store Locator link)
9. `/wishlist` — **Wishlist & Watch Comparison** (Side-by-side comparison matrix for up to 3 watches + local saved wishlist)
10. `/analytics` — **Campaign Analytics Dashboard** (₹2.4 Cr Recharts Doughnut Chart, Interactive 7-Stage Funnel, 12-Metric KPI Framework, Jan 2027 Phase 0–4 Gantt Roadmap, 9 Platform Cards, 8 Risk Cards, plus separated Live Local Session Event Log)
11. `/about` — **About the Academic Project** (Academic team details, research methodology, missing source document disclosure, limitations)

---

## Local Installation & Running Instructions

```bash
# 1. Navigate to the project folder
cd titan-upgrade-edit

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
# Visit http://localhost:3000

# 4. Run typecheck & production build
npm run typecheck
npm run build
npm run start
```

---

## Deploying to Vercel

This project is pre-configured for Vercel (`vercel.json` sets the Next.js framework and adds `X-Robots-Tag: noindex, nofollow` so your academic prototype stays unlisted from search engines).

### Option A: Deploy directly using Vercel CLI
```bash
cd "C:\Users\Shivani padia\.gemini\antigravity\scratch\titan-upgrade-edit"
npx vercel login
npx vercel --prod
```

### Option B: Deploy via Private GitHub Repository + Vercel Dashboard
1. Create a **private** repository on GitHub and push this local Git repo:
   ```bash
   git remote add origin https://github.com/<your-username>/titan-upgrade-edit.git
   git branch -M main
   git push -u origin main
   ```
2. Open [vercel.com/new](https://vercel.com/new), import the repository, keep the default Next.js build settings, and click **Deploy**.

---

## Asset Source & Data Transparency Documentation
- **Visual Assets (`public/images/`):** All 10 bespoke editorial and product photographs (`hero-watch.jpg`, `story-evolution.jpg`, `watch-edge-midnight.jpg`, `watch-raga-gold.jpg`, `watch-maritime-steel.jpg`, `watch-regalia-ivory.jpg`, `watch-mechanical-skeleton.jpg`, `watch-karishma-mesh.jpg`, `craftsmanship-macro.jpg`, `gifting-box.jpg`) were generated locally via AI visual generation as conceptual luxury campaign photography. They are **not** official Titan Company Limited commercial product photos or advertisements.
- **Verified Official References:** Collection lineages (`Edge`, `Raga`, `Maritime`, `Regalia`, `Karishma`, `Mechanical`, `Neo`), Hosur manufacturing origins (1984/1987 Tata–TIDCO joint venture), and official URLs (`https://www.titan.co.in`, `https://www.titan.co.in/extras-storelocator/storelocator`) were verified via `titan.co.in` references.
- **Missing Workspace Documents:** The following files referenced in the prompt were not present in the local workspace: `Titan Dsmm Case Study.docx`, `PROJECT WORK GUIDELINES – DSMM.pdf`, `Titan presentation master prompt`, and `The Upgrade Edit campaign strategy`.
- **Illustrative Data:** All SKU demonstration prices, ₹2.4 crore campaign budget splits, funnel projections, and KPI targets are explicitly labelled as **Illustrative Demonstration Data / Group Planning Estimates** and never represent actual Titan financial or advertising metrics.

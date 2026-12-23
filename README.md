# HIRAAL (CAAWIYE)

A modern React + TypeScript + Vite web application built for Somali students, uniting academic guidance, national exam preparation, university entrance training, and career readiness in one Somalia Flag Blue (`#4189DD` & `#165FB8`) and Gold (`#FFC93C`) platform.

- **Languages:** Soomaali (mandatory for School & Diyaarinta Jaamacadda) · Soomaali / English / العربية (RTL) for University & Hagaha Kulliyadda
- **Theme:** Deep Navy Dark Mode (`#0B1324`) & Crisp Slate Light Mode (`#F8FAFC`)
- **Typography:** `Outfit` (Display) + `Plus Jakarta Sans` (Body) + `Cairo` / `Amiri` (Arabic RTL)

## Core Academic Tracks

1. **School (Form 4 National Exam, June 2027)**
   - Covers all 12 official Form 4 subjects across Science (Biology, Chemistry, Physics, Math), Languages (Soomaali, English, Arabic), Humanities & Applied Studies (History, Geography, Business, Technology, Islamic Studies).
   - Free public past-paper PDF archives (`2018`-`2026` upload-ready), official blueprint Predict Exams, and live Form 4 leaderboards.
   - **Free sample practice** (5 verified textbook-level questions per subject) with immediate feedback, explanations, and automatic Smart Revision capture.
2. **Diyaarinta Jaamacadda (October 2027)**
   - General university entrance preparation across the 5 core entrance subjects (Biology, Chemistry, Physics, Math, and English) covering Somali universities and national competitive tracks such as JUS.
   - Includes a structured 90-day university readiness tracker, Somali student challenge guides, and Predict Exam rankings.
   - **Free sample practice** for all 5 entrance subjects (see School above).
3. **Jaamacad (Hagaha Kulliyadda & RIASEC Assessment)**
   - Adaptive 25 to 30-question Holland RIASEC assessment (~8 minutes) matching students to their top 3 out of 14 university faculties.
   - Includes side-by-side comparison, 1080x1440 share card & promo poster PNG export, student reviews, and deep faculty department precision guides (70 faculty-tailored questions).
4. **HIRAAL Pro (Per-Stage & Progressive Levels 1, 2, 3+)**
   - Independent stage unlocks: **School (Form 4)**, **Diyaarinta Jaamacadda**, and **University (Hagaha Kulliyadda)**, plus an optional **Total (-20%)** bundle.
   - Progressive **Levels 1, 2 & 3+** bound to **Asbuucle (Level 1)**, **Bille (Level 2)**, and **Sanadle (Level 3+)** via a 3-step guided EVC Plus checkout (merchant details revealed only at final confirmation step) or activation code:
     - **Heerka 1 (Weekly):** Student GPA & Focus Tools + 70 Department Precision Questions.
     - **Heerka 2 (Monthly):** Top-10 Study Strategies & 12-Subject Secrets, Somalia Universities Directory, Future Job Market Outlook (2025-2030), and Exam Rankings.
     - **Heerka 3+ (Yearly):** Complete Career Roadmaps, 21st-Century Pioneers (Somalia & World), International Scholarship & Growth Strategies, and Multi-Stage Mastery.
   - Protected by `ProContentShield` (device-bound signed entitlements with scope + level signatures, shortcut/print/copy prevention, idle privacy lock, and subtle personal watermark).

## Student Dashboard & Smart Revision (local, offline)

- **Dashboard (`Horumarkaaga`):** personalised overview built only from the student's own on-device results - completed exams, average and best scores, study streak, subject performance, weak topics, recent results, historical trend, and one data-driven next activity (revision first, then weakest subject, then a first exam).
- **Smart Revision:** every incorrectly answered Predict exam or free sample-practice question is saved on-device with spaced-repetition scheduling (1, 3, 7, 14, 30 days). Correct answers advance the interval; wrong answers reset it. Revision works fully offline and never uploads student data.
- **Exam analytics:** Predict exam results include time spent, per-topic score breakdown, weakest topic with a concrete action, and one-tap retry of only the missed questions.
- **Privacy:** Settings → Privacy includes a confirmed "Clear my study data" action that removes local rankings and revision items from the device.

## Getting Started

```bash
npm install
npm run dev
```

The development server listens on `http://0.0.0.0:3000`.

## Build, Type-Check & Tests

```bash
npm run build        # production build
npm run lint         # TypeScript type-check (tsc --noEmit)
npm test             # node:test suites via tsx (50 tests)
```

## Deployment

GitHub Actions (`.github/workflows/pages.yml`) builds on every push to `main`/`master` with the correct project base path (`/<repo>/`), type-checks, then deploys to GitHub Pages at `https://shuaybabdirahman.github.io/Faculty-quiz/`. The admin panel is copied to `dist/admin/` and `404.html` is generated from the built `index.html` for SPA fallback. No environment secrets are required for the Pages build: the Supabase publishable (anon) key is public by design and protected by Row Level Security plus server-side RPC checks (see `backend/readme.md`).

## Security Notes

- Pro entitlements are device-bound, signed locally, and re-verified against Supabase on startup and tab focus. Frontend checks are convenience only - real access control lives in the server RPCs and RLS policies.
- The admin panel uses Supabase email/password auth and only exposes the publishable key. Never add a `service_role` key to any frontend file.
- Payment merchant details (EVC Plus number/holder) are intentionally public contact information shown only at the final checkout step; they are not secrets.
- Student names stay in local storage. Server-submitted results are anonymous (top-3 faculties + percentages only).

## Project Structure

- `src/App.tsx` - Navigation stack, responsive layout shell, and persistent bottom navigation (`BottomNavBar`)
- `src/context/AppContext.tsx` - Local preferences (`localStorage`), i18n, Dark/Light theme, animations, text scale, and device-bound Pro entitlement sync
- `src/screens/` - `HomeScreen`, `DashboardScreen`, `RevisionScreen`, `SchoolForm4Screen`, `BridgingPrepScreen`, `WelcomeScreen`, `FounderIntroScreen`, `QuizScreen`, `ResultScreen`, `CompareScreen`, `SettingsScreen`, `ReviewsScreen`, `ProGuideScreen`, `ProHubScreen`, and `ProPaywallScreen` (all screens except Home are lazy-loaded)
- `src/components/` - `ProStudentTools`, `ProContentShield`, `ProHubContent`, `ProWorldHubSections`, `TopStudentHubSection`, `PredictExamRunner`, `SamplePracticeRunner`, `PredictRankingBoard`, `BottomNavBar`, `ModernUI`, `HeroSpotlightTicker`, `ShareCard`, `PromoPosterModal`, `SaveResultCard`, and `ReviewsComponents`
- `src/data/` - Official Form 4 & University Entrance structures, free sample-practice banks (`samplePractice*.ts`, 17 subjects x 5), 14 faculties, 67 RIASEC questions, 70 Pro department questions, ethical Top-10 guides, roadmaps, Somalia universities, and translations
- `src/lib/` - Adaptive RIASEC scoring (`scoring.ts`), Pro security & billing (`proSecurity.ts`), GPA & study tools (`proTools.ts`), rankings (`predictRanking.ts`), Smart Revision spaced repetition (`revision.ts`), Dashboard analytics (`studyStats.ts`), API client (`api.ts`), and `node:test` suites (`*.test.ts`)
- `backend/` & `admin/` - Backend verification service and admin dashboard

## Privacy & Academic Integrity

The student's optional name stays in local browser storage and is never shared unexpectedly. HIRAAL strictly prohibits exam cheating and focuses exclusively on lawful past-paper mastery and ethical study strategies.

## License

All rights reserved. See [`LICENSE`](LICENSE).

# TG Govt Employees & Pensioners Portal (`telangana-govt-tools`)

Next.js application for Telangana Government Employees & Pensioners (RPS 2020): DA arrears, Promotion & AAS pay fixation, Pension/Commutation/Gratuity, Surrender Leave encashment, and Secretariat service letter generators.

## Live Demo (GitHub Pages)

- **UI Preview**: [https://rc-sunkara.github.io/telangana-govt-tools/](https://rc-sunkara.github.io/telangana-govt-tools/)

> **Note:** GitHub Pages hosts a static export of the frontend UI (`output: "export"`). Server-side API routes (`app/api/razorpay/*`) are excluded during the GitHub Pages build and require a full-stack host (such as Vercel) if used.

---

## Recent Updates

- **3-Year Free AdSense-Only Mode** (`lib/accessControl.ts`): Global free-access configuration (`BILLING_CONFIG.IS_THREE_YEAR_FREE_PROMO`) and `checkUserProAccess` helper.
- **Career Milestones & Age-61 Superannuation Engine** (`lib/telanganaMilestones.ts`): Calculates 6/12/18/24-year AAS milestone dates, Age-61 retirement date (`calculateTelanganaRetirementDate`), and remaining service duration.
- **Bilingual Support & 1.8s Respectful Greeting Splash** (`context/LanguageContext.tsx`, `data/uiTranslations.ts`, `lib/timeGreeting.ts`, `components/LoginWelcomeSplash.tsx`): English (`EN`) and Telugu (`TE`) time-aware `🙏🏻` greeting splash.
- **Telugu / English Voice Input** (`components/VoiceMicButton.tsx`): Web Speech API (`te-IN` / `en-IN`) voice input button.
- **Google AdSense Unit** (`components/AdSenseUnit.tsx`): Responsive ad slot wrapper using `NEXT_PUBLIC_ADSENSE_CLIENT_ID`.
- **PWA Manifest** (`public/manifest.json`): TG branding (`TG Govt Employees & Pensioners Portal` / `TG Pay & Rules`).
- **Supabase Schema Migration** (`supabase/schema.sql`): Adds `date_of_birth` and sets default `FOUNDING_FREE_3YR` 3-year access on `public.employee_profiles`.
- **Dependencies**: Added `xlsx` and `@supabase/supabase-js` alongside `docx`.
- **GitHub Pages CI/CD** (`.github/workflows/deploy.yml`, `next.config.ts`, `app/sitemap.ts`): Automated static export build and deployment to GitHub Pages on pushes to `main`.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

Copy `.env.example` to `.env.local` and configure as needed:

- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID` (for `AdSenseUnit`)
- `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` (for full-stack server deployments)

### Static Export Build (GitHub Pages)

```bash
GITHUB_PAGES=true npm run build
```

---

## Deployment

- **GitHub Pages**: Automatically deployed via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on push to `main`.
- **Vercel / Full-Stack**: Deploy directly with standard `npm run build` to retain `app/api/*` route handlers.

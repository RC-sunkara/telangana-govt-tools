# TG Employee Services Hub

Free, anonymous, bilingual (English & everyday Telangana Telugu) workspace for Telangana government employees and pensioners.

- **Zero Login / 100% Anonymous:** No sign-in, OTP, Employee ID storage, or payment gateway. All calculations and draft letters run locally in the browser.
- **No external redirects / calm Soft UI** built with Next.js 16 (App Router, Turbopack), React, TypeScript & Tailwind CSS.

## 7-Tab Portal Structure

1. **Salary Calculator** — Authentic RPS 2020 Master Scale (81 stages), monthly payslip & deductions (CPS 10% / GPF, TSGLI, GIS, NEHS 1.5%, PT, IT TDS), Increment / DA / HRA / PRC comparison, Pensioner View (Age 61, Commutation, ₹16L DCRG, 300-day EL, 75+ Additional Quantum), FY 2025–26 & FY 2026–27 Income Tax calculator + 10 required sections, and Office Utilities.
2. **Leave Applications** — 16 ready A4 Word (`.docx`) templates (CL, OH, EL, Surrender, Medical, HPL, Maternity, Paternity, CCL, SCL, EOL, Passport NOC, SR Entry, Joining Report & 2 NEHS letters) with AO Desk Tips.
3. **IFMIS Tutorials** — 62 official IFMIS Tutorial Videos (in-page player), 16 simple interactive slide guides, and treasury bill checklists.
4. **Typing Master** — Daily English & Telugu WPM practice arena (`/typing-master`).
5. **Departmental Tests & Office Manuals** — 40 DTA Treasury & MCRHRD manual summaries (linking directly to official `.gov.in` PDFs), 17 TGPSC Departmental Test sheets (With/Without Books filter), and 16 Quick-Study Guides.
6. **Tests & Assignments** — Auto-rotating 30-question PDF mock tests & 5 practical case assignments.
7. **NEHS Health Guide** — 2026 1.5% NEHS calculator, room entitlement slabs, double-deduction refund rules & hospital/wellness finder (59 Govt reference + 788 Private entries).

## Local Development

```bash
npm install
npm run dev
```

Build check:

```bash
npm run lint
npm run build
```

## Deploy on Vercel

1. Import `RC-sunkara/telangana-govt-tools` on Vercel (`https://vercel.com/new`).
2. Framework preset: **Next.js** (auto-detected).
3. No required environment variables (optionally set `NEXT_PUBLIC_SITE_URL` to your deployed URL).
4. Click **Deploy**.

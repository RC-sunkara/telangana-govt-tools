# TG Employee Services Hub

Free, anonymous, bilingual (English & everyday Telangana Telugu) workspace for Telangana government employees and pensioners.

- **Zero Login / 100% Anonymous:** No sign-in, OTP, Employee ID storage, or payment gateway. All calculations and draft letters run locally in the browser.
- **No external redirects / calm Soft UI** built with Next.js 16 (App Router, Turbopack), React, TypeScript & Tailwind CSS.

## 8-Tab Portal Structure

1. **Salary Calculator** — Authentic RPS 2020 Master Scale (81 stages), monthly payslip & deductions (CPS 10% / GPF, TSGLI, GIS, NEHS 1.5%, PT, IT TDS), Increment / DA / HRA / PRC comparison, **FR 22-B Promotion Fixation / Personal DA Arrear Ledger / 2-CSV Slip Diff & Symptom Tree** (`/pay-fixation`), Pensioner View (Age 61, Commutation, ₹16L DCRG, 300-day EL, 75+ Additional Quantum), FY 2025–26 & FY 2026–27 Income Tax calculator + 10 required sections, and Office Utilities.
2. **Leave Applications** — 16 ready A4 Word (`.docx`) templates (CL, OH, EL, Surrender, Medical, HPL, Maternity, Paternity, CCL, SCL, EOL, Passport NOC, SR Entry, Joining Report & 2 NEHS letters) with AO Desk Tips.
3. **IFMIS Tutorials** — 62 official IFMIS Tutorial Videos (in-page player), 16 simple interactive slide guides, and treasury bill checklists.
4. **Typing Master** — Daily English & Telugu WPM practice arena (`/typing-master`).
5. **Departmental Tests & Office Manuals** — 40 DTA Treasury & MCRHRD manual summaries (linking directly to official `.gov.in` PDFs), 17 TGPSC Departmental Test sheets (With/Without Books filter), and 16 Quick-Study Guides.
6. **Tests & Assignments** — Auto-rotating 30-question PDF mock tests & 5 practical case assignments.
7. **NEHS Health Guide** — 2026 1.5% NEHS calculator, room entitlement slabs, double-deduction refund rules & hospital/wellness finder (59 Govt reference + 788 Private entries).
8. **G.O. Hub & Office Desk Tools** — 14 verified plain-language G.O. summaries (`/go-hub`), Bill Return Doctor for 14 Treasury/STO objections + 10 pre-submission checklists (`/bill-objections`), calendar-rotated Daily Office Note (18 cards), anonymous printable 30-point SR Self-Audit, 12-month indicative DDO compliance calendar, Leave Bridge Planner & 50-term Plain-Telugu Glossary with optional browser read-aloud.

## Standalone Official Directory & Safety Routes

- **`/portals`** — Curated Official Telangana & Central Portal Launchpad (`Official .gov.in ↗` vs `Official Partner ↗` badges, literal hostnames, role filters, zero iframes/proxies).
- **`/url-check`** — 100% local in-browser `.gov.in` URL Safety Checker (zero network requests; flags spoofed domains, shorteners, HTTP, IP hosts, and suspicious APKs).
- **`/helplines`** — "Before You Call Any Helpline" role-based triage ladder (docs checklist + L1→L2→L3 escalation + verified public helplines only).
- **`/sources`** — Auto-rendered master source freshness ledger (`data/officialSources.ts`) plus editorial & AdSense cookie disclosure.

## e-bujji (`ఈ-బుజ్జి`) — Site-Wide Bilingual Voice Assistant

Hovering on every page of the portal (desktop & mobile, automatically hidden when printing), **e-bujji** helps employees, pensioners, DDOs, and citizens find answers across the entire website in **English or everyday Telangana Telugu**.

- **Voice Input (English / తెలుగు):** Uses the browser's built-in Web Speech API (`en-IN` / `te-IN`) when you tap the mic button.
- **Voice Output (English / తెలుగు):** Reads replies aloud via browser `speechSynthesis` with independent **Reply Language** (`Auto` / `EN` / `తెలుగు`) and **Auto-speak** controls. Auto-detects Telugu script and Romanized Tanglish queries (e.g., *jeetham*, *selavu*, *entha*).
- **Whole-Site Knowledge (lazy-loaded):** Searches locally across verified G.O. summaries (14), Treasury/STO bill objections (14) + 10 checklists, Plain-Telugu glossary (50), official portals (32), helpline escalation guides (12), leave templates (16), office manuals (40) + 16 study guides, TGPSC departmental tests (17), IFMIS slide guides (16) + 62 video titles, daily office notes (18), DDO calendar (12 months), SR audit checks (30), TG holidays/IFMIS cut-offs, tax sections & tips, 5 case assignments, 36 real-world bilingual FAQs (`data/ebujjiFaqPack.ts`), and 22 English/Tanglish/Telugu synonym groups — with voice-spaced acronym cleanup & lightweight stemming.
- **Instant Local Calculators & Lookups:** Inline answers for **Mini-Payslip Estimate**, **DA (40.04%)**, **DA Arrears**, **HRA**, **NEHS 1.5%**, **CPS 10% / Govt 14%**, **Profession Tax**, **Next Increment Step**, **Pension 50% / Age 75+ Quantum**, **6-digit TG PIN District Lookup**, **Current-Month DDO Tasks**, and **Upcoming Holidays / IFMIS Cut-offs**.
- **100% Anonymous & Zero Server Calls:** Zero login, zero API keys, zero `localStorage`, and zero data sent to `tgdesk.in` servers. Runs lazily in browser memory only when opened (`lib/ebujjiEngine.ts`, `data/ebujjiKnowledge.ts`, `data/ebujjiFaqPack.ts`, `components/EbujjiAssistant.tsx`).

> *Browser note:* Voice recognition requires a Web Speech API–enabled browser (e.g., Chrome/Edge). Telugu speech output uses the device's installed `te-IN` voice pack when available; text replies always work everywhere.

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

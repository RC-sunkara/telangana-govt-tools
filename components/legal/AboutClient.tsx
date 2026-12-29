'use client';

import { Building2, ShieldCheck, BookOpen, Calculator } from 'lucide-react';
import BackHomeButton from '@/components/layout/BackHomeButton';
import { useLanguage } from '@/context/LanguageContext';

export default function AboutClient() {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <BackHomeButton />

      <article className="mt-4 neu-raised rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <Building2 className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === 'te' ? 'TG Employee Services Hub — tgdesk.in' : 'TG Employee Services Hub — tgdesk.in'}
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {lang === 'te' ? 'మా గురించి (About Us)' : 'About Us'}
          </h1>
          <p className="mt-2 text-xs text-slate-500">
            {lang === 'te'
              ? 'తెలంగాణ (TG) ఉద్యోగులు & పెన్షనర్ల కోసం స్వతంత్ర ఉచిత సమాచార పోర్టల్'
              : 'Independent free informational hub for Telangana (TG) government employees & pensioners'}
          </p>
        </div>

        {lang === 'te' ? (
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
            <p>
              <strong>tgdesk.in (TG Employee Services Hub)</strong> అనేది తెలంగాణ రాష్ట్ర ప్రభుత్వ ఉద్యోగులు,
              ఉపాధ్యాయులు, క్లర్కులు, DDOలు & పెన్షనర్ల రోజువారీ ఆఫీస్ అవసరాలను సులువుగా చేయడానికి రూపొందించిన
              <strong> స్వతంత్ర, ఉచిత, లాగిన్ లేని</strong> వెబ్‌సైట్.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="neu-inset-sm rounded-2xl p-4 space-y-1">
                <Calculator className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                <h2 className="font-bold text-slate-900 text-sm">సాలరీ, ట్యాక్స్ &amp; పెన్షన్</h2>
                <p className="text-xs text-slate-600">
                  RPS 2020 (40.04% DA) &amp; UGC 2016 / 7th CPC (లెక్చరర్లు, ప్రొఫెసర్లు — 53% DA), HRA, CPS/GPF, NEHS 1.5%, పెన్షన్ &amp; ట్యాక్స్ స్లాబ్‌లు.
                </p>
              </div>
              <div className="neu-inset-sm rounded-2xl p-4 space-y-1">
                <BookOpen className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                <h2 className="font-bold text-slate-900 text-sm">IFMIS, సెలవులు &amp; మాన్యువల్స్</h2>
                <p className="text-xs text-slate-600">
                  16 సెలవు &amp; NEHS దరఖాస్తుల (.docx), 62 IFMIS వీడియోలు (Vimeo), 16 స్లైడ్ గైడ్‌లు, 40 అధికారిక .gov.in మాన్యువల్ లింకులు &amp; మాక్ టెస్టులు.
                </p>
              </div>
            </div>
            <div className="neu-inset-sm rounded-2xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                ఇది ప్రభుత్వ అధికారిక వెబ్‌సైట్ <strong>కాదు</strong>. నిజమైన బిల్లులను ఎల్లప్పుడూ అధికారిక పోర్టల్{' '}
                <strong>ifmis.telangana.gov.in</strong> లో మాత్రమే సమర్పించండి.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-700">
            <p>
              <strong>tgdesk.in (TG Employee Services Hub)</strong> is an <strong>independent, free, zero-login</strong>{' '}
              utility built to help Telangana (TG) employees, teachers, clerks, Drawing &amp; Disbursing Officers
              (DDOs), and pensioners handle everyday pay, tax, leave, and departmental test tasks accurately.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="neu-inset-sm rounded-2xl p-4 space-y-1">
                <Calculator className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                <h2 className="font-bold text-slate-900 text-sm">Salary, Tax &amp; Pension</h2>
                <p className="text-xs text-slate-600">
                  RPS 2020 Master Scale (40.04% DA) &amp; UGC 2016 / 7th CPC Academic Matrix Levels 10–15 (53% TG DA / 63% Central ref), HRA, NEHS 1.5%, Increment/PRC, pension &amp; income tax calculators.
                </p>
              </div>
              <div className="neu-inset-sm rounded-2xl p-4 space-y-1">
                <BookOpen className="h-5 w-5 text-emerald-700" aria-hidden="true" />
                <h2 className="font-bold text-slate-900 text-sm">IFMIS, Leave &amp; Manuals</h2>
                <p className="text-xs text-slate-600">
                  16 A4 Word (.docx) templates (incl. Joining Report &amp; 2 NEHS letters), 62 embedded IFMIS training
                  videos (credit: Pixelvide / Vimeo), 16 slide guides, 40 bilingual manual summaries linking directly to
                  official .gov.in sources, Typing Master &amp; rotating mock tests.
                </p>
              </div>
            </div>
            <div className="neu-inset-sm rounded-2xl p-4 space-y-2 text-xs sm:text-sm text-slate-700">
              <h2 className="font-bold text-slate-900">Editorial Sources &amp; Update Policy</h2>
              <p>
                Calculators and guides are maintained using publicly issued Telangana Finance Department orders
                (including RPS 2020 G.O.Ms.No.51 and DA/DR G.O.Ms.Nos. 128 &amp; 130), Government of India Income Tax
                slabs (FY 2025–26 &amp; FY 2026–27), Telangana Revised Pension Rules 1980, DTA Treasury manuals, and
                Dr. MCRHRD Institute compendiums.
              </p>
            </div>
            <div className="neu-inset-sm rounded-2xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                This website is <strong>not</strong> affiliated with the Government of Telangana, Finance Department,
                DTA, PAO, or DWA. Always verify figures against current official G.O.s and submit real bills only on{' '}
                <strong>ifmis.telangana.gov.in</strong>.
              </p>
            </div>
          </div>
        )}
      </article>
    </main>
  );
}

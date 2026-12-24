'use client';

import BackHomeButton from '@/components/layout/BackHomeButton';
import { useLanguage } from '@/context/LanguageContext';

export default function TermsClient() {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <BackHomeButton />

      <article className="mt-4 neu-raised rounded-3xl p-6 sm:p-8">
        <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {lang === 'te' ? 'వినియోగ నిబంధనలు (Terms)' : 'Terms of Use'}
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          {lang === 'te' ? 'చివరి అప్‌డేట్: డిసెంబర్ 2026' : 'Last Updated: December 2026'}
        </p>

        {lang === 'te' ? (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              <strong>TG Govt Service Suite</strong> లోని స్లైడ్ గైడ్‌లు, ట్యాక్స్ Excel, టైపింగ్ మాస్టర్, చెక్‌లిస్ట్‌లు,
              క్విజ్ & లెటర్ ఫార్మాట్లు కేవలం నేర్చుకోవడానికి మరియు ఆఫీస్ రిఫరెన్స్ కోసమే ఉచితంగా అందిస్తున్నాము.
            </p>
            <p>
              ప్రభుత్వ GOలు, IFMIS స్క్రీన్లు, HOA కోడ్లు, DA రేట్లు & ట్రెజరీ నిబంధనలు ఎప్పటికప్పుడు మారుతుంటాయి.
              కాబట్టి బిల్లు వేసే ముందు లేదా పన్ను ఫైల్ చేసే ముందు ఎప్పుడూ తాజా అధికారిక GOలు చూసి నిర్ధారించుకోండి.
            </p>
            <p>
              డిసెంబర్ 2029 వరకు ఈ వెబ్‌సైట్‌లోని అన్ని సేవలు పూర్తిగా ఉచితం (<strong>FOUNDING_FREE_3YR</strong>).
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              By using <strong>TG Govt Service Suite</strong>, you agree to use the interactive presentations, tax Excel
              workbook, Typing Master, checklists, quizzes, and draft letter formats purely for educational and office
              reference purposes.
            </p>
            <p>
              Government of Telangana (TG) IFMIS screens, rules, Forms, G.O.s, and Treasury instructions are updated
              periodically by Finance Department, DTA, PAO, and DWA. Always verify final figures, HOA codes,
              deductions, and attachments against current official Government Orders before submitting bills.
            </p>
            <p>
              All learning resources on this site are provided free of charge (<strong>FOUNDING_FREE_3YR</strong> mode
              through December 2029) without warranties of any kind.
            </p>
          </div>
        )}
      </article>
    </main>
  );
}

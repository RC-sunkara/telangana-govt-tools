'use client';

import { AlertTriangle } from 'lucide-react';
import BackHomeButton from '@/components/layout/BackHomeButton';
import { useLanguage } from '@/context/LanguageContext';

export default function DisclaimerClient() {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <BackHomeButton />

      <article className="mt-4 neu-raised rounded-3xl p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'స్వతంత్ర విద్యా వెబ్‌సైట్' : 'Independent Educational Utility'}</span>
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {lang === 'te' ? 'డిస్‌క్లెయిమర్ (గమనిక)' : 'Disclaimer'}
        </h1>

        {lang === 'te' ? (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              ఈ సైట్ (<strong>TG Employee Services Hub — tgdesk.in</strong>) తెలంగాణ (TG) ఉద్యోగులు, పెన్షనర్లు,
              క్లర్కులు &amp; DDOలు జీతం లెక్కలు, సెలవు దరఖాస్తులు, IFMIS బిల్లులు, టైపింగ్ &amp; సర్వీస్ రూల్స్
              సులువుగా నేర్చుకోవడానికి చేసిన <strong>స్వతంత్ర ప్రైవేట్ వెబ్‌సైట్</strong>.
            </p>
            <p>
              ఇది తెలంగాణ ప్రభుత్వం, ఫైనాన్స్ శాఖ, ట్రెజరీ (DTA), PAO, DWA లేదా C-DAC అధికారిక వెబ్‌సైట్{' '}
              <strong>కాదు</strong>. నిజమైన బిల్లులను ఎల్లప్పుడూ <strong>ifmis.telangana.gov.in</strong> లో మాత్రమే సమర్పించండి.
            </p>
            <p>
              సైట్‌లో చూపించిన ఉదాహరణ పేర్లు, కోడ్‌లు, నంబర్లు అన్నీ నేర్చుకోవడానికి మాత్రమే. దయచేసి మీ అసలు పాస్‌వర్డ్‌లు
              లేదా రహస్య వివరాలు ఇక్కడ ఎక్కడా టైప్ చేయకండి.
            </p>
            <p>
              <strong>NEHS ఆరోగ్య పథకం గమనిక:</strong> NEHS / ఆసుపత్రి పిన్ కోడ్ ఫైండర్ సమాచారం కేవలం సహాయక గైడ్ మాత్రమే.
              ఎంప్యానెల్‌మెంట్ &amp; క్యాష్‌లెస్ నిబంధనలు ఎప్పుడైనా మారవచ్చు. ఏదైనా అత్యవసరం కాని చికిత్సకు ముందు ఎల్లప్పుడూ{' '}
              <strong>nehs.telangana.gov.in</strong> లేదా హెల్ప్‌లైన్ <strong>104 / 7042420033 (Press 5)</strong> ద్వారా
              నిర్ధారించుకోండి.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              This portal (<strong>TG Employee Services Hub — tgdesk.in</strong>) is an{' '}
              <strong>independent, private educational resource</strong> created to help Telangana (TG) employees,
              pensioners, clerks, Drawing &amp; Disbursing Officers (DDOs), and learners calculate salary estimates,
              draft leave letters, and understand IFMIS workflows, typing, and service rules.
            </p>
            <p>
              It is <strong>not</strong> an official website of the Government of Telangana, Finance Department,
              Directorate of Treasuries &amp; Accounts (DTA), Pay &amp; Accounts Office (PAO), Director of Works Accounts
              (DWA), or C-DAC. Official IFMIS operations must only be performed on{' '}
              <strong>ifmis.telangana.gov.in</strong>.
            </p>
            <p>
              All sample names, codes, and figures shown in tutorial schematics are strictly illustrative placeholders.
              Do not enter real sensitive credentials on this website.
            </p>
            <p>
              <strong>NEHS &amp; Hospital Finder Disclaimer:</strong> NEHS guides, contribution estimates, and PIN-code
              hospital/wellness lookups are provided strictly as an informational <strong>support guide</strong> and
              are not affiliated with the Employee Health Care Trust (EHCT). Hospital empanelment, accreditation, and
              cashless eligibility change dynamically; always verify directly on{' '}
              <strong>nehs.telangana.gov.in</strong> or via helpline <strong>104 / 7042420033 (Press 5)</strong> before
              any non-emergency admission. We accept no liability for decisions, expenses, or losses arising from
              reliance on this guide.
            </p>
          </div>
        )}
      </article>
    </main>
  );
}

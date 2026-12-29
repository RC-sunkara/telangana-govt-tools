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
              <strong>TG Employee Services Hub (tgdesk.in)</strong> లోని సాలరీ క్యాలిక్యులేటర్, సెలవు దరఖాస్తులు,
              IFMIS ట్యుటోరియల్స్, టైపింగ్ మాస్టర్, ఆఫీస్ మాన్యువల్స్ &amp; మాక్ టెస్టులు కేవలం
              నేర్చుకోవడానికి మరియు ఆఫీస్ రిఫరెన్స్ కోసమే ఉచితంగా అందిస్తున్నాము.
            </p>
            <p>
              ప్రభుత్వ GOలు, IFMIS స్క్రీన్లు, HOA కోడ్లు, DA రేట్లు & ట్రెజరీ నిబంధనలు ఎప్పటికప్పుడు మారుతుంటాయి.
              కాబట్టి బిల్లు వేసే ముందు లేదా పన్ను ఫైల్ చేసే ముందు ఎప్పుడూ తాజా అధికారిక GOలు చూసి నిర్ధారించుకోండి.
            </p>
            <p>
              డిసెంబర్ 2029 వరకు ఈ వెబ్‌సైట్‌లోని అన్ని సేవలు పూర్తిగా ఉచితం (<strong>FOUNDING_FREE_3YR</strong>).
            </p>
            <section className="pt-2 border-t border-slate-300/60 space-y-2">
              <h2 className="text-lg font-bold text-slate-900">కాపీరైట్ &amp; తొలగింపు విజ్ఞప్తి (Takedown Notice)</h2>
              <p>
                ఈ సైట్‌లోని క్యాలిక్యులేటర్లు, లేఖ టెంప్లేట్లు &amp; తెలుగు/ఇంగ్లీష్ సారాంశాలు మా స్వంత రచనలు.
                ప్రభుత్వ PDF మాన్యువల్స్‌ను మేము నిల్వ చేయము — అవి నేరుగా సంబంధిత <strong>.gov.in</strong> సైట్లలో తెరుచుకుంటాయి.
                IFMIS వీడియోలు Pixelvide/Vimeo ద్వారా ఎంబెడ్ చేయబడ్డాయి; NEHS ఆసుపత్రి జాబితా EHCT (nehs.telangana.gov.in)
                మూలంతో వ్యక్తిగత ఫోన్ నంబర్లు లేకుండా ప్రదర్శించబడుతుంది. ఏదైనా హక్కుదారుకు అభ్యంతరం ఉంటే{' '}
                <strong>rohith.chandra0@gmail.com</strong> కు మెయిల్ చేయండి — 48–72 గంటల్లో సమీక్షించి సవరిస్తాము లేదా తొలగిస్తాము.
              </p>
            </section>
          </div>
        ) : (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              By using <strong>TG Employee Services Hub (tgdesk.in)</strong>, you agree to use the salary calculator,
              leave applications, IFMIS tutorials, Typing Master, office manuals, and practice tests
              purely for educational and office reference purposes.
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
            <section className="pt-2 border-t border-slate-300/60 space-y-2">
              <h2 className="text-lg font-bold text-slate-900">Copyright &amp; Takedown Notice</h2>
              <p>
                Original calculators, UI, letter builders, and bilingual summaries on <strong>tgdesk.in</strong> belong
                to this independent portal. We do <strong>not</strong> host third-party government PDFs—official manual
                buttons link directly to the issuing <strong>.gov.in</strong> portals (Dr. MCR HRD Institute and DTA
                Telangana). Embedded IFMIS training videos remain the property of their creators (credit: Pixelvide /
                Vimeo), and institutional NEHS hospital listings are reproduced with attribution from Employee Health
                Care Trust (<strong>nehs.telangana.gov.in</strong>) with all personal staff contacts excluded. Rights
                holders requesting attribution updates, corrections, or removal may contact{' '}
                <strong>rohith.chandra0@gmail.com</strong>; valid requests are reviewed and actioned within 48–72 hours.
              </p>
            </section>
          </div>
        )}
      </article>
    </main>
  );
}

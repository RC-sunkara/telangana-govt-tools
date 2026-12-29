'use client';

import { ShieldCheck } from 'lucide-react';
import BackHomeButton from '@/components/layout/BackHomeButton';
import { useLanguage } from '@/context/LanguageContext';

export default function PrivacyPolicyClient() {
  const { lang } = useLanguage();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <BackHomeButton />

      <article className="mt-4 neu-raised rounded-3xl p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>
            {lang === 'te'
              ? 'లాగిన్ లేదు • మీ వివరాలు సేకరించం'
              : '100% Anonymous & Zero Data Collection'}
          </span>
        </div>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {lang === 'te' ? 'ప్రైవసీ పాలసీ (గోప్యతా హామీ)' : 'Privacy Policy'}
        </h1>
        <p className="mt-2 text-xs text-slate-500">
          {lang === 'te'
            ? 'అమలు తేదీ: డిసెంబర్ 2026 • TG Employee Services Hub (tgdesk.in)'
            : 'Effective Date: December 2026 • TG Employee Services Hub (tgdesk.in)'}
        </p>

        {lang === 'te' ? (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
              <h2 className="text-lg font-bold text-slate-900">1. లాగిన్ లేదు, వ్యక్తిగత వివరాలు అడగం</h2>
              <p className="mt-1">
                ఈ వెబ్‌సైట్‌లో మీ ఎంప్లాయీ ID, PPO నంబర్, పేరు, ఫోన్ నంబర్, ఈమెయిల్, ఆధార్ నంబర్,
                బ్యాంక్ ఖాతా లేదా DDO పాస్‌వర్డ్ లాంటి ఏ వివరాలనూ మేము అడగం, సేవ్ చేయం, ఎవరికీ పంపం.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">2. బ్రౌజర్‌లోనే నిల్వ అయ్యే ఐచ్ఛిక సెట్టింగ్‌లు</h2>
              <p className="mt-1">
                భాష ఎంపిక (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_portal_lang</code>),
                అక్షర పరిమాణం (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_font_scale_v1</code>),
                మరియు మీరు సేవ్ చేసిన బుక్‌మార్క్‌లు (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_saved_videos_v1</code>,{' '}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_saved_manuals_v1</code>)
                మీ బ్రౌజర్‌లోనే ఉంటాయి. సాలరీ క్యాలిక్యులేటర్‌లో <em>&quot;ఈ డివైస్‌లో గుర్తుంచుకోండి&quot;</em> ఎంపిక చేస్తేనే{' '}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_salary_calc_saved_v1</code> సేవ్ అవుతుంది (షేర్డ్ PC లో వాడకండి).
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">3. డిసెంబర్ 2029 వరకు పూర్తిగా ఉచితం &amp; ప్రకటనలు</h2>
              <p className="mt-1">
                అన్ని క్యాలిక్యులేటర్లు, సెలవు దరఖాస్తులు, IFMIS ట్యుటోరియల్స్, టైపింగ్ మాస్టర్, G.O. హబ్,
                URL చెక్ &amp; ఆఫీస్ మాన్యువల్స్ పూర్తిగా ఉచితం. ఎటువంటి పేమెంట్ గేట్‌వే లేదు; సాధారణ ప్రకటనలు
                (Google AdSense) సైట్ నిర్వహణకు సాయం చేస్తాయి. URL చెక్ &amp; CSV పోలిక పూర్తిగా మీ బ్రౌజర్‌లోనే జరుగుతాయి (సర్వర్‌కు పంపవు).
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">4. Google AdSense &amp; కుకీల వివరాలు</h2>
              <p className="mt-1">
                ప్రకటనలు చూపించేటప్పుడు Google లాంటి థర్డ్-పార్టీ వెండర్లు మీ మునుపటి వెబ్‌సైట్ సందర్శనల ఆధారంగా
                కుకీలను ఉపయోగించి తగిన ప్రకటనలను చూపించవచ్చు. వ్యక్తిగత (Personalized) ప్రకటనలను మీరు ఎప్పుడైనా
                Google Ads Settings (<strong>adssettings.google.com</strong>) లేదా{' '}
                <strong>aboutads.info</strong> లో ఆఫ్ చేసుకోవచ్చు.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">5. థర్డ్-పార్టీ లింకులు &amp; ఎంబెడ్స్</h2>
              <p className="mt-1">
                మాన్యువల్స్ బటన్లు అధికారిక <strong>.gov.in</strong> వెబ్‌సైట్లను కొత్త ట్యాబ్‌లో తెరుస్తాయి.
                IFMIS వీడియోలు <strong>Vimeo</strong> (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">dnt=1</code>)
                ద్వారా ప్లే అవుతాయి మరియు ఆసుపత్రి దిశల బటన్లు <strong>Google Maps</strong> ను తెరుస్తాయి. ఆయా సైట్ల ప్రైవసీ పాలసీలు వేరుగా వర్తిస్తాయి.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">6. భద్రతా సూచన</h2>
              <p className="mt-1">
                మీ నిజమైన IFMIS పాస్‌వర్డ్, OTP లేదా ఆధార్ వివరాలను ఏ ట్యుటోరియల్ సైట్‌లోనూ ఇవ్వకండి. అసలు బిల్లులన్నీ
                అధికారిక తెలంగాణ పోర్టల్ <strong>ifmis.telangana.gov.in</strong> లో మాత్రమే వేయండి.
              </p>
            </section>
          </div>
        ) : (
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
              <h2 className="text-lg font-bold text-slate-900">1. No Accounts, No Logins, No Personal Details</h2>
              <p className="mt-1">
                This website is designed for completely anonymous learning. We do <strong>not</strong> ask for, collect,
                store, or transmit your Employee ID, PPO Number, Name, Mobile Number, Email Address, Aadhaar Number,
                Bank Account Number, or DDO credentials.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">2. Local-Only Browser Preferences</h2>
              <p className="mt-1">
                Strictly non-personal UI preferences are saved locally in your browser&apos;s{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">localStorage</code>: language choice (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_portal_lang</code>), text size (
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_font_scale_v1</code>), and optional
                bookmarks (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_saved_videos_v1</code>,{' '}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_saved_manuals_v1</code>). Salary
                calculator inputs (<code className="rounded bg-slate-100 px-1 py-0.5 text-xs">tg_salary_calc_saved_v1</code>)
                are saved <strong>only</strong> if you opt in with &quot;Remember on this device&quot;. Word letters,
                tax sheets, Typing Master, NEHS PIN searches, and quizzes stay strictly in device memory and are never
                uploaded to any server.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">3. Free AdSense-Only Mode</h2>
              <p className="mt-1">
                All calculators, leave templates, IFMIS tutorials, Typing Master, G.O. Hub, Bill Objection Doctor,
                URL Safety Checker, and manual summaries on <strong>tgdesk.in</strong> are free until December 2029 with
                zero payment gateways. Non-intrusive advertising (Google AdSense) supports free hosting and maintenance.
                URL checks and CSV slip diffs run strictly inside browser memory with zero uploads.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">4. Advertising Cookies (Google AdSense)</h2>
              <p className="mt-1">
                When ads are enabled, third-party vendors, including Google, use cookies to serve ads based on a
                user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies
                enables it and its partners to serve ads to users based on their visits to this site and/or other
                sites on the Internet. Users may opt out of personalized advertising by visiting Google Ads Settings
                at <strong>adssettings.google.com</strong> (or opt out of some third-party vendors&apos; cookies at{' '}
                <strong>aboutads.info</strong>).
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">5. External Links &amp; Third-Party Embeds</h2>
              <p className="mt-1">
                Official manual links open authoritative <strong>.gov.in</strong> portals in a new tab (we do not host
                their PDFs). Embedded IFMIS training videos load from <strong>Vimeo</strong> (with{' '}
                <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">dnt=1</code> enabled) when you press play,
                and hospital direction buttons open <strong>Google Maps</strong>. Those external services are governed
                by their own privacy policies.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">6. Security Reminder for IFMIS Users</h2>
              <p className="mt-1">
                Never share real IFMIS passwords, OTPs, or Aadhaar details with any third-party site. Only enter
                official credentials on the genuine Government of Telangana portal:{' '}
                <span className="font-semibold text-slate-900">ifmis.telangana.gov.in</span>.
              </p>
            </section>
          </div>
        )}
      </article>
    </main>
  );
}

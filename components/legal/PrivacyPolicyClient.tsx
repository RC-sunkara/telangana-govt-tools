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
            ? 'అమలు తేదీ: డిసెంబర్ 2026 • తెలంగాణ (TG) స్వతంత్ర టూల్స్'
            : 'Effective Date: December 2026 • Telangana (TG) Independent Utility'}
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
              <h2 className="text-lg font-bold text-slate-900">2. భాష ఎంపిక మాత్రమే మీ బ్రౌజర్‌లో</h2>
              <p className="mt-1">
                మీరు ఎంచుకున్న భాష (English లేదా తెలుగు) మాత్రమే మీ బ్రౌజర్‌లో గుర్తుంచుకుంటుంది. Word లెటర్
                టెంప్లేట్లు, ట్యాక్స్ Excel, టైపింగ్ సాధన లేదా క్విజ్‌లో మీరు టైప్ చేసినవన్నీ మీ ఫోన్/కంప్యూటర్‌లోనే ఉంటాయి —
                పేజీ రీఫ్రెష్ చేస్తే పోతాయి.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">3. డిసెంబర్ 2029 వరకు పూర్తిగా ఉచితం</h2>
              <p className="mt-1">
                అన్ని IFMIS స్లైడ్ గైడ్‌లు, Excel/Word డౌన్‌లోడ్‌లు, చెక్‌లిస్ట్‌లు & టైపింగ్ మాస్టర్ పూర్తిగా ఉచితం.
                ఎటువంటి పేమెంట్ గేట్‌వే లేదు; సాధారణ ప్రకటనలు (Google AdSense) మాత్రమే సైట్ నిర్వహణకు సాయం చేస్తాయి.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">4. భద్రతా సూచన</h2>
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
                Only your UI language choice (English or తెలుగు) is stored locally inside your browser&apos;s{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">localStorage</code>. Any text you type
                into Secretariat Word templates, Income Tax Excel, Typing Master, or quizzes stays strictly inside your
                device memory and clears on refresh.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">3. Free AdSense-Only Mode</h2>
              <p className="mt-1">
                All tools, tutorials, checklists, typing drills, and A4 Word/Excel downloads are 100% free until December
                2029 with zero payment gateways. Non-intrusive ads (such as Google AdSense) support free access.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-slate-900">4. Security Reminder for IFMIS Users</h2>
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

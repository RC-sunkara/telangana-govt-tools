'use client';

import { useState } from 'react';
import { Mail, Copy, Check, ShieldCheck } from 'lucide-react';
import BackHomeButton from '@/components/layout/BackHomeButton';
import { useLanguage } from '@/context/LanguageContext';

const CONTACT_EMAIL = 'rohith.chandra0@gmail.com';

export default function ContactClient() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <BackHomeButton />

      <article className="mt-4 neu-raised rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'సంప్రదించండి' : 'Publisher Contact'}</span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            {lang === 'te' ? 'మమ్మల్ని సంప్రదించండి (Contact)' : 'Contact Us'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-600">
            {lang === 'te'
              ? 'సూచనలు, తప్పుల సవరణ, తాజా GO అప్‌డేట్‌లు లేదా ప్రకటనల విషయాల కోసం ఈ ఈమెయిల్‌కు మెసేజ్ చేయండి.'
              : 'For corrections, updated G.O. references, feedback, or advertising inquiries regarding tgdesk.in, reach us by email.'}
          </p>
        </div>

        <div className="neu-inset-sm rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {lang === 'te' ? 'ఈమెయిల్' : 'Email'}
            </p>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 break-all">
              {CONTACT_EMAIL}
            </p>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="neu-btn-emerald inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 min-h-[42px] text-xs font-bold cursor-pointer shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'te' ? 'కాపీ అయింది' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'te' ? 'ఈమెయిల్ కాపీ' : 'Copy Email'}</span>
              </>
            )}
          </button>
        </div>

        <div className="neu-inset-sm rounded-2xl p-4 space-y-1.5 text-xs sm:text-sm text-slate-700">
          <p className="font-bold text-slate-900">
            {lang === 'te' ? 'సమాధానం సమయం & సహాయం' : 'Response Time & Topics We Handle'}
          </p>
          <p>
            {lang === 'te'
              ? 'సాధారణంగా 2–3 పని దినాల్లో స్పందిస్తాము. DA/HRA/GO అప్‌డేట్‌లు, క్యాలిక్యులేటర్ సవరణలు, సెలవు ఫార్మాట్ సూచనలు & ప్రకటనల వివరాల కోసం సంప్రదించండి.'
              : 'We typically respond within 2–3 business days. Write to us for new Telangana G.O. references, formula corrections, leave-template suggestions, broken manual reports, or advertising inquiries.'}
          </p>
        </div>

        <div className="neu-inset-sm rounded-2xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
          <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            {lang === 'te'
              ? 'దయచేసి ఈమెయిల్‌లో మీ IFMIS పాస్‌వర్డ్, OTP, ఆధార్ నంబర్ లేదా బ్యాంక్ ఖాతా వివరాలు పంపకండి. కేవలం టూల్స్ & కంటెంట్ సూచనలకే ఉపయోగించండి.'
              : 'Please never send IFMIS passwords, OTPs, Aadhaar numbers, or bank details by email. tgdesk.in is an independent informational portal and cannot process official salary or leave requests.'}
          </p>
        </div>
      </article>
    </main>
  );
}

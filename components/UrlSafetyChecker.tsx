'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleHelp,
  Link2,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  OFFICIAL_HOSTNAME_ALLOWLIST,
  type OfficialSourceEntry,
} from '@/data/officialSources';
import { useLanguage } from '@/context/LanguageContext';

type Finding = {
  id: string;
  en: string;
  te: string;
};

type UrlAnalysis = {
  hostname: string;
  source: OfficialSourceEntry | null;
  unlistedGovernmentDomain: boolean;
  highRisk: boolean;
  findings: Finding[];
};

const EXAMPLES = [
  'https://goir.telangana.gov.in/',
  'https://www.npscra.proteantech.in/',
  'https://tgpsc.gov.in.fake-example.com/login',
  'http://bit.ly/tg-salary-apk',
];

const SHORTENER_HOSTS = ['bit.ly', 'tinyurl.com', 't.co', 'is.gd', 'rb.gy', 'cutt.ly'];
const SPOOF_TERMS = ['tgpsc', 'ifmis', 'nehs', 'dharani', 'bhubharati'];

function hostnameMatches(hostname: string, allowedHostname: string) {
  return hostname === allowedHostname || hostname.endsWith(`.${allowedHostname}`);
}

function analyzeUrl(input: string): UrlAnalysis | null {
  const raw = input.trim();
  if (!raw) return null;

  const hasScheme = /^[a-z][a-z\d+.-]*:/i.test(raw);
  const inspectable = hasScheme ? raw : `https://${raw}`;

  try {
    const url = new URL(inspectable);
    const hostname = url.hostname.toLowerCase().replace(/\.$/, '');
    if (!hostname) return null;

    const allowlistEntries = Object.entries(OFFICIAL_HOSTNAME_ALLOWLIST);
    const matchedEntry = allowlistEntries.find(([allowedHostname, entry]) =>
      (entry.badge === 'gov-in' || entry.badge === 'partner') &&
      hostnameMatches(hostname, allowedHostname.toLowerCase())
    )?.[1] ?? null;

    const isGovIn = hostname === 'gov.in' || hostname.endsWith('.gov.in');
    const isNicIn = hostname === 'nic.in' || hostname.endsWith('.nic.in');
    const unlistedGovernmentDomain = !matchedEntry && (isGovIn || isNicIn);
    const hostHasGovIn = hostname.includes('gov.in');
    const hostHasSpoofTerm = SPOOF_TERMS.some((term) => hostname.includes(term));
    const highRisk =
      !matchedEntry &&
      ((hostHasGovIn && !isGovIn) || hostHasSpoofTerm);
    const findings: Finding[] = [];

    if (!hasScheme) {
      findings.push({
        id: 'missing-scheme',
        en: 'No scheme was provided. HTTPS was prepended for local inspection only; this checker did not open the address.',
        te: 'URL స్కీమ్ ఇవ్వలేదు. స్థానికంగా తనిఖీ చేయడానికి మాత్రమే HTTPS జోడించాం; ఈ చెకర్ చిరునామాను తెరవలేదు.',
      });
    }
    if (matchedEntry) {
      findings.push({
        id: 'verified',
        en: `This hostname matches the local official-source list for ${matchedEntry.deptEn}.`,
        te: `ఈ హోస్ట్‌నేమ్ స్థానిక అధికారిక జాబితాలో ${matchedEntry.deptTe} కోసం సరిపోలింది.`,
      });
      if (matchedEntry.badge === 'partner' && matchedEntry.partnerNoteEn && matchedEntry.partnerNoteTe) {
        findings.push({
          id: 'partner-note',
          en: matchedEntry.partnerNoteEn,
          te: matchedEntry.partnerNoteTe,
        });
      }
    }
    if (unlistedGovernmentDomain) {
      findings.push({
        id: 'unlisted-gov',
        en: 'This is an unlisted .gov.in or .nic.in hostname. A government-looking suffix alone does not verify this site; confirm it through telangana.gov.in.',
        te: 'ఇది జాబితాలో లేని .gov.in లేదా .nic.in హోస్ట్‌నేమ్. ప్రభుత్వ డొమైన్‌లా కనిపించడం మాత్రమే ధృవీకరణ కాదు; telangana.gov.in ద్వారా నిర్ధారించండి.',
      });
    }
    if (highRisk) {
      findings.push({
        id: 'spoof',
        en: 'High risk: a government domain marker or Telangana service name appears in an unverified hostname. Do not sign in or enter personal details.',
        te: 'అధిక ప్రమాదం: ధృవీకరించని హోస్ట్‌నేమ్‌లో ప్రభుత్వ డొమైన్ గుర్తు లేదా తెలంగాణ సేవ పేరు ఉంది. లాగిన్ చేయవద్దు లేదా వ్యక్తిగత వివరాలు ఇవ్వవద్దు.',
      });
    }
    if (hostname.includes('xn--') || raw.toLowerCase().includes('xn--')) {
      findings.push({
        id: 'punycode',
        en: 'Punycode/IDN hostname detected. Look-alike characters can imitate trusted domains; verify the spelling carefully.',
        te: 'Punycode/IDN హోస్ట్‌నేమ్ గుర్తించబడింది. పోలిక ఉన్న అక్షరాలు నమ్మదగిన డొమైన్‌లా కనిపించవచ్చు; స్పెల్లింగ్‌ను జాగ్రత్తగా తనిఖీ చేయండి.',
      });
    }
    if (url.protocol === 'http:') {
      findings.push({
        id: 'http',
        en: 'This address uses unencrypted HTTP, not HTTPS. Do not enter sensitive information.',
        te: 'ఈ చిరునామా HTTPS కాకుండా ఎన్‌క్రిప్ట్ చేయని HTTP వాడుతోంది. రహస్య వివరాలు నమోదు చేయవద్దు.',
      });
    }
    if (SHORTENER_HOSTS.some((shortHost) => hostnameMatches(hostname, shortHost))) {
      findings.push({
        id: 'shortener',
        en: 'This is a URL shortener. Its final destination is hidden; do not use it to sign in or make payments.',
        te: 'ఇది URL షార్ట్‌నర్. అసలు గమ్యం దాచబడింది; లాగిన్ లేదా చెల్లింపులకు ఉపయోగించవద్దు.',
      });
    }
    const isIpv4 = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname);
    const isIpv6 = hostname.startsWith('[') && hostname.endsWith(']');
    if (isIpv4 || isIpv6) {
      findings.push({
        id: 'ip-literal',
        en: 'The address uses a raw IP literal instead of a recognizable official hostname.',
        te: 'ఈ చిరునామా గుర్తించదగిన అధికారిక హోస్ట్‌నేమ్‌కు బదులుగా నేరుగా IP చిరునామాను వాడుతోంది.',
      });
    }
    if (url.username || url.password) {
      findings.push({
        id: 'userinfo',
        en: 'An @ user-info pattern is present. It can disguise the real hostname; inspect the address carefully.',
        te: '@ యూజర్-ఇన్ఫో నమూనా ఉంది. ఇది నిజమైన హోస్ట్‌నేమ్‌ను దాచవచ్చు; చిరునామాను జాగ్రత్తగా చూడండి.',
      });
    }
    if (/\.(?:apk|exe|zip)(?:$|\/)/i.test(url.pathname)) {
      findings.push({
        id: 'download',
        en: 'The path points to an .apk, .exe, or .zip download. Do not install or open unsolicited files.',
        te: 'ఈ పాత్ .apk, .exe లేదా .zip డౌన్‌లోడ్‌కు దారి తీస్తోంది. అనుకోని ఫైళ్లను ఇన్‌స్టాల్ లేదా తెరవవద్దు.',
      });
    }

    return {
      hostname,
      source: matchedEntry,
      unlistedGovernmentDomain,
      highRisk,
      findings,
    };
  } catch {
    return {
      hostname: '',
      source: null,
      unlistedGovernmentDomain: false,
      highRisk: true,
      findings: [
        {
          id: 'invalid',
          en: 'This does not look like a valid web address. Check the spelling and paste it again.',
          te: 'ఇది సరైన వెబ్ చిరునామాలా కనిపించడం లేదు. స్పెల్లింగ్ తనిఖీ చేసి మళ్లీ పేస్ట్ చేయండి.',
        },
      ],
    };
  }
}

export default function UrlSafetyChecker() {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const analysis = useMemo(() => analyzeUrl(input), [input]);

  const tone = analysis?.highRisk
    ? 'border-rose-500 bg-rose-50 text-rose-950'
    : analysis?.source
      ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
      : analysis?.unlistedGovernmentDomain
        ? 'border-amber-500 bg-amber-50 text-amber-950'
        : 'border-slate-400 bg-slate-50 text-slate-900';
  const StatusIcon = analysis?.highRisk
    ? ShieldAlert
    : analysis?.source
      ? CheckCircle2
      : analysis?.unlistedGovernmentDomain
        ? AlertTriangle
        : CircleHelp;

  return (
    <div className="w-full min-w-0 space-y-5 text-slate-800">
      <header className="space-y-4">
        <div className="neu-raised min-w-0 rounded-3xl p-5 sm:p-7">
          <div className="flex min-w-0 items-start gap-3">
            <div className="neu-inset-sm shrink-0 rounded-2xl p-3 text-emerald-700" aria-hidden="true">
              <Link2 className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
                {t('Private, on-device URL inspection', 'మీ పరికరంలోనే URL తనిఖీ')}
              </p>
              <h2 className="mt-1 break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {t('URL Safety Checker', 'URL భద్రత తనిఖీ')}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                {t(
                  'Paste a link to inspect its hostname locally. The pasted address is never opened, embedded, or sent anywhere.',
                  'హోస్ట్‌నేమ్‌ను స్థానికంగా తనిఖీ చేయడానికి లింక్‌ను పేస్ట్ చేయండి. పేస్ట్ చేసిన చిరునామా ఎక్కడా తెరవబడదు, పొందుపరచబడదు లేదా పంపబడదు.'
                )}
              </p>
            </div>
          </div>
        </div>
        <aside
          className="neu-raised min-w-0 rounded-2xl border-l-4 border-amber-500 bg-amber-50/90 p-4 text-sm leading-6 text-amber-950 sm:px-5"
          aria-label={t('Important unofficial-directory disclaimer', 'అనధికారిక డైరెక్టరీ నిరాకరణ')}
        >
          <p className="font-bold">
            {t(
              'Independent unofficial guide — NOT affiliated with Govt of Telangana. Always check the browser address bar before signing in.',
              'స్వతంత్ర అనధికారిక మార్గదర్శి — తెలంగాణ ప్రభుత్వంతో అనుబంధం లేదు. లాగిన్‌కు ముందు బ్రౌజర్ అడ్రస్ బార్‌ను తప్పనిసరిగా తనిఖీ చేయండి.'
            )}
          </p>
        </aside>
      </header>

      <section className="neu-raised min-w-0 space-y-4 rounded-3xl p-4 sm:p-6">
        <div>
          <label htmlFor="url-safety-input" className="mb-2 block text-sm font-bold text-slate-800">
            {t('Paste a link or URL', 'లింక్ లేదా URL పేస్ట్ చేయండి')}
          </label>
          <div className="neu-inset flex min-w-0 items-center gap-2 rounded-2xl px-3 py-2">
            <input
              id="url-safety-input"
              type="text"
              inputMode="url"
              autoComplete="off"
              spellCheck={false}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder={t('https://example.gov.in/path', 'https://example.gov.in/path')}
              className="min-h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-600/40"
              aria-label={t('URL to inspect locally', 'స్థానికంగా తనిఖీ చేయాల్సిన URL')}
            />
            {input ? (
              <button
                type="button"
                onClick={() => setInput('')}
                className="neu-btn-slate inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-600/50 focus:ring-offset-2"
                aria-label={t('Clear URL input', 'URL ఇన్‌పుట్‌ను క్లియర్ చేయండి')}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="min-w-0 space-y-2">
          <h3 className="text-sm font-bold text-slate-800">{t('Try a sample', 'ఉదాహరణను ప్రయత్నించండి')}</h3>
          <div className="flex min-w-0 flex-wrap gap-2">
            {EXAMPLES.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setInput(example)}
                className="neu-btn min-h-10 max-w-full rounded-xl px-3 py-2 text-left text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:ring-offset-2"
                aria-label={t(`Inspect sample URL ${example}`, `ఉదాహరణ URL తనిఖీ: ${example}`)}
              >
                <span className="block break-all">{example}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {analysis ? (
        <section
          className={`neu-raised min-w-0 rounded-3xl border-l-4 p-4 sm:p-6 ${tone}`}
          aria-live="polite"
          aria-label={t('Local URL analysis result', 'స్థానిక URL తనిఖీ ఫలితం')}
        >
          <div className="flex min-w-0 items-start gap-3">
            <StatusIcon className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <h3 className="break-words text-lg font-extrabold">
                {analysis.highRisk
                  ? t('High Risk — do not trust this link', 'అధిక ప్రమాదం — ఈ లింక్‌ను నమ్మవద్దు')
                  : analysis.source
                    ? t('Verified hostname match', 'ధృవీకరించిన హోస్ట్‌నేమ్')
                    : analysis.unlistedGovernmentDomain
                      ? t('Caution — unlisted government domain', 'జాగ్రత్త — జాబితాలో లేని ప్రభుత్వ డొమైన్')
                      : t('Review the findings below', 'క్రింది వివరాలను పరిశీలించండి')}
              </h3>
              {analysis.hostname ? (
                <p className="mt-2 break-all text-sm">
                  <span className="font-bold">{t('Hostname inspected:', 'తనిఖీ చేసిన హోస్ట్‌నేమ్:')}</span>{' '}
                  <code className="font-semibold">{analysis.hostname}</code>
                </p>
              ) : null}
              {analysis.source ? (
                <div className="neu-inset-sm mt-3 min-w-0 rounded-2xl p-3 text-sm">
                  <p className="break-words font-bold">
                    {t(analysis.source.deptEn, analysis.source.deptTe)}
                  </p>
                  <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                      analysis.source.badge === 'gov-in'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-sky-100 text-sky-800'
                    }`}>
                      {analysis.source.badge === 'gov-in'
                        ? 'Official .gov.in ↗'
                        : 'Official Partner ↗'}
                    </span>
                    <code className="min-w-0 break-all text-xs font-semibold">{analysis.source.hostname}</code>
                  </div>
                  {analysis.source.badge === 'partner' && analysis.source.partnerNoteEn && analysis.source.partnerNoteTe ? (
                    <p className="mt-2 break-words text-xs leading-5">
                      {t(analysis.source.partnerNoteEn, analysis.source.partnerNoteTe)}
                    </p>
                  ) : null}
                </div>
              ) : null}
              <ul className="mt-4 min-w-0 space-y-2">
                {analysis.findings.map((finding) => (
                  <li key={finding.id} className="break-words text-sm leading-6">
                    {t(finding.en, finding.te)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : (
        <div className="neu-inset-sm min-w-0 rounded-2xl p-4 text-sm leading-6 text-slate-700">
          {t(
            'Results are based only on the address text and the built-in official-host list. A match does not guarantee that a page is safe or that the connection is secure.',
            'ఫలితాలు చిరునామా టెక్స్ట్ మరియు అంతర్గత అధికారిక హోస్ట్‌ల జాబితాపైనే ఆధారపడతాయి. సరిపోలిక ఉన్నంత మాత్రాన పేజీ భద్రమని లేదా కనెక్షన్ సురక్షితమని హామీ కాదు.'
          )}
        </div>
      )}

      <aside className="neu-raised min-w-0 rounded-2xl border-l-4 border-rose-500 bg-rose-50 p-4 text-sm leading-6 text-rose-950 sm:px-5">
        <p className="font-extrabold">
          {t(
            'Never share OTP, Aadhaar, PAN, PRAN, PPO, or IFMIS password from SMS/WhatsApp links.',
            'SMS/WhatsApp లింకుల ద్వారా OTP, ఆధార్, PAN, PRAN, PPO లేదా IFMIS పాస్‌వర్డ్‌ను ఎప్పుడూ పంచుకోవద్దు.'
          )}
        </p>
      </aside>
    </div>
  );
}

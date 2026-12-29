import {
  EBUJJI_QUICK_TOPICS,
  EBUJJI_TANGLISH_TELUGU_HINTS,
  type EbujjiActionLink,
  type EbujjiQuickTopic,
} from '@/data/ebujjiKnowledge';
import { BILL_OBJECTIONS } from '@/data/billObjectionsData';
import { DDO_COMPLIANCE_CALENDAR } from '@/data/ddoCalendarData';
import { DAILY_OFFICE_NOTES } from '@/data/dailyRulesData';
import { GO_INTELLIGENCE_ENTRIES } from '@/data/goIntelligenceData';
import { HELPLINE_TRIAGE_ITEMS } from '@/data/helplineTriageData';
import { ALL_IFMS_TUTORIALS } from '@/data/ifmsTutorials';
import { NEHS_CONTRIBUTION_RATE, NEHS_ROOM_SLABS, getTgProfessionTaxMonthly, TG_DA_SLABS, TG_HRA_SLABS, UGC_DA_SLABS } from '@/data/tgPayScaleData';
import { OFFICE_GLOSSARY } from '@/data/officeGlossaryData';
import { OFFICIAL_SOURCES } from '@/data/officialSources';
import { OFFICIAL_TG_PDFS } from '@/data/officialPdfs';
import { SERVICE_LETTER_TEMPLATES } from '@/data/serviceLetterTemplates';
import { SR_AUDIT_ITEMS } from '@/data/srAuditData';
import { TGPSC_DEPARTMENTAL_TESTS } from '@/data/tgKnowledgeBaseData';

export type EbujjiResponseLang = 'auto' | 'en' | 'te';

export interface EbujjiReply {
  text: string;
  lang: 'en' | 'te';
  badge?: string;
  links: EbujjiActionLink[];
}

interface SearchEntry {
  titleEn: string;
  titleTe: string;
  bodyEn: string;
  bodyTe: string;
  keywords: string[];
  link?: EbujjiActionLink;
  badge?: string;
  category: string;
}

interface ScoredEntry {
  entry: SearchEntry;
  score: number;
}

const stopWords = new Set([
  'what', 'is', 'the', 'for', 'of', 'on', 'in', 'to', 'a', 'an', 'how',
  'can', 'i', 'my', 'about', 'tell', 'me', 'please', 'show', 'give', 'and',
  'or', 'ela', 'entha', 'cheppu',
]);

const highValueTokens = new Set([
  'lpc', 'hoa', 'dni', 'dcrg', 'cps', 'gpf', 'el', 'cl', 'hpl', 'ccl',
  'eol', 'noc', 'sr', 'rti', 'tgic', 'tgli', 'nehs', 'tsgli',
]);

const commonGoNumbers = new Set(['130', '128', '79', '51', '153', '145', '45', '56', '55', '54', '53', '50', '40']);

function tokenize(value: string): string[] {
  return (value.toLocaleLowerCase().match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) ?? [])
    .filter((token) => !stopWords.has(token));
}

function normalizeText(value: string): string {
  return value.toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function entry(
  titleEn: string,
  titleTe: string,
  bodyEn: string,
  bodyTe: string,
  keywords: string[],
  href: string,
  category: string,
  labelEn = titleEn,
  labelTe = titleTe,
  external = false,
  badge?: string,
): SearchEntry {
  return {
    titleEn,
    titleTe,
    bodyEn,
    bodyTe,
    keywords,
    link: { labelEn, labelTe, href, ...(external ? { external: true } : {}) },
    category,
    ...(badge ? { badge } : {}),
  };
}

const searchIndex: SearchEntry[] = [
  ...GO_INTELLIGENCE_ENTRIES.map((item) =>
    entry(
      `${item.goNumber} — ${item.titleEn}`,
      `${item.goNumber} — ${item.titleTe}`,
      `${item.date} ${item.dept} ${item.category} ${item.status}. ${item.summaryEn} ${item.employeeActionEn}`,
      `${item.date} ${item.dept} ${item.category} ${item.status}. ${item.summaryTe} ${item.employeeActionTe}`,
      [item.goNumber, item.date, item.dept, item.category, item.status],
      item.officialPortalUrl,
      'Government orders',
      item.officialPortalLabel || 'Open official G.O. source',
      'అధికారిక G.O. మూలం తెరవండి',
      true,
      item.status,
    ),
  ),
  ...BILL_OBJECTIONS.map((item) =>
    entry(
      `${item.code}: ${item.remarkEn}`,
      `${item.code}: ${item.remarkTe}`,
      `${item.category} ${item.causeEn} ${item.fixStepsEn.join(' ')}`,
      `${item.category} ${item.causeTe} ${item.fixStepsTe.join(' ')}`,
      [item.code, item.category, item.id],
      '/bill-objections',
      'Treasury bill objections',
    ),
  ),
  ...OFFICE_GLOSSARY.map((item) =>
    entry(
      `${item.abbr} — ${item.termEn}`,
      `${item.abbr} — ${item.termTe}`,
      `${item.meaningEn} ${item.exampleEn}`,
      item.meaningTe,
      [item.abbr, item.termEn, item.category],
      '/guides',
      'Office glossary',
    ),
  ),
  ...OFFICIAL_SOURCES.map((item) =>
    entry(
      item.nameEn,
      item.nameTe,
      `${item.hostname} ${item.deptEn} ${item.category} ${item.whenToUseEn} ${item.trapEn}`,
      `${item.deptTe} ${item.category} ${item.whenToUseTe} ${item.trapTe}`,
      [item.id, item.hostname, item.category, item.badge],
      item.url,
      'Official portal',
      item.nameEn,
      item.nameTe,
      true,
      item.needsManualCheck ? 'Verify manually' : item.badge,
    ),
  ),
  ...HELPLINE_TRIAGE_ITEMS.map((item) =>
    entry(
      item.issueEn,
      item.issueTe,
      `${item.docsChecklistEn.join(' ')} ${item.escalationEn.join(' ')} ${item.publicHelpline ?? ''}`,
      `${item.docsChecklistTe.join(' ')} ${item.escalationTe.join(' ')} ${item.publicHelpline ?? ''}`,
      [item.id, item.officialSourceId],
      '/helplines',
      'Helplines and issue triage',
    ),
  ),
  ...SERVICE_LETTER_TEMPLATES.map((item) =>
    entry(
      item.name,
      item.nameTe,
      `${item.id} ${item.subjectLine} ${item.aoTipEn}`,
      `${item.id} ${item.aoTipTe}`,
      [item.id, item.group],
      '/leave-applications',
      'Service letter templates',
    ),
  ),
  ...OFFICIAL_TG_PDFS.map((item) =>
    entry(
      item.titleEn,
      item.titleTe,
      `${item.usedForTests} ${item.noteEn} ${item.sourceOrg} ${item.id}`,
      `${item.noteTe} ${item.sourceOrg} ${item.id}`,
      [item.id, item.usedForTests, item.sourceOrg],
      item.sourceUrl,
      'Official manuals and PDFs',
      item.titleEn,
      item.titleTe,
      true,
    ),
  ),
  ...TGPSC_DEPARTMENTAL_TESTS.map((item) =>
    entry(
      item.nameEn,
      item.nameTe,
      `${item.paperCodes} ${item.keyFocusEn} ${item.withBooks ? 'with books' : ''}`,
      `${item.paperCodes} ${item.keyFocusTe} ${item.withBooks ? 'with books' : ''}`,
      [item.id, item.paperCodes],
      '/departmental-tests',
      'Departmental tests',
    ),
  ),
  ...ALL_IFMS_TUTORIALS.map((item) =>
    entry(
      item.title.en,
      item.title.te,
      `${item.number} ${item.summary.en} ${item.formCode} ${item.tags.join(' ')}`,
      `${item.number} ${item.summary.te} ${item.formCode} ${item.tags.join(' ')}`,
      [item.slug, item.number, item.formCode, ...item.tags],
      `/tutorials/${item.slug}`,
      'IFMIS tutorial',
    ),
  ),
  ...DAILY_OFFICE_NOTES.map((item) =>
    entry(
      item.titleEn,
      item.titleTe,
      `${item.topicEn} ${item.ruleRef} ${item.summaryEn}`,
      `${item.topicTe} ${item.ruleRef} ${item.summaryTe}`,
      [item.id, item.topicEn, item.ruleRef],
      '/guides',
      'Daily office rules',
    ),
  ),
  ...DDO_COMPLIANCE_CALENDAR.map((item) =>
    entry(
      `${item.monthEn} DDO compliance checklist`,
      `${item.monthTe} DDO అనుసరణ చెక్‌లిస్ట్`,
      item.tasksEn.join(' '),
      item.tasksTe.join(' '),
      [String(item.month), item.monthEn, item.monthTe],
      '/guides',
      'DDO compliance calendar',
    ),
  ),
  ...SR_AUDIT_ITEMS.map((item) =>
    entry(
      `${item.stage}: ${item.checkEn}`,
      `${item.stage}: ${item.checkTe}`,
      item.whyEn,
      item.whyTe,
      [item.id, item.stage],
      '/guides',
      'Service register audit',
    ),
  ),
  ...NEHS_ROOM_SLABS.map((item) =>
    entry(
      `NEHS room category ${item.id}: ${item.wardEn}`,
      `NEHS గది కేటగిరీ ${item.id}: ${item.wardTe}`,
      `${item.gradesLabel}. ${item.noteEn}`,
      `${item.gradesLabel}. ${item.noteTe}`,
      ['nehs', 'ehs', item.id, item.gradesLabel],
      '/nehs-guide',
      'NEHS room eligibility',
    ),
  ),
  ...TG_DA_SLABS.map((item) =>
    entry(
      `Telangana DA ${item.ratePercent}%`,
      `తెలంగాణ DA ${item.ratePercent}%`,
      item.label,
      item.label,
      ['da', 'dearness allowance', item.label],
      '/salary-calculator',
      'Telangana DA rates',
    ),
  ),
  ...UGC_DA_SLABS.map((item) =>
    entry(
      `UGC DA ${item.ratePercent}%`,
      `UGC DA ${item.ratePercent}%`,
      item.label,
      item.label,
      ['ugc', 'da', 'lecturer', 'professor', item.label],
      '/salary-calculator',
      'UGC DA rates',
    ),
  ),
  ...TG_HRA_SLABS.map((item) =>
    entry(
      `Telangana HRA ${item.pct}%`,
      `తెలంగాణ HRA ${item.pct}%`,
      item.labelEn,
      item.labelTe,
      ['hra', item.labelEn, item.labelTe],
      '/salary-calculator',
      'Telangana HRA rates',
    ),
  ),
  ...EBUJJI_QUICK_TOPICS.map((item: EbujjiQuickTopic) =>
    entry(
      item.titleEn,
      item.titleTe,
      item.answerEn,
      item.answerTe,
      [item.id, ...item.keywords],
      item.links[0]?.href ?? '/portals',
      'Quick topic',
      item.links[0]?.labelEn ?? item.titleEn,
      item.links[0]?.labelTe ?? item.titleTe,
      item.links[0]?.external ?? false,
      item.badge,
    ),
  ),
];

function normalizedHintTokens(): Set<string> {
  return new Set(EBUJJI_TANGLISH_TELUGU_HINTS.flatMap((hint) => tokenize(hint)));
}

function reply(
  text: string,
  lang: 'en' | 'te',
  links: EbujjiActionLink[] = [],
  badge?: string,
): EbujjiReply {
  return {
    text,
    lang,
    links: deduplicateLinks(links).slice(0, 3),
    ...(badge ? { badge } : {}),
  };
}

function deduplicateLinks(links: EbujjiActionLink[]): EbujjiActionLink[] {
  const seen = new Set<string>();
  return links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

const tanglishHintTokens = normalizedHintTokens();

export function detectQueryLang(
  query: string,
  preferred: EbujjiResponseLang,
  siteLang: 'en' | 'te',
): 'en' | 'te' {
  if (preferred === 'en' || preferred === 'te') return preferred;
  if (/[ఀ-౿]/u.test(query)) return 'te';
  if (tokenize(query).some((token) => tanglishHintTokens.has(token))) return 'te';
  return siteLang;
}

function search(query: string): ScoredEntry[] {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return [];

  const normalizedQuery = normalizeText(query);
  const scored = searchIndex.map((candidate) => {
    const titleTokens = new Set(tokenize(`${candidate.titleEn} ${candidate.titleTe}`));
    const keywordTokens = new Set(tokenize(candidate.keywords.join(' ')));
    const bodyTokens = new Set(tokenize(`${candidate.bodyEn} ${candidate.bodyTe} ${candidate.category}`));
    let score = 0;

    for (const token of queryTokens) {
      if (titleTokens.has(token)) score += 5;
      else if (keywordTokens.has(token)) score += 4;
      else if (bodyTokens.has(token)) score += 1;
      if (highValueTokens.has(token) && (titleTokens.has(token) || keywordTokens.has(token))) score += 5;
      if (commonGoNumbers.has(token) && titleTokens.has(token)) score += 7;
    }

    if (normalizedQuery.length > 3 && normalizeText(`${candidate.titleEn} ${candidate.titleTe}`).includes(normalizedQuery)) {
      score += 5;
    }
    return { entry: candidate, score };
  });

  return scored.filter((candidate) => candidate.score > 0).sort((a, b) => b.score - a.score);
}

function formatAmount(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function calculatorReply(query: string, lang: 'en' | 'te'): EbujjiReply | undefined {
  const lower = query.toLocaleLowerCase();
  const numbers = [...query.matchAll(/\b\d{1,6}(?:,\d{3})*\b/g)]
    .map((match) => Number(match[0].replaceAll(',', '')))
    .filter((amount) => amount >= 10000 && amount <= 300000);
  const amount = numbers[0];
  if (amount === undefined) return undefined;

  if (/(nehs|ehs|health|హెల్త్)/iu.test(query)) {
    const monthly = Math.round(amount * NEHS_CONTRIBUTION_RATE);
    const links = [{ labelEn: 'NEHS guide', labelTe: 'NEHS గైడ్', href: '/nehs-guide' }];
    return lang === 'te'
      ? reply(`బేసిక్ పే ${formatAmount(amount)}పై NEHS నెలవారీ 1.5% కోత ${formatAmount(monthly)}. లెక్క: ${formatAmount(amount)} × 0.015 = ${formatAmount(monthly)}.`, lang, links, 'NEHS estimate')
      : reply(`At basic pay ${formatAmount(amount)}, the NEHS monthly 1.5% contribution is ${formatAmount(monthly)}. Calculation: ${formatAmount(amount)} × 0.015 = ${formatAmount(monthly)}.`, lang, links, 'NEHS estimate');
  }

  if (/(?:\bda\b|dearness|కరువు|డీఏ)/iu.test(query)) {
    const currentRate = TG_DA_SLABS.find((slab) => slab.ratePercent === 40.04)?.ratePercent ?? 40.04;
    const previousRate = TG_DA_SLABS.find((slab) => slab.ratePercent === 37.31)?.ratePercent ?? 37.31;
    const current = Math.round(amount * (currentRate / 100));
    const previous = Math.round(amount * (previousRate / 100));
    const delta = current - previous;
    const isUgc = /(ugc|lecturer|professor)/iu.test(lower);
    const ugcRate = UGC_DA_SLABS.find((slab) => slab.ratePercent === 53)?.ratePercent ?? 53;
    const ugcNoteEn = isUgc ? ` UGC DA at ${ugcRate}% is ${formatAmount(Math.round(amount * (ugcRate / 100)))}.` : '';
    const ugcNoteTe = isUgc ? ` UGC DA ${ugcRate}% ప్రకారం ${formatAmount(Math.round(amount * (ugcRate / 100)))}.` : '';
    const links = [{ labelEn: 'Salary calculator', labelTe: 'జీతం కాలిక్యులేటర్', href: '/salary-calculator' }];
    return lang === 'te'
      ? reply(`బేసిక్ పే ${formatAmount(amount)}పై RPS 2020 DA ${currentRate}% = ${formatAmount(current)}; మునుపటి ${previousRate}% = ${formatAmount(previous)}. నెలవారీ తేడా ${formatAmount(delta)}.${ugcNoteTe}`, lang, links, 'DA estimate')
      : reply(`On basic pay ${formatAmount(amount)}, RPS 2020 DA at ${currentRate}% is ${formatAmount(current)}; the previous ${previousRate}% was ${formatAmount(previous)}. Monthly difference: ${formatAmount(delta)}.${ugcNoteEn}`, lang, links, 'DA estimate');
  }

  if (/\bhra\b/iu.test(query)) {
    const amounts = TG_HRA_SLABS.map((slab) => `${slab.pct}% ${formatAmount(Math.round(amount * slab.pct / 100))}`);
    const links = [{ labelEn: 'Salary calculator', labelTe: 'జీతం కాలిక్యులేటర్', href: '/salary-calculator' }];
    return lang === 'te'
      ? reply(`బేసిక్ పే ${formatAmount(amount)}పై HRA: ${amounts.join(' · ')}.`, lang, links, 'HRA estimate')
      : reply(`HRA on basic pay ${formatAmount(amount)}: ${amounts.join(' · ')}.`, lang, links, 'HRA estimate');
  }

  if (/(profession\s*tax|\bpt\b)/iu.test(query)) {
    const tax = getTgProfessionTaxMonthly(amount);
    const links = [{ labelEn: 'Salary calculator', labelTe: 'జీతం కాలిక్యులేటర్', href: '/salary-calculator' }];
    return lang === 'te'
      ? reply(`నెలవారీ స్థూల వేతనం ${formatAmount(amount)}కు తెలంగాణ ప్రొఫెషన్ ట్యాక్స్ ${formatAmount(tax)} నెలకు.`, lang, links, 'Profession tax estimate')
      : reply(`For monthly gross pay of ${formatAmount(amount)}, Telangana profession tax is ${formatAmount(tax)} per month.`, lang, links, 'Profession tax estimate');
  }

  return undefined;
}

function isGreetingOrIdentity(query: string): boolean {
  const normalized = normalizeText(query);
  return /^(hi|hello|hey|namaskaram|namaste|నమస్కారం|హలో|హాయ్|who are you|evaru|bujji|e bujji|ఈ బుజ్జి|help|సహాయం)$/iu.test(normalized);
}

function greetingReply(lang: 'en' | 'te'): EbujjiReply {
  const links: EbujjiActionLink[] = [
    { labelEn: 'Salary calculator', labelTe: 'జీతం కాలిక్యులేటర్', href: '/salary-calculator' },
    { labelEn: 'G.O. hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
    { labelEn: 'NEHS guide', labelTe: 'NEHS గైడ్', href: '/nehs-guide' },
    { labelEn: 'Official portals', labelTe: 'అధికారిక పోర్టల్స్', href: '/portals' },
  ];
  return lang === 'te'
    ? {
        text: 'నమస్కారం! నేను ఈ-బుజ్జి — జీతం, DA/HRA, NEHS, G.Oలు, IFMIS, సెలవులు, సర్వీస్ రూల్స్ మరియు కార్యాలయ ప్రక్రియలపై తెలుగులో లేదా Englishలో సహాయం చేస్తాను.',
        lang,
        links,
      }
    : {
        text: 'Hi! I’m e-bujji. I can help in English or Telugu with salary, DA/HRA, NEHS, G.O.s, IFMIS, leave, service rules, and office procedures.',
        lang,
        links,
      };
}

function fallbackReply(lang: 'en' | 'te'): EbujjiReply {
  const links: EbujjiActionLink[] = [
    { labelEn: 'Salary calculator', labelTe: 'జీతం కాలిక్యులేటర్', href: '/salary-calculator' },
    { labelEn: 'G.O. hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
    { labelEn: 'Official portals', labelTe: 'అధికారిక పోర్టల్స్', href: '/portals' },
    { labelEn: 'Helplines', labelTe: 'హెల్ప్‌లైన్లు', href: '/helplines' },
  ];
  return lang === 'te'
    ? reply('దీనిపై సరైన సమాచారం ఇంకా కనుగొనలేకపోయాను. జీతం, G.Oలు లేదా అధికారిక పోర్టల్స్‌లో చూడండి; అవసరమైతే హెల్ప్‌లైన్లను సంప్రదించండి.', lang, links)
    : reply('I couldn’t find a confident match yet. Try the salary tools, G.O. hub, official portals, or helplines.', lang, links);
}

function retrievalReply(matches: ScoredEntry[], lang: 'en' | 'te'): EbujjiReply {
  const top = matches[0];
  const related = matches.slice(1).filter((match) => match.entry.category !== top.entry.category).slice(0, 2);
  const title = lang === 'te' ? top.entry.titleTe : top.entry.titleEn;
  const body = lang === 'te' ? top.entry.bodyTe : top.entry.bodyEn;
  const shortBody = body.split(/[.!?।]/u).map((part) => part.trim()).find(Boolean) ?? body;
  const relatedTitles = related.map((match) => lang === 'te' ? match.entry.titleTe : match.entry.titleEn);
  const text = [
    `${title}: ${shortBody}`,
    ...(relatedTitles.length ? [lang === 'te' ? `ఇంకా సంబంధితవి: ${relatedTitles.join('; ')}.` : `Also related: ${relatedTitles.join('; ')}.`] : []),
  ].join(' ');
  const links = [top.entry.link, ...related.map((match) => match.entry.link)].filter(
    (link): link is EbujjiActionLink => link !== undefined,
  );
  return reply(text, lang, links, top.entry.badge);
}

export function askEbujji(
  query: string,
  preferred: EbujjiResponseLang,
  siteLang: 'en' | 'te',
): EbujjiReply {
  const lang = detectQueryLang(query, preferred, siteLang);
  const trimmedQuery = query.trim();
  if (isGreetingOrIdentity(trimmedQuery)) return greetingReply(lang);

  const calculation = calculatorReply(trimmedQuery, lang);
  if (calculation) return calculation;

  const matches = search(trimmedQuery);
  if (matches.length === 0) return fallbackReply(lang);
  return retrievalReply(matches, lang);
}

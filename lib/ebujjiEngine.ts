import {
  EBUJJI_QUICK_TOPICS,
  EBUJJI_TANGLISH_TELUGU_HINTS,
  type EbujjiActionLink,
  type EbujjiQuickTopic,
} from '@/data/ebujjiKnowledge';
import { BILL_OBJECTIONS } from '@/data/billObjectionsData';
import { DDO_COMPLIANCE_CALENDAR } from '@/data/ddoCalendarData';
import { DAILY_OFFICE_NOTES } from '@/data/dailyRulesData';
import { EBUJJI_FAQ_PACK, EBUJJI_SYNONYM_GROUPS } from '@/data/ebujjiFaqPack';
import { GO_INTELLIGENCE_ENTRIES } from '@/data/goIntelligenceData';
import { HELPLINE_TRIAGE_ITEMS } from '@/data/helplineTriageData';
import { ALL_IFMS_TUTORIALS } from '@/data/ifmsTutorials';
import { TREASURY_CHECKLISTS } from '@/data/officeUtilitiesData';
import {
  getTgAdditionalPensionPct,
  getTgProfessionTaxMonthly,
  NEHS_CONTRIBUTION_RATE,
  NEHS_GO_TIMELINE,
  NEHS_ROOM_SLABS,
  stepMasterScale,
  TG_COMMON_CADRES,
  TG_COMMUTATION_FACTORS,
  TG_DA_SLABS,
  TG_HRA_SLABS,
  TG_REQUIRED_IT_SECTIONS,
  UGC_DA_SLABS,
  UGC_PAY_LEVELS,
} from '@/data/tgPayScaleData';
import { OFFICE_GLOSSARY } from '@/data/officeGlossaryData';
import { OFFICIAL_SOURCES } from '@/data/officialSources';
import { OFFICIAL_TG_PDFS } from '@/data/officialPdfs';
import { SERVICE_LETTER_TEMPLATES } from '@/data/serviceLetterTemplates';
import { SR_AUDIT_ITEMS } from '@/data/srAuditData';
import { TAX_SAVING_GUIDE } from '@/data/taxGuideData';
import { TG_EMPLOYEE_BOOKS, TGPSC_DEPARTMENTAL_TESTS } from '@/data/tgKnowledgeBaseData';
import { TG_HOLIDAY_AND_IFMIS_CALENDAR } from '@/data/tgHolidayCalendar';
import { resolveTgPincode } from '@/data/telanganaPincodes';
import { RULE_ASSIGNMENT_MODULES } from '@/data/ruleAssignmentsData';
import { VIMEO_VIDEOS } from '@/data/vimeoCatalog';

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

const speechAcronyms: Array<[RegExp, string]> = [
  [/\bd\s+a\b/giu, 'da'],
  [/\bh\s+r\s+a\b/giu, 'hra'],
  [/\bn\s+e\s+h\s+s\b/giu, 'nehs'],
  [/\be\s+h\s+s\b/giu, 'ehs'],
  [/\bf\s+r\s+22\b/giu, 'fr22b'],
  [/\bfr\s+22\s+b\b/giu, 'fr22b'],
  [/\bfr\s+22b\b/giu, 'fr22b'],
  [/\bg\s+o\b/giu, 'go'],
  [/\bc\s+p\s+s\b/giu, 'cps'],
  [/\bg\s+p\s+f\b/giu, 'gpf'],
  [/\bp\s+t\b/giu, 'pt'],
  [/\bl\s+p\s+c\b/giu, 'lpc'],
  [/\bh\s+o\s+a\b/giu, 'hoa'],
  [/\bd\s+n\s+i\b/giu, 'dni'],
  [/\br\s+t\s+i\b/giu, 'rti'],
  [/\bt\s+g\s+i\s+c\b/giu, 'tgic'],
  [/\bt\s+g\s+l\s+i\b/giu, 'tgli'],
  [/\bt\s+s\s+g\s+l\s+i\b/giu, 'tsgli'],
  [/\bi\s+f\s+m\s+i\s+s\b/giu, 'ifmis'],
  [/\b80\s+ccd\b/giu, '80ccd'],
  [/\b10\s+e\b/giu, '10e'],
  [/\bform\s+47\b/giu, 'form-47'],
  [/\bpc\s+008\b/giu, 'pc-008'],
  [/\bpc\s+141\b/giu, 'pc-141'],
];

function cleanVoiceText(value: string): string {
  return speechAcronyms.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);
}

function stemToken(token: string): string {
  if (!/^[a-z]{4,}$/u.test(token)) return token;
  if (token.endsWith('ies') && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token === 'retirement') return 'retire';
  if (token.endsWith('ing') && token.length > 6) {
    const base = token.slice(0, -3);
    return base.endsWith('r') ? `${base}e` : base;
  }
  if (token.endsWith('ed') && token.length > 5) return token.slice(0, -2);
  if (token.endsWith('es') && token.length > 5) return token.slice(0, -2);
  if (token.endsWith('s') && !token.endsWith('ss') && token.length > 4) return token.slice(0, -1);
  return token;
}

function tokenize(value: string): string[] {
  return (cleanVoiceText(value).toLocaleLowerCase().match(/[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu) ?? [])
    .map(stemToken)
    .filter((token) => !stopWords.has(token));
}

function normalizeText(value: string): string {
  return cleanVoiceText(value).toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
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
  ...EBUJJI_FAQ_PACK.map((item) => ({
    titleEn: item.questionEn,
    titleTe: item.questionTe,
    bodyEn: item.answerEn,
    bodyTe: item.answerTe,
    keywords: [item.id, ...item.keywords],
    ...(item.links[0] ? { link: item.links[0] } : {}),
    category: 'FAQ',
    ...(item.badge ? { badge: item.badge } : {}),
  })),
  ...TG_EMPLOYEE_BOOKS.map((item) =>
    entry(
      item.titleEn,
      item.titleTe,
      `${item.citation} ${item.summaryEn} ${item.keyChaptersEn.join(' ')} ${item.examTipsEn}`,
      `${item.citation} ${item.summaryTe} ${item.keyChaptersTe.join(' ')} ${item.examTipsTe}`,
      [item.id, item.code, item.category, ...item.usedInTests],
      '/departmental-tests',
      'Employee rule books',
    ),
  ),
  ...TREASURY_CHECKLISTS.map((item) =>
    entry(
      item.title,
      item.titleTE,
      `${item.billType} ${item.items.join(' ')}`,
      `${item.billType} ${item.itemsTE.join(' ')}`,
      [item.id, item.billType, item.title],
      '/bill-objections',
      'Treasury checklists',
    ),
  ),
  ...TG_REQUIRED_IT_SECTIONS.map((item) =>
    entry(
      `${item.sec} — ${item.titleEn}`,
      `${item.sec} — ${item.titleTe}`,
      `${item.regime} ${item.limitEn} ${item.noteEn}`,
      `${item.limitEn} ${item.noteTe}`,
      [item.sec, item.titleEn, item.regime],
      '/income-tax-calculator',
      'Income tax sections',
    ),
  ),
  ...TG_COMMON_CADRES.map((item) =>
    entry(
      item.cadre,
      item.cadreTe,
      `Pay range ${item.min} to ${item.max}; common basic pay ${item.defaultBasic}`,
      `బేసిక్ పే పరిధి ${item.min} నుండి ${item.max}; సాధారణ బేసిక్ పే ${item.defaultBasic}`,
      [item.cadre, item.cadreTe],
      '/salary-calculator',
      'Telangana cadres',
    ),
  ),
  ...UGC_PAY_LEVELS.map((item) =>
    entry(
      `UGC Level ${item.id} — ${item.designationEn}`,
      `UGC లెవెల్ ${item.id} — ${item.designationTe}`,
      `${item.oldAgp} entry pay ${item.entryPay}, maximum ${item.maxPay}`,
      `${item.oldAgp} ప్రారంభ పే ${item.entryPay}, గరిష్టం ${item.maxPay}`,
      [item.id, item.oldAgp, item.designationEn, 'ugc', 'pay'],
      '/salary-calculator',
      'UGC pay levels',
    ),
  ),
  ...Object.entries(TG_COMMUTATION_FACTORS).map(([age, factor]) =>
    entry(
      `Pension commutation factor at age ${age}`,
      `${age} ఏళ్ల వయస్సు పెన్షన్ కమ్యూటేషన్ ఫ్యాక్టర్`,
      `Commutation factor ${factor}`,
      `కమ్యూటేషన్ ఫ్యాక్టర్ ${factor}`,
      [age, String(factor), 'pension', 'commutation'],
      '/salary-calculator',
      'Pension commutation factors',
    ),
  ),
  ...NEHS_GO_TIMELINE.map((item) =>
    entry(
      `${item.go} NEHS update`,
      `${item.go} NEHS అప్‌డేట్`,
      `${item.date} ${item.dept} ${item.summaryEn}`,
      `${item.date} ${item.dept} ${item.summaryTe}`,
      [item.go, item.date, item.dept, 'nehs', 'ehs'],
      '/nehs-guide',
      'NEHS timeline',
    ),
  ),
  ...TAX_SAVING_GUIDE.map((item) =>
    entry(
      `${item.section} — ${item.titleEN}`,
      `${item.section} — ${item.titleTE}`,
      `${item.limitText} ${item.detailEN}`,
      `${item.limitText} ${item.detailTE}`,
      [item.id, item.section, item.titleEN],
      '/income-tax-calculator',
      'Tax saving guide',
    ),
  ),
  ...TG_HOLIDAY_AND_IFMIS_CALENDAR.map((item) =>
    entry(
      `${item.date} ${item.nameEN}`,
      `${item.date} ${item.nameTE}`,
      `${item.day} ${item.type}`,
      `${item.day} ${item.type}`,
      [item.date, item.nameEN, item.type],
      '/go-hub',
      'Holiday and IFMIS calendar',
    ),
  ),
  ...VIMEO_VIDEOS.map((item) =>
    entry(
      item.title,
      item.title,
      `${item.category} ${item.durationLabel} ${item.id}`,
      `${item.category} ${item.durationLabel} ${item.id}`,
      [item.id, item.category, item.title],
      item.tutorialSlug ? `/tutorials/${item.tutorialSlug}` : '/guides',
      'Video tutorial',
    ),
  ),
  ...RULE_ASSIGNMENT_MODULES.map((item) =>
    entry(
      item.title,
      item.titleTE,
      `${item.ruleRef} ${item.scenario} ${item.question} ${item.takeaway}`,
      `${item.ruleRef} ${item.scenarioTE} ${item.questionTE} ${item.takeawayTE}`,
      [item.id, item.ruleRef, item.title],
      '/departmental-tests',
      'Rule assignment',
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
    if (link.href === '/go-verify' || link.href.startsWith('/go-verify?') || link.href.startsWith('/go-verify/')) return false;
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

const tanglishHintTokens = new Set([
  ...normalizedHintTokens(),
  'jeetham',
  'vetanam',
  'selavu',
  'pention',
  'bakayi',
]);
const synonymGroups = EBUJJI_SYNONYM_GROUPS.map((group) => new Set(group.flatMap((phrase) => tokenize(phrase))));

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
  const queryTokens = [...new Set(tokenize(query))];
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
      const relatedTokens = synonymGroups
        .filter((group) => group.has(token))
        .flatMap((group) => [...group]);
      for (const related of relatedTokens) {
        if (related !== token && (titleTokens.has(related) || keywordTokens.has(related) || bodyTokens.has(related))) {
          score += 2;
          break;
        }
      }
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

function basicPayNumbers(query: string, minimum = 10000, maximum = 300000): number[] {
  return [...query.matchAll(/\b\d{1,6}(?:,\d{3})*\b/g)]
    .map((match) => Number(match[0].replaceAll(',', '')))
    .filter((amount) => amount >= minimum && amount <= maximum);
}

function calculatorLink(): EbujjiActionLink {
  return { labelEn: 'Salary calculator', labelTe: 'జీతం కాలిక్యులేటర్', href: '/salary-calculator' };
}

function link(labelEn: string, labelTe: string, href: string): EbujjiActionLink {
  return { labelEn, labelTe, href };
}

function dynamicReply(query: string, lang: 'en' | 'te'): EbujjiReply | undefined {
  const pinMatch = /(?:^|[^\d])(50\d{4})(?!\d)/u.exec(query);
  if (pinMatch && Number(pinMatch[1]) >= 500001) {
    const result = resolveTgPincode(pinMatch[1]);
    if (result.status === 'matched' && result.info) {
      const { info } = result;
      return lang === 'te'
        ? reply(`PIN ${result.pin}: ${info.regionTe}. జిల్లాలు: ${info.districts.join(', ')}. వెల్‌నెస్ కేంద్రాలు: ${info.wellnessCentres.join(', ')}.`, lang, [link('NEHS guide', 'NEHS గైడ్', '/nehs-guide')], 'PIN lookup')
        : reply(`PIN ${result.pin}: ${info.regionEn}. Districts: ${info.districts.join(', ')}. Wellness centres: ${info.wellnessCentres.join(', ')}.`, lang, [link('NEHS guide', 'NEHS గైడ్', '/nehs-guide')], 'PIN lookup');
    }
    return lang === 'te'
      ? reply(`PIN ${result.pin} కోసం తెలంగాణ ప్రాంత వివరాలు ఈ సూచికలో లభించలేదు.`, lang, [link('NEHS guide', 'NEHS గైడ్', '/nehs-guide')])
      : reply(`I couldn’t find a Telangana region match for PIN ${result.pin} in this local directory.`, lang, [link('NEHS guide', 'NEHS గైడ్', '/nehs-guide')]);
  }

  if (/(?:this month ddo|current month ddo|today ddo|ee nela ddo)/iu.test(query)) {
    const month = DDO_COMPLIANCE_CALENDAR.find((item) => item.month === new Date().getMonth() + 1);
    if (month) {
      const tasks = lang === 'te' ? month.tasksTe : month.tasksEn;
      const summary = tasks.slice(0, 3).map((task) => `• ${task}`).join(' ');
      return reply(
        lang === 'te' ? `${month.monthTe} DDO పనులు: ${summary}` : `${month.monthEn} DDO tasks: ${summary}`,
        lang,
        [link('G.O. hub', 'G.O. హబ్', '/go-hub')],
        'DDO monthly checklist',
      );
    }
  }

  if (/(?:holiday|festival|cut[\s-]?off|cutoff|deadline|last date|సెలవుదినం|కటాఫ్)/iu.test(query)) {
    const holidays = TG_HOLIDAY_AND_IFMIS_CALENDAR.filter((item) => item.type === 'General Holiday');
    const highlights = holidays.slice(0, 4).map((item) => lang === 'te' ? item.nameTE : item.nameEN).join(', ');
    return lang === 'te'
      ? reply(`IFMIS జీతాల Form-47 లాక్ ప్రతి నెల 20న; సప్లిమెంటరీ/బకాయి విండో 25న. ముఖ్య సెలవులు: ${highlights}.`, lang, [link('G.O. hub', 'G.O. హబ్', '/go-hub')], 'Calendar')
      : reply(`The regular IFMIS Form-47 lock is on the 20th monthly; the supplementary/arrear window is on the 25th. Key Telangana holidays: ${highlights}.`, lang, [link('G.O. hub', 'G.O. హబ్', '/go-hub')], 'Calendar');
  }

  const ageMention = /(?:\bage\b|వయస్సు|ఏళ్ల వయసు)\D{0,8}(\d{2,3})/iu.exec(query);
  const age = ageMention ? Number(ageMention[1]) : undefined;
  if (age !== undefined && age >= 70 && age <= 110) {
    const percentage = getTgAdditionalPensionPct(age);
    return lang === 'te'
      ? reply(`${age} ఏళ్ల వయస్సులో అదనపు పెన్షన్ క్వాంటం ${percentage}%.`, lang, [calculatorLink()], 'Pension age estimate')
      : reply(`At age ${age}, the additional pension quantum is ${percentage}%.`, lang, [calculatorLink()], 'Pension age estimate');
  }

  const amounts = basicPayNumbers(query);
  const amount = amounts[0];
  if (amount !== undefined && /(arrear|bakayi|బకాయి)/iu.test(query)) {
    const monthsMatch = /(?:\bfor\s+)?(\d{1,2})\s*(?:months?|నెలలు)/iu.exec(query);
    const months = monthsMatch ? Math.min(36, Math.max(1, Number(monthsMatch[1]))) : 6;
    const monthly = Math.round(amount * ((40.04 - 37.31) / 100));
    const total = monthly * months;
    const cps = /(cps|nps)/iu.test(query);
    return lang === 'te'
      ? reply(`బేసిక్ పే ${formatAmount(amount)}పై DA తేడా ${formatAmount(monthly)} నెలకు; ${months} నెలలకు సుమారు ${formatAmount(total)}. ${cps ? 'CPSలో 10% ఉద్యోగి రికవరీ వర్తించవచ్చు.' : 'GPF ఉద్యోగులకు బకాయి మొత్తం 100% GPFకు వెళ్తుంది.'}`, lang, [link('Pay fixation', 'పే ఫిక్సేషన్', '/pay-fixation')], 'DA arrear estimate')
      : reply(`On basic pay ${formatAmount(amount)}, the DA-rate difference is ${formatAmount(monthly)} per month, or about ${formatAmount(total)} for ${months} months. ${cps ? 'CPS employees have a 10% employee recovery.' : 'For GPF employees, 100% of the arrear goes to GPF.'}`, lang, [link('Pay fixation', 'పే ఫిక్సేషన్', '/pay-fixation')], 'DA arrear estimate');
  }

  if (amount !== undefined && /(cps|nps)/iu.test(query)) {
    const da = Math.round(amount * 0.4004);
    const pensionablePay = amount + da;
    const employee = Math.round(pensionablePay * 0.1);
    const employer = Math.round(pensionablePay * 0.14);
    return lang === 'te'
      ? reply(`బేసిక్ ${formatAmount(amount)} + DA ${formatAmount(da)}; CPS ఉద్యోగి 10% ${formatAmount(employee)}, ప్రభుత్వ 14% ${formatAmount(employer)} (Sec 80CCD(2) అర్హత).`, lang, [calculatorLink()], 'CPS estimate')
      : reply(`Basic ${formatAmount(amount)} + DA ${formatAmount(da)}; CPS employee 10% is ${formatAmount(employee)} and government 14% is ${formatAmount(employer)} (eligible under Sec 80CCD(2)).`, lang, [calculatorLink()], 'CPS estimate');
  }

  if (amount !== undefined && /(increment|ఇంక్రిమెంట్)/iu.test(query)) {
    const next = stepMasterScale(amount, 1);
    const increment = Math.max(0, next - amount);
    return lang === 'te'
      ? reply(`RPS 2020 ప్రకారం బేసిక్ పే ${formatAmount(amount)} → తదుపరి స్టేజ్ ${formatAmount(next)}; పెరుగుదల ${formatAmount(increment)}.`, lang, [calculatorLink()], 'Increment estimate')
      : reply(`Under the RPS 2020 master scale, basic pay ${formatAmount(amount)} → next stage ${formatAmount(next)}; increase ${formatAmount(increment)}.`, lang, [calculatorLink()], 'Increment estimate');
  }

  if (amount !== undefined && /(pension|పెన్షన్)/iu.test(query) && amount >= 15000 && amount <= 250000) {
    const basicPension = Math.round(amount * 0.5);
    const dr = Math.round(basicPension * 0.4004);
    const reduction = Math.round(basicPension * 0.4);
    const ageFactor = age !== undefined ? TG_COMMUTATION_FACTORS[age] : undefined;
    const factorText = ageFactor ? ` Commutation factor at age ${age}: ${ageFactor}.` : '';
    return lang === 'te'
      ? reply(`అంచనా బేసిక్ పెన్షన్ ${formatAmount(basicPension)}; 40.04% DR ${formatAmount(dr)}. గరిష్ట 40% కమ్యూటేషన్ ${formatAmount(reduction)} పెన్షన్ తగ్గింపును కలిగిస్తుంది.${factorText}`, lang, [calculatorLink()], 'Pension estimate')
      : reply(`Estimated basic pension is ${formatAmount(basicPension)}; DR at 40.04% is ${formatAmount(dr)}. Maximum 40% commutation reduces pension by ${formatAmount(reduction)}.${factorText}`, lang, [calculatorLink()], 'Pension estimate');
  }

  const salaryQuery = /(salary|payslip|pay|jeetham|vetanam|జీతం|take\s*home|gross|net)/iu.test(query);
  const salaryBasic = basicPayNumbers(query, 19000, 162070)[0];
  if (salaryQuery && salaryBasic !== undefined) {
    const hraRate = /(ghmc|hyd|hyderabad)/iu.test(query) ? 24 : /(district|town)/iu.test(query) ? 13 : /(village|mandal)/iu.test(query) ? 11 : 17;
    const da = Math.round(salaryBasic * 0.4004);
    const hra = Math.round(salaryBasic * hraRate / 100);
    const gross = salaryBasic + da + hra;
    const cps = Math.round((salaryBasic + da) * 0.1);
    const nehs = Math.round(salaryBasic * NEHS_CONTRIBUTION_RATE);
    const pt = getTgProfessionTaxMonthly(gross);
    const net = gross - cps - nehs - pt;
    return lang === 'te'
      ? reply(`సుమారు నెలవారీ స్లిప్: బేసిక్ ${formatAmount(salaryBasic)}, DA ${formatAmount(da)}, HRA ${hraRate}% (${formatAmount(hra)}); గ్రాస్ ${formatAmount(gross)}, CPS ${formatAmount(cps)}, NEHS ${formatAmount(nehs)}, PT ${formatAmount(pt)} తర్వాత చేతికి ${formatAmount(net)}. TSGLI/GIS/TDS/లోన్లు మినహా అంచనా మాత్రమే.`, lang, [calculatorLink()], 'Approximate payslip')
      : reply(`Approximate monthly payslip: basic ${formatAmount(salaryBasic)}, DA ${formatAmount(da)}, HRA ${hraRate}% (${formatAmount(hra)}); gross ${formatAmount(gross)} less CPS ${formatAmount(cps)}, NEHS ${formatAmount(nehs)} and PT ${formatAmount(pt)} gives estimated take-home ${formatAmount(net)}. Excludes TSGLI/GIS/TDS/loans.`, lang, [calculatorLink()], 'Approximate payslip');
  }

  const basic = basicPayNumbers(query)[0];
  if (basic === undefined) return undefined;
  if (/(nehs|ehs|health|హెల్త్)/iu.test(query)) {
    const monthly = Math.round(basic * NEHS_CONTRIBUTION_RATE);
    return lang === 'te'
      ? reply(`బేసిక్ పే ${formatAmount(basic)}పై NEHS నెలవారీ 1.5% కోత ${formatAmount(monthly)}.`, lang, [link('NEHS guide', 'NEHS గైడ్', '/nehs-guide')], 'NEHS estimate')
      : reply(`At basic pay ${formatAmount(basic)}, the NEHS monthly 1.5% contribution is ${formatAmount(monthly)}.`, lang, [link('NEHS guide', 'NEHS గైడ్', '/nehs-guide')], 'NEHS estimate');
  }
  if (/(?:\bda\b|dearness|కరువు|డీఏ)/iu.test(query)) {
    const currentRate = TG_DA_SLABS.find((slab) => slab.ratePercent === 40.04)?.ratePercent ?? 40.04;
    const previousRate = TG_DA_SLABS.find((slab) => slab.ratePercent === 37.31)?.ratePercent ?? 37.31;
    const current = Math.round(basic * currentRate / 100);
    const previous = Math.round(basic * previousRate / 100);
    const delta = current - previous;
    const isUgc = /(ugc|lecturer|professor)/iu.test(query);
    const ugcRate = UGC_DA_SLABS.find((slab) => slab.ratePercent === 53)?.ratePercent ?? 53;
    const ugcTextEn = isUgc ? ` UGC DA at ${ugcRate}% is ${formatAmount(Math.round(basic * ugcRate / 100))}.` : '';
    const ugcTextTe = isUgc ? ` UGC DA ${ugcRate}% ప్రకారం ${formatAmount(Math.round(basic * ugcRate / 100))}.` : '';
    return lang === 'te'
      ? reply(`బేసిక్ పే ${formatAmount(basic)}పై DA ${currentRate}% = ${formatAmount(current)}; మునుపటి ${previousRate}% = ${formatAmount(previous)}. నెలవారీ తేడా ${formatAmount(delta)}.${ugcTextTe}`, lang, [calculatorLink()], 'DA estimate')
      : reply(`On basic pay ${formatAmount(basic)}, DA at ${currentRate}% is ${formatAmount(current)}; the previous ${previousRate}% was ${formatAmount(previous)}. Monthly difference: ${formatAmount(delta)}.${ugcTextEn}`, lang, [calculatorLink()], 'DA estimate');
  }
  if (/\bhra\b/iu.test(query)) {
    const rates = TG_HRA_SLABS.map((slab) => `${slab.pct}% ${formatAmount(Math.round(basic * slab.pct / 100))}`);
    return lang === 'te'
      ? reply(`బేసిక్ పే ${formatAmount(basic)}పై HRA: ${rates.join(' · ')}.`, lang, [calculatorLink()], 'HRA estimate')
      : reply(`HRA on basic pay ${formatAmount(basic)}: ${rates.join(' · ')}.`, lang, [calculatorLink()], 'HRA estimate');
  }
  if (/(profession\s*tax|\bpt\b)/iu.test(query)) {
    const tax = getTgProfessionTaxMonthly(basic);
    return lang === 'te'
      ? reply(`నెలవారీ స్థూల వేతనం ${formatAmount(basic)}కు తెలంగాణ ప్రొఫెషన్ ట్యాక్స్ ${formatAmount(tax)}.`, lang, [calculatorLink()], 'Profession tax estimate')
      : reply(`For monthly gross pay of ${formatAmount(basic)}, Telangana profession tax is ${formatAmount(tax)}.`, lang, [calculatorLink()], 'Profession tax estimate');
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

function fallbackReply(lang: 'en' | 'te', query: string): EbujjiReply {
  const urlCheck = /(url|link|website|site|scam|apk|వెబ్‌సైట్|లింక్)/iu.test(query);
  const links: EbujjiActionLink[] = [
    { labelEn: 'Salary calculator', labelTe: 'జీతం కాలిక్యులేటర్', href: '/salary-calculator' },
    { labelEn: 'G.O. hub', labelTe: 'G.O. హబ్', href: '/go-hub' },
    urlCheck
      ? { labelEn: 'Check a URL', labelTe: 'URL తనిఖీ', href: '/url-check' }
      : { labelEn: 'NEHS guide', labelTe: 'NEHS గైడ్', href: '/nehs-guide' },
  ];
  return lang === 'te'
    ? reply('ఈ ప్రశ్నకు సరిపడే ఫలితం దొరకలేదు. ఉదాహరణకు “నా జీతం 45,960 లెక్కించు” లేదా “ఈ నెల DDO పనులు ఏమిటి?” అని అడగండి.', lang, links)
    : reply('I couldn’t find a close match. Try “estimate salary for 45,960” or “what are this month’s DDO tasks?”', lang, links);
}

function retrievalReply(matches: ScoredEntry[], lang: 'en' | 'te'): EbujjiReply {
  const top = matches[0];
  const related = matches.slice(1).filter((match) => match.entry.category !== top.entry.category).slice(0, 2);
  const title = lang === 'te' ? top.entry.titleTe : top.entry.titleEn;
  const body = lang === 'te' ? top.entry.bodyTe : top.entry.bodyEn;
  const shortBody = body.split(/[.!?।]/u).map((part) => part.trim()).find(Boolean) ?? body;
  const text = `${title}: ${shortBody}`;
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

  const cleanedQuery = cleanVoiceText(trimmedQuery);
  const dynamic = dynamicReply(cleanedQuery, lang);
  if (dynamic) return dynamic;

  const matches = search(trimmedQuery);
  if (matches.length === 0) return fallbackReply(lang, trimmedQuery);
  return retrievalReply(matches, lang);
}

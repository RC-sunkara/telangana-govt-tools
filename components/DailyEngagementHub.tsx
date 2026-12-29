'use client';

import { useState, useSyncExternalStore, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Printer,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { DAILY_OFFICE_NOTES } from '@/data/dailyRulesData';
import { SR_AUDIT_ITEMS } from '@/data/srAuditData';
import { DDO_COMPLIANCE_CALENDAR } from '@/data/ddoCalendarData';
import { OFFICE_GLOSSARY, type GlossaryTerm } from '@/data/officeGlossaryData';
import { TG_HOLIDAY_AND_IFMIS_CALENDAR } from '@/data/tgHolidayCalendar';

type SubTab = 'daily' | 'sr-audit' | 'calendar' | 'glossary';
type GlossaryCategory = GlossaryTerm['category'];

const AUDIT_STAGES = ['Joining', 'Mid-Career', 'Pre-Retirement'] as const;
const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Pay & Tax',
  'Leave & Service',
  'Treasury & IFMIS',
  'Pension & Schemes',
];

const emptySubscribe = () => () => {};

function subscribeToDateChanges(onStoreChange: () => void) {
  window.addEventListener('focus', onStoreChange);
  document.addEventListener('visibilitychange', onStoreChange);

  return () => {
    window.removeEventListener('focus', onStoreChange);
    document.removeEventListener('visibilitychange', onStoreChange);
  };
}

function getTodayNoteIndex() {
  const today = new Date();
  const dayOfYear = Math.floor(
    (Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) -
      Date.UTC(today.getFullYear(), 0, 0)) /
      86_400_000,
  );
  return dayOfYear % DAILY_OFFICE_NOTES.length;
}

function getCurrentMonth() {
  return new Date().getMonth() + 1;
}

function useSpeechAvailability() {
  const available = useSyncExternalStore(
    emptySubscribe,
    () =>
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined',
    () => false,
  );

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return available;
}

function speak(text: string, language: 'en' | 'te') {
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language === 'te' ? 'te-IN' : 'en-IN';
  window.speechSynthesis.speak(utterance);
}

export default function DailyEngagementHub() {
  const { lang } = useLanguage();
  const [activeTab, setActiveTab] = useState<SubTab>('daily');
  const todayNoteIndex = useSyncExternalStore(
    subscribeToDateChanges,
    getTodayNoteIndex,
    () => 0,
  );
  const currentMonth = useSyncExternalStore(
    subscribeToDateChanges,
    getCurrentMonth,
    () => 1,
  );

  const tabs: {
    id: SubTab;
    icon: typeof BookOpen;
    labelEn: string;
    labelTe: string;
  }[] = [
    { id: 'daily', icon: BookOpen, labelEn: 'Daily Office Note', labelTe: 'రోజువారీ కార్యాలయ నోట్' },
    { id: 'sr-audit', icon: ClipboardCheck, labelEn: 'Anonymous SR Self-Audit', labelTe: 'అనామక SR స్వీయ తనిఖీ' },
    { id: 'calendar', icon: CalendarDays, labelEn: 'DDO Calendar & Leave Bridge', labelTe: 'DDO క్యాలెండర్ & సెలవు బ్రిడ్జ్' },
    { id: 'glossary', icon: Search, labelEn: 'Plain-Telugu Glossary', labelTe: 'సరళ తెలుగు పదకోశం' },
  ];

  return (
    <section className="space-y-5">
      <div className="neu-raised rounded-3xl p-4 sm:p-5">
        <div
          className="neu-inset-sm flex flex-wrap gap-2 rounded-2xl p-2"
          role="tablist"
          aria-label={lang === 'te' ? 'రోజువారీ కార్యాలయ సాధనాలు' : 'Daily office tools'}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`daily-hub-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`daily-hub-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`neu-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${
                  selected ? 'neu-btn-emerald' : 'text-slate-700'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'te' ? tab.labelTe : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`daily-hub-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`daily-hub-tab-${activeTab}`}
        className="min-w-0"
      >
        {activeTab === 'daily' && (
          <DailyNotePanel lang={lang} todayIndex={todayNoteIndex} />
        )}
        {activeTab === 'sr-audit' && <SrAuditPanel lang={lang} />}
        {activeTab === 'calendar' && (
          <CalendarPanel lang={lang} currentMonth={currentMonth} />
        )}
        {activeTab === 'glossary' && <GlossaryPanel lang={lang} />}
      </div>
    </section>
  );
}

function DailyNotePanel({
  lang,
  todayIndex,
}: {
  lang: 'en' | 'te';
  todayIndex: number;
}) {
  const [browsedIndex, setBrowsedIndex] = useState<number | null>(null);
  const [answer, setAnswer] = useState<number | null>(null);
  const speechAvailable = useSpeechAvailability();
  const currentIndex = browsedIndex ?? todayIndex;
  const note = DAILY_OFFICE_NOTES[currentIndex];
  const isCorrect = answer === note.correctIndex;

  const moveCard = (direction: -1 | 1) => {
    setBrowsedIndex((currentIndex + direction + DAILY_OFFICE_NOTES.length) % DAILY_OFFICE_NOTES.length);
    setAnswer(null);
  };

  return (
    <div className="space-y-5">
      <article className="neu-raised rounded-3xl p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-900">
              {lang === 'te' ? note.topicTe : note.topicEn}
            </span>
            <h2 className="text-xl font-extrabold leading-tight text-slate-900 sm:text-2xl">
              {lang === 'te' ? note.titleTe : note.titleEn}
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {lang === 'te' ? 'నియమ సూచన:' : 'Rule reference:'} {note.ruleRef}
            </p>
          </div>
          {speechAvailable && (
            <button
              type="button"
              onClick={() =>
                speak(
                  `${lang === 'te' ? note.titleTe : note.titleEn}. ${
                    lang === 'te' ? note.summaryTe : note.summaryEn
                  }`,
                  lang,
                )
              }
              className="neu-btn inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-700"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              {lang === 'te' ? 'వినండి' : 'Read aloud'}
            </button>
          )}
        </div>

        <p className="neu-inset mt-5 rounded-2xl p-4 text-sm leading-relaxed text-slate-800 sm:p-5">
          {lang === 'te' ? note.summaryTe : note.summaryEn}
        </p>

        <div className="mt-5 border-t border-slate-200 pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-extrabold text-slate-900">
              {lang === 'te' ? note.questionTe : note.questionEn}
            </h3>
            <span className="neu-inset-sm rounded-full px-3 py-1 text-[11px] font-bold text-slate-600">
              {lang === 'te'
                ? `కార్డ్ ${currentIndex + 1} / ${DAILY_OFFICE_NOTES.length}`
                : `Card ${currentIndex + 1} of ${DAILY_OFFICE_NOTES.length}`}
            </span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {note.optionsEn.map((optionEn, optionIndex) => {
              const selected = answer === optionIndex;
              const correctOption = answer !== null && optionIndex === note.correctIndex;
              const wrongSelection = selected && !isCorrect;
              return (
                <button
                  key={`${note.id}-${optionIndex}`}
                  type="button"
                  disabled={answer !== null}
                  aria-pressed={selected}
                  onClick={() => setAnswer(optionIndex)}
                  className={`flex min-h-[46px] items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors disabled:cursor-default ${
                    correctOption
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                      : wrongSelection
                        ? 'border-rose-400 bg-rose-50 text-rose-900'
                        : 'border-slate-200 bg-white/70 text-slate-800 hover:border-emerald-400'
                  }`}
                >
                  <span>{lang === 'te' ? note.optionsTe[optionIndex] : optionEn}</span>
                  {correctOption && (
                    <>
                      <span className="sr-only">Correct</span>
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                    </>
                  )}
                  {wrongSelection && (
                    <>
                      <span className="sr-only">Incorrect</span>
                      <XCircle className="h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
                    </>
                  )}
                </button>
              );
            })}
          </div>
          {answer !== null && (
            <div
              className={`mt-3 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
                isCorrect
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-amber-200 bg-amber-50 text-amber-950'
              }`}
            >
              <span className="font-extrabold">
                {isCorrect
                  ? lang === 'te'
                    ? 'సరైన సమాధానం! '
                    : 'Correct! '
                  : lang === 'te'
                    ? 'వివరణ: '
                    : 'Explanation: '}
              </span>
              {lang === 'te' ? note.explanationTe : note.explanationEn}
            </div>
          )}
        </div>
      </article>

      <div className="neu-raised flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900">
            {lang === 'te' ? `మొత్తం ${DAILY_OFFICE_NOTES.length} కార్డులు చూడండి` : `Browse all ${DAILY_OFFICE_NOTES.length}`}
          </h3>
          <p className="text-xs text-slate-600">
            {lang === 'te' ? 'మునుపటి లేదా తదుపరి కార్యాలయ నోట్‌కు వెళ్లండి.' : 'Move through the daily office notes in order.'}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => moveCard(-1)}
            className="neu-btn-slate inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {lang === 'te' ? 'మునుపటి' : 'Prev'}
          </button>
          <button
            type="button"
            onClick={() => moveCard(1)}
            className="neu-btn-emerald inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold"
          >
            {lang === 'te' ? 'తదుపరి' : 'Next'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

function SrAuditPanel({ lang }: { lang: 'en' | 'te' }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const checkedCount = SR_AUDIT_ITEMS.reduce(
    (count, item) => count + (checked[item.id] ? 1 : 0),
    0,
  );

  return (
    <div className="space-y-5">
      <div className="neu-raised flex flex-col gap-4 rounded-3xl p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">
              {lang === 'te' ? '30-పాయింట్ల SR స్వీయ తనిఖీ' : '30-Point SR Self-Audit'}
            </h2>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-900">
              {checkedCount} / {SR_AUDIT_ITEMS.length}
            </span>
          </div>
          <p className="mb-3 text-xs leading-relaxed text-slate-600">
            {lang === 'te'
              ? 'టిక్‌లు ఈ పేజీ తెరిచి ఉన్నంతవరకే ఉంటాయి; ఎక్కడా నిల్వ చేయబడవు.'
              : 'Ticks stay in memory only while this page is open. They are not saved or sent.'}
          </p>
          <div
            className="neu-inset h-3 overflow-hidden rounded-full"
            role="progressbar"
            aria-label={lang === 'te' ? 'తనిఖీ పురోగతి' : 'Audit progress'}
            aria-valuemin={0}
            aria-valuemax={SR_AUDIT_ITEMS.length}
            aria-valuenow={checkedCount}
          >
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width]"
              style={{ width: `${(checkedCount / SR_AUDIT_ITEMS.length) * 100}%` }}
            />
          </div>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setChecked({})}
            className="neu-btn-slate inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {lang === 'te' ? 'టిక్‌లు రీసెట్' : 'Reset Ticks'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="neu-btn-emerald inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {lang === 'te' ? 'చర్యల షీట్ ప్రింట్' : 'Print Action Sheet'}
          </button>
        </div>
      </div>

      <div className="print-only-area space-y-5">
        <header className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900">
            {lang === 'te' ? 'సర్వీస్ రిజిస్టర్ చర్యల షీట్' : 'Service Register Action Sheet'}
          </h2>
          <div className="grid gap-2 text-sm text-slate-800 sm:grid-cols-2">
            <p>{lang === 'te' ? 'ఉద్యోగి పేరు: ____________________' : 'Employee Name: ____________________'}</p>
            <p>{lang === 'te' ? 'తేదీ: ____________________' : 'Date: ____________________'}</p>
          </div>
        </header>
        <div className="grid gap-4 lg:grid-cols-3">
          {AUDIT_STAGES.map((stage) => {
            const items = SR_AUDIT_ITEMS.filter((item) => item.stage === stage);
            return (
              <section key={stage} className="neu-raised print-avoid-break rounded-2xl p-4">
                <h3 className="mb-3 text-base font-extrabold text-slate-900">
                  {stage === 'Joining'
                    ? lang === 'te'
                      ? 'చేరిక'
                      : 'Joining'
                    : stage === 'Mid-Career'
                      ? lang === 'te'
                        ? 'మధ్య-కెరీర్'
                        : 'Mid-Career'
                      : lang === 'te'
                        ? 'పదవీ విరమణకు ముందు'
                        : 'Pre-Retirement'}
                </h3>
                <ul className="space-y-3">
                  {items.map((item) => (
                    <li key={item.id} className="flex gap-2.5 text-xs leading-relaxed text-slate-800">
                      <input
                        type="checkbox"
                        checked={Boolean(checked[item.id])}
                        onChange={() =>
                          setChecked((previous) => ({
                            ...previous,
                            [item.id]: !previous[item.id],
                          }))
                        }
                        aria-label={lang === 'te' ? item.checkTe : item.checkEn}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                      />
                      <span>
                        <span className="font-bold">{lang === 'te' ? item.checkTe : item.checkEn}</span>
                        <span className="mt-1 block text-slate-600">
                          {lang === 'te' ? item.whyTe : item.whyEn}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function CalendarPanel({
  lang,
  currentMonth,
}: {
  lang: 'en' | 'te';
  currentMonth: number;
}) {
  const [clCount, setClCount] = useState(1);
  const generalHolidays = TG_HOLIDAY_AND_IFMIS_CALENDAR.filter(
    (item) => item.type === 'General Holiday',
  );
  const bridgeHolidays = generalHolidays.filter((holiday) =>
    ['Tue', 'Wed', 'Thu'].includes(holiday.day),
  );

  return (
    <div className="space-y-5">
      <section className="neu-raised rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {lang === 'te' ? '12 నెలల DDO అనుసరణ క్యాలెండర్' : '12-Month DDO Compliance Calendar'}
            </h2>
            <p className="mt-1 text-xs font-bold text-amber-800">
              {lang === 'te'
                ? 'సూచనాత్మకం — వార్షిక Finance/IFMIS సర్క్యులర్లను ధృవీకరించండి'
                : 'Indicative — verify annual Finance/IFMIS circulars'}
            </p>
          </div>
          <span className="neu-inset-sm inline-flex w-fit rounded-full px-3 py-1 text-xs font-bold text-slate-600">
            {lang === 'te' ? 'ప్రస్తుత నెల హైలైట్ చేయబడింది' : 'Current month highlighted'}
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {DDO_COMPLIANCE_CALENDAR.map((item) => {
            const isCurrent = item.month === currentMonth;
            return (
              <article
                key={item.month}
                aria-current={isCurrent ? 'date' : undefined}
                className={`rounded-2xl border p-4 ${
                  isCurrent
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-300'
                    : 'border-slate-200 bg-white/70'
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="font-extrabold text-slate-900">
                    {lang === 'te' ? item.monthTe : item.monthEn}
                  </h3>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2 py-1 text-[10px] font-extrabold text-white">
                      <Check className="h-3 w-3" aria-hidden="true" />
                      {lang === 'te' ? 'ఈ నెల' : 'This month'}
                    </span>
                  )}
                </div>
                <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
                  {item.tasksEn.map((task, index) => (
                    <li key={`${item.month}-${index}`} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
                      <span>{lang === 'te' ? item.tasksTe[index] : task}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-slate-200 pt-2 text-[11px] leading-relaxed text-slate-500">
                  {lang === 'te' ? item.noteTe : item.noteEn}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="neu-raised rounded-3xl p-5 sm:p-6">
        <div className="mb-4">
          <h2 className="text-lg font-extrabold text-slate-900">
            {lang === 'te' ? 'సెలవు బ్రిడ్జ్ ప్లానర్' : 'Leave Bridge Planner'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {lang === 'te'
              ? 'సాధారణ సెలవు పక్కన CL సంఖ్యను ఎంచుకుని, సాధ్యమైన బ్రిడ్జ్ సూచనలు చూడండి.'
              : 'Choose a CL count and review possible bridges around General Holidays.'}
          </p>
        </div>
        <div className="neu-inset-sm rounded-2xl p-4">
          <label htmlFor="leave-bridge-cl-count" className="mb-2 flex items-center justify-between gap-2 text-sm font-bold text-slate-800">
            <span>{lang === 'te' ? 'CL సంఖ్య' : 'Casual Leave count'}</span>
            <output htmlFor="leave-bridge-cl-count" className="rounded-lg bg-white px-2.5 py-1 font-extrabold text-emerald-800">
              {clCount} {lang === 'te' ? 'రోజులు' : clCount === 1 ? 'day' : 'days'}
            </output>
          </label>
          <input
            id="leave-bridge-cl-count"
            type="range"
            min={1}
            max={5}
            step={1}
            value={clCount}
            onChange={(event) => setClCount(Number(event.target.value))}
            className="w-full accent-emerald-600"
          />
          <div className="mt-1 flex justify-between text-[10px] font-semibold text-slate-500">
            <span>1</span>
            <span>5</span>
          </div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {bridgeHolidays.map((holiday) => (
            <article key={`${holiday.date}-${holiday.nameEN}`} className="neu-inset-sm rounded-2xl p-4">
              <p className="text-sm font-extrabold text-slate-900">
                {lang === 'te' ? holiday.nameTE : holiday.nameEN}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-500">
                {holiday.date} · {holiday.day}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-700">
                {clCount <= 2
                  ? lang === 'te'
                    ? `${holiday.day} సెలవుకు ముందు లేదా తర్వాత ${clCount} CL రోజును ఉంచి పొడవైన విరామాన్ని ప్లాన్ చేయండి.`
                    : `Consider placing ${clCount} CL day${clCount === 1 ? '' : 's'} before or after this ${holiday.day} holiday for a longer break.`
                  : lang === 'te'
                    ? `${holiday.day} సెలవుకు ఇరువైపులా ${clCount} CL రోజులను ప్రణాళిక చేయవచ్చు; కార్యాలయ పనులు, ఆమోదాన్ని ముందుగా తనిఖీ చేయండి.`
                    : `You can plan ${clCount} CL days around this ${holiday.day} holiday; check office workload and approval first.`}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-3 text-xs font-semibold text-amber-800">
          {lang === 'te'
            ? 'దరఖాస్తు చేసే ముందు స్థానిక కార్యాలయ ఐచ్ఛిక సెలవులను ధృవీకరించండి.'
            : 'Verify local office optional holidays before applying.'}
        </p>
        <div className="mt-4">
          <Link
            href="/leave-applications"
            className="neu-btn-emerald inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold"
          >
            {lang === 'te' ? 'సెలవు టెంప్లేట్లు తెరవండి' : 'Open Leave Templates'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function GlossaryPanel({ lang }: { lang: 'en' | 'te' }) {
  const [category, setCategory] = useState<GlossaryCategory | 'All'>('All');
  const [query, setQuery] = useState('');
  const speechAvailable = useSpeechAvailability();
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredTerms = OFFICE_GLOSSARY.filter((term) => {
    if (category !== 'All' && term.category !== category) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return [
      term.abbr,
      term.termEn,
      term.termTe,
      term.meaningEn,
      term.meaningTe,
      term.exampleEn,
      term.category,
      term.id,
    ].some((value) => value.toLocaleLowerCase().includes(normalizedQuery));
  });

  return (
    <div className="space-y-5">
      <section className="neu-raised rounded-3xl p-5 sm:p-6">
        <div className="mb-4">
          <h2 className="text-xl font-extrabold text-slate-900">
            {lang === 'te' ? 'సరళ తెలుగు కార్యాలయ పదకోశం' : 'Plain-Telugu Office Glossary'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {lang === 'te'
              ? 'సంక్షిప్త రూపం, ఇంగ్లీష్ లేదా తెలుగు పదంతో వెంటనే వెతకండి.'
              : 'Search instantly by abbreviation, English term, or Telugu term.'}
          </p>
        </div>
        <label className="relative block">
          <span className="sr-only">{lang === 'te' ? 'పదకోశం వెతకండి' : 'Search glossary'}</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={lang === 'te' ? 'ఉదా: DDO, సెలవు, pension…' : 'e.g. DDO, leave, pension…'}
            className="neu-inset min-h-[46px] w-full rounded-xl pl-10 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500"
          />
        </label>
        <div className="mt-3 flex flex-wrap gap-2" aria-label={lang === 'te' ? 'వర్గాలు' : 'Categories'}>
          {(['All', ...GLOSSARY_CATEGORIES] as const).map((item) => {
            const selected = category === item;
            const label =
              item === 'All'
                ? lang === 'te'
                  ? 'అన్నీ'
                  : 'All'
                : lang === 'te'
                  ? item === 'Pay & Tax'
                    ? 'వేతనం & పన్ను'
                    : item === 'Leave & Service'
                      ? 'సెలవు & సేవ'
                      : item === 'Treasury & IFMIS'
                        ? 'ట్రెజరీ & IFMIS'
                        : 'పెన్షన్ & పథకాలు'
                  : item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => setCategory(item)}
                className={`neu-btn min-h-[38px] rounded-full px-3 py-1.5 text-xs font-bold ${
                  selected ? 'neu-btn-emerald' : 'text-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {filteredTerms.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredTerms.map((term) => {
            const termTitle = lang === 'te' ? term.termTe : term.termEn;
            const meaning = lang === 'te' ? term.meaningTe : term.meaningEn;
            return (
              <article key={term.id} className="neu-raised flex flex-col rounded-2xl p-4 sm:p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-extrabold text-emerald-900">
                      {term.abbr}
                    </span>
                    <h3 className="mt-2 font-extrabold text-slate-900">{termTitle}</h3>
                  </div>
                  {speechAvailable && (
                    <button
                      type="button"
                      onClick={() => speak(`${termTitle}. ${meaning}`, lang)}
                      aria-label={lang === 'te' ? `${termTitle} వినండి` : `Listen to ${termTitle}`}
                      className="neu-btn inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-700"
                    >
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-slate-700">{meaning}</p>
                <div className="neu-inset-sm mt-4 rounded-xl p-3">
                  <p className="mb-1 text-[10px] font-extrabold uppercase tracking-wide text-slate-500">
                    {lang === 'te' ? 'ఉదాహరణ' : 'Example'}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-700">{term.exampleEn}</p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="neu-raised rounded-2xl p-8 text-center">
          <p className="font-bold text-slate-700">
            {lang === 'te' ? 'సరిపోలే పదాలు కనబడలేదు.' : 'No matching glossary terms found.'}
          </p>
        </div>
      )}
      <p className="text-center text-xs text-slate-500">
        {lang === 'te'
          ? `${filteredTerms.length} పదాలు చూపిస్తున్నాయి`
          : `Showing ${filteredTerms.length} ${filteredTerms.length === 1 ? 'term' : 'terms'}`}
      </p>
    </div>
  );
}

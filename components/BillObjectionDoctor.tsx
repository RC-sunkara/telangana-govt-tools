'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ClipboardCheck,
  Copy,
  FileCheck2,
  Printer,
  Search,
  ShieldAlert,
  Video,
} from 'lucide-react';
import {
  BILL_OBJECTION_CATEGORIES,
  BILL_OBJECTIONS,
  type BillObjectionCategory,
  type BillObjectionItem,
} from '@/data/billObjectionsData';
import { TREASURY_CHECKLISTS } from '@/data/officeUtilitiesData';
import { VIMEO_VIDEOS } from '@/data/vimeoCatalog';
import VimeoPlayerModal, { type VimeoModalVideo } from '@/components/VimeoPlayerModal';
import { useLanguage } from '@/context/LanguageContext';

type DoctorTab = 'objections' | 'checklists';
type CategoryFilter = BillObjectionCategory | 'all';

const CATEGORY_LABELS: Record<BillObjectionCategory, string> = {
  'Salary / Form-47': 'జీతం / Form-47',
  'Arrears / Fixation': 'బకాయిలు / ఫిక్సేషన్',
  'Leave / Medical': 'సెలవు / వైద్యం',
  'Contingent / Works': 'కంటింజెంట్ / పనులు',
  'Pension / GPF / CPS': 'పెన్షన్ / GPF / CPS',
};

function getLocalizedList(en: string[], te: string[], isTelugu: boolean): string[] {
  return isTelugu ? te : en;
}

export default function BillObjectionDoctor() {
  const { lang } = useLanguage();
  const isTelugu = lang === 'te';
  const [tab, setTab] = useState<DoctorTab>('objections');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [activeVideo, setActiveVideo] = useState<VimeoModalVideo | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    },
    []
  );

  const filteredObjections = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return BILL_OBJECTIONS.filter((objection) => {
      if (category !== 'all' && objection.category !== category) return false;
      if (!normalizedQuery) return true;
      const searchableText = [
        objection.code,
        objection.remarkEn,
        objection.remarkTe,
        objection.causeEn,
        objection.causeTe,
      ]
        .join(' ')
        .toLocaleLowerCase();
      return searchableText.includes(normalizedQuery);
    });
  }, [category, query]);

  const copyReplyDraft = async (objection: BillObjectionItem) => {
    try {
      await navigator.clipboard.writeText(objection.replyTemplateEn);
      setCopied(true);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimeoutRef.current = null;
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  const toggleChecklistItem = (key: string) => {
    setCheckedItems((current) => ({ ...current, [key]: !current[key] }));
  };

  const tabs: { id: DoctorTab; labelEn: string; labelTe: string; icon: typeof FileCheck2 }[] = [
    {
      id: 'objections',
      labelEn: 'Bill Return Doctor',
      labelTe: 'బిల్ రిటర్న్ డాక్టర్',
      icon: FileCheck2,
    },
    {
      id: 'checklists',
      labelEn: 'Treasury Checklists',
      labelTe: 'ట్రెజరీ చెక్‌లిస్ట్‌లు',
      icon: ClipboardCheck,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3.5 text-amber-950 shadow-sm">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
          <p className="text-sm font-bold leading-relaxed">
            {isTelugu
              ? 'సమాచార మార్గదర్శకం మాత్రమే — ఖచ్చితమైన అభ్యంతరాల అనుసరణ అవసరాలను మీ STO/DTO/PAOతో నిర్ధారించండి.'
              : 'Informational guide only — verify exact objection compliance requirements with your STO/DTO/PAO'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label={isTelugu ? 'బిల్ మార్గదర్శకాలు' : 'Bill guidance'}>
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{isTelugu ? item.labelTe : item.labelEn}</span>
            </button>
          );
        })}
      </div>

      {tab === 'objections' && (
        <section className="space-y-4" aria-label={isTelugu ? 'అభ్యంతరాల జాబితా' : 'Bill objections'}>
          <div className="neu-raised space-y-4 rounded-3xl p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {isTelugu ? 'అభ్యంతరాల సరిపోలిక' : 'Objection Matcher'}
                </h2>
                <p className="text-xs text-slate-600 sm:text-sm">
                  {isTelugu
                    ? 'అభ్యంతర కోడ్, కారణం లేదా వ్యాఖ్య ద్వారా వెతకండి.'
                    : 'Find a return objection by code, remark, or likely cause.'}
                </p>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-extrabold text-emerald-800">
                {filteredObjections.length} {isTelugu ? 'అభ్యంతరాలు' : 'objections'}
              </span>
            </div>

            <div className="flex flex-wrap gap-2" aria-label={isTelugu ? 'వర్గం ద్వారా వడపోత' : 'Filter by category'}>
              <button
                type="button"
                aria-pressed={category === 'all'}
                onClick={() => setCategory('all')}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  category === 'all' ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
                }`}
              >
                {isTelugu ? 'అన్నీ' : 'All'}
              </button>
              {BILL_OBJECTION_CATEGORIES.map((item) => {
                const active = category === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item)}
                    className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                      active ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
                    }`}
                  >
                    {isTelugu ? CATEGORY_LABELS[item] : item}
                  </button>
                );
              })}
            </div>

            <label className="relative block">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={
                  isTelugu
                    ? 'కోడ్, అభ్యంతరం లేదా కారణం కోసం వెతకండి'
                    : 'Search objection code, remark, or cause'
                }
                aria-label={isTelugu ? 'అభ్యంతరాల కీవర్డ్ శోధన' : 'Search objection keywords'}
                className="neu-inset min-h-[46px] w-full rounded-xl border-0 py-3 pl-10 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500"
              />
            </label>
          </div>

          <div className="space-y-3">
            {filteredObjections.length === 0 ? (
              <div className="neu-inset rounded-2xl p-6 text-center text-sm font-semibold text-slate-600">
                {isTelugu ? 'ఈ శోధనకు అభ్యంతరాలు కనబడలేదు.' : 'No objections match this search.'}
              </div>
            ) : (
              filteredObjections.map((objection) => {
                const expanded = selectedId === objection.id;
                const video = objection.relatedVideoId
                  ? VIMEO_VIDEOS.find((item) => item.id === objection.relatedVideoId) ?? null
                  : null;
                const fixSteps = getLocalizedList(
                  objection.fixStepsEn,
                  objection.fixStepsTe,
                  isTelugu
                );
                const attachments = getLocalizedList(
                  objection.attachmentsEn,
                  objection.attachmentsTe,
                  isTelugu
                );

                return (
                  <article key={objection.id} className="neu-raised overflow-hidden rounded-2xl">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setSelectedId(expanded ? null : objection.id)}
                      className="flex w-full items-start justify-between gap-4 p-4 text-left sm:p-5"
                    >
                      <span className="min-w-0">
                        <span className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                            {objection.code}
                          </span>
                          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600">
                            {isTelugu ? CATEGORY_LABELS[objection.category] : objection.category}
                          </span>
                        </span>
                        <span className="block text-sm font-extrabold leading-snug text-slate-900 sm:text-base">
                          {isTelugu ? objection.remarkTe : objection.remarkEn}
                        </span>
                      </span>
                      <span className="shrink-0 rounded-lg bg-white/70 px-2.5 py-1.5 text-xs font-bold text-emerald-800">
                        {expanded
                          ? isTelugu
                            ? 'మూసివేయి'
                            : 'Close'
                          : isTelugu
                            ? 'వివరాలు'
                            : 'View details'}
                      </span>
                    </button>

                    {expanded && (
                      <div className="space-y-5 border-t border-slate-200/80 px-4 pb-5 pt-4 sm:px-5">
                        <section className="neu-inset-sm rounded-xl p-4">
                          <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-slate-600">
                            {isTelugu ? 'సంభావ్య మూల కారణం' : 'Likely root cause'}
                          </h3>
                          <p className="text-sm leading-relaxed text-slate-800">
                            {isTelugu ? objection.causeTe : objection.causeEn}
                          </p>
                        </section>

                        <div className="grid gap-4 lg:grid-cols-2">
                          <section>
                            <h3 className="mb-2 text-sm font-extrabold text-slate-900">
                              {isTelugu ? 'సరిచేసే దశలు' : 'Fix steps'}
                            </h3>
                            <ol className="space-y-2.5">
                              {fixSteps.map((step, index) => (
                                <li key={`${objection.id}-fix-${index}`} className="flex gap-2.5 text-sm leading-relaxed text-slate-700">
                                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-extrabold text-emerald-800">
                                    {index + 1}
                                  </span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </section>

                          <section className="neu-inset-sm rounded-xl p-4">
                            <h3 className="mb-2 text-sm font-extrabold text-slate-900">
                              {isTelugu ? 'అవసరమైన జతపత్రాలు' : 'Required attachments'}
                            </h3>
                            <ul className="space-y-2">
                              {attachments.map((attachment, index) => (
                                <li key={`${objection.id}-attachment-${index}`} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                                  <span>{attachment}</span>
                                </li>
                              ))}
                            </ul>
                          </section>
                        </div>

                        <section className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-extrabold text-slate-900">
                                {isTelugu ? 'ఖాళీ అనుసరణ ప్రత్యుత్తర ముసాయిదా' : 'Blank Compliance Reply Draft'}
                              </h3>
                              <p className="text-xs text-slate-600">
                                {isTelugu
                                  ? 'ఖాళీలను ముద్రించిన తర్వాత చేతితో పూరించండి.'
                                  : 'Blank lines are intentionally left for completion after printing.'}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => void copyReplyDraft(objection)}
                              className="neu-btn inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-800"
                            >
                              {copied ? (
                                <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                              ) : (
                                <Copy className="h-4 w-4" aria-hidden="true" />
                              )}
                              <span>
                                {copied
                                  ? isTelugu
                                    ? 'కాపీ అయింది'
                                    : 'Copied'
                                  : isTelugu
                                    ? 'ప్రత్యుత్తర ముసాయిదా కాపీ'
                                    : 'Copy Reply Draft'}
                              </span>
                            </button>
                          </div>
                          <pre className="neu-inset-sm whitespace-pre-wrap rounded-xl p-4 font-sans text-xs leading-relaxed text-slate-800 sm:text-sm">
                            {objection.replyTemplateEn}
                          </pre>
                        </section>

                        {video && (
                          <button
                            type="button"
                            onClick={() => setActiveVideo(video)}
                            className="neu-btn-emerald inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm"
                          >
                            <Video className="h-4 w-4" aria-hidden="true" />
                            <span>{isTelugu ? 'IFMIS ట్యుటోరియల్ చూడండి' : 'Watch IFMIS Tutorial'}</span>
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </section>
      )}

      {tab === 'checklists' && (
        <section className="space-y-4" aria-label={isTelugu ? 'ట్రెజరీ ముందస్తు చెక్‌లిస్ట్‌లు' : 'Treasury pre-submission checklists'}>
          <div className="neu-raised flex flex-wrap items-center justify-between gap-3 rounded-3xl p-4 sm:p-5">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                {isTelugu ? 'ట్రెజరీ సమర్పణకు ముందు చెక్‌లిస్ట్‌లు' : 'Treasury Pre-Submission Checklists'}
              </h2>
              <p className="text-xs text-slate-600 sm:text-sm">
                {isTelugu
                  ? `${TREASURY_CHECKLISTS.length} చెక్‌లిస్ట్‌లు • టిక్‌లు ఈ సెషన్‌లో మాత్రమే ఉంటాయి.`
                  : `${TREASURY_CHECKLISTS.length} checklists • ticks stay in this session only.`}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCheckedItems({})}
                className="neu-btn-slate inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{isTelugu ? 'టిక్‌లు రీసెట్' : 'Reset Ticks'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="neu-btn-emerald inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{isTelugu ? 'ముద్రించండి' : 'Print'}</span>
              </button>
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            {TREASURY_CHECKLISTS.map((checklist) => {
              const items = getLocalizedList(checklist.items, checklist.itemsTE, isTelugu);
              const completedCount = items.reduce(
                (total, _item, index) =>
                  total + (checkedItems[`${checklist.id}-${index}`] ? 1 : 0),
                0
              );
              return (
                <article key={checklist.id} className="neu-raised rounded-2xl p-4 sm:p-5">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                        {isTelugu ? checklist.titleTE : checklist.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-slate-600">
                        {checklist.billType}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-800">
                      {completedCount}/{items.length}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {items.map((item, index) => {
                      const key = `${checklist.id}-${index}`;
                      const checked = Boolean(checkedItems[key]);
                      return (
                        <li key={key}>
                          <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2 transition hover:bg-white/60">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleChecklistItem(key)}
                              className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-600"
                            />
                            <span className={`text-sm leading-relaxed ${checked ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                              {item}
                            </span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      )}

      <VimeoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}

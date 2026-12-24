'use client';

import { useState } from 'react';
import { CheckSquare, Square, RotateCcw, BookMarked, ShieldCheck } from 'lucide-react';
import { TREASURY_CHECKLISTS, KEY_GO_REFERENCES } from '@/data/treasuryAndQuizData';
import { useLanguage } from '@/context/LanguageContext';

export default function TreasuryChecklistsPanel() {
  const { lang } = useLanguage();
  // Pure in-memory session ticks — never stored or transmitted
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
        <div className="flex items-start gap-2.5 text-sm text-emerald-950">
          <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-bold text-emerald-800">
              {lang === 'te' ? 'ప్రాక్టీస్ చెక్‌లిస్ట్: ' : '100% Anonymous Checklists: '}
            </span>
            {lang === 'te'
              ? 'మీరు టిక్ చేసే అంశాలు ఈ ట్యాబ్ ఓపెన్ ఉన్నంతవరకే ఉంటాయి; ఎక్కడా సేవ్ కావు.'
              : 'Your ticks stay only in this browser tab for practice and are never saved or sent anywhere.'}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setChecked({})}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100 min-h-[44px] shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'అన్నీ రీసెట్' : 'Reset All'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {TREASURY_CHECKLISTS.map((group) => {
          const doneCount = group.items.filter((_, idx) => checked[`${group.id}-${idx}`]).length;
          return (
            <section
              key={group.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex rounded-full bg-slate-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {group.formCode}
                  </span>
                  <h3 className="mt-2 text-base font-extrabold text-slate-900">
                    {lang === 'te' ? group.title.te : group.title.en}
                  </h3>
                </div>
                <span className="shrink-0 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                  {doneCount}/{group.items.length}
                </span>
              </div>

              <div className="space-y-2">
                {group.items.map((item, idx) => {
                  const key = `${group.id}-${idx}`;
                  const isDone = Boolean(checked[key]);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggle(key)}
                      className={`w-full flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm transition-colors min-h-[44px] cursor-pointer ${
                        isDone
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                          : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-emerald-400'
                      }`}
                    >
                      {isDone ? (
                        <CheckSquare className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      ) : (
                        <Square className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span className={isDone ? 'line-through opacity-80' : ''}>
                        {lang === 'te' ? item.te : item.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Key Rules & Form Codes Reference */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <BookMarked className="h-5 w-5 text-amber-600" aria-hidden="true" />
          <h3 className="text-lg font-extrabold text-slate-900">
            {lang === 'te'
              ? 'ముఖ్యమైన ట్రెజరీ రూల్స్ & ఫారం కోడ్స్'
              : 'Key TG Treasury Form Codes & Quick Rules'}
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {KEY_GO_REFERENCES.map((ref) => (
            <div
              key={ref.code}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5"
            >
              <span className="inline-flex rounded-md bg-amber-100 border border-amber-200 px-2 py-0.5 text-xs font-bold text-amber-900">
                {ref.code}
              </span>
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'te' ? ref.topicTe : ref.topicEn}
              </h4>
              <p className="text-sm text-slate-600">
                {lang === 'te' ? ref.noteTe : ref.noteEn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

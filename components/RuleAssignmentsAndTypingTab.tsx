'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GraduationCap, Keyboard, ArrowRight, CheckCircle2 } from 'lucide-react';
import { RULE_ASSIGNMENT_MODULES } from '@/data/ruleAssignmentsData';
import TypingMasterArena from '@/components/TypingMasterArena';
import { useLanguage } from '@/context/LanguageContext';

export default function RuleAssignmentsAndTypingTab() {
  const { lang } = useLanguage();
  const router = useRouter();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const completedCount = RULE_ASSIGNMENT_MODULES.filter(
    (m) => selectedAnswers[m.id] === m.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Quick Jump Banner to Full-Screen Daily Typing Master Page */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-slate-900 to-emerald-950 p-5 text-white shadow-sm">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30">
            <Keyboard className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-extrabold">
              {lang === 'te'
                ? 'రోజువారీ టైపింగ్ మాస్టర్ (పూర్తి స్క్రీన్ మోడ్)'
                : 'Daily Typing Master Arena (Full-Screen Practice)'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              {lang === 'te'
                ? 'ఇంగ్లీష్, తెలుగు, రోజువారీ ఛాలెంజ్ & కస్టమ్ టెక్స్ట్‌తో మీ WPM & ఖచ్చితత్వాన్ని పెంచుకోండి.'
                : 'Practice daily with live WPM, CPM, accuracy highlighting, next-key keyboard guide & custom passages.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => router.push('/typing-master')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-extrabold text-slate-950 shrink-0 cursor-pointer transition"
        >
          <span>{lang === 'te' ? 'టైపింగ్ పేజీ తెరవండి' : 'Open Typing Master'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Rule Assignments */}
      <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {lang === 'te'
                  ? 'సర్వీస్ రూల్స్ & పన్ను అసైన్‌మెంట్ మాడ్యూల్స్'
                  : 'Service Rules & Taxation Assignment Modules'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                {lang === 'te'
                  ? 'EL 286-రోజుల అలర్ట్, FR 22-B, Form 10E, Conduct Rules & Commutation పై 5 ప్రాక్టీస్ కేసులు.'
                  : '5 practical scenario modules covering EL 286-day alert, FR 22-B, Form 10E, Conduct Rules & Commutation.'}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-extrabold">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            {lang === 'te' ? 'పూర్తి' : 'Mastered'}: {completedCount} / {RULE_ASSIGNMENT_MODULES.length}
          </span>
        </div>

        <div className="space-y-4">
          {RULE_ASSIGNMENT_MODULES.map((mod) => {
            const picked = selectedAnswers[mod.id];
            return (
              <div key={mod.id} className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 space-y-2.5">
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="font-extrabold text-slate-900">
                    {lang === 'te' ? mod.titleTE : mod.title}
                  </span>
                  <span className="text-slate-500 font-semibold">
                    {mod.ruleRef} • {mod.durationMins} mins
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 bg-white border border-slate-200 rounded-lg p-3">
                  {lang === 'te' ? mod.scenarioTE : mod.scenario}
                </p>
                <p className="text-sm font-bold text-slate-900">
                  {lang === 'te' ? mod.questionTE : mod.question}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(lang === 'te' ? mod.optionsTE : mod.options).map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isRight = mod.correctIndex === idx;
                    let cls = 'border-slate-200 bg-white hover:border-emerald-500 text-slate-800';
                    if (picked !== undefined) {
                      if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
                      else if (isPicked) cls = 'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [mod.id]: idx }))}
                        className={`text-left text-xs sm:text-sm px-3.5 py-2.5 min-h-[44px] rounded-xl border transition cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="text-xs sm:text-sm text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 font-medium">
                    {lang === 'te' ? mod.takeawayTE : mod.takeaway}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Inline Preview of Typing Master */}
      <TypingMasterArena compact />
    </div>
  );
}

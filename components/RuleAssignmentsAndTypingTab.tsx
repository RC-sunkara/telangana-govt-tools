'use client';

import { useState } from 'react';
import { RULE_ASSIGNMENT_MODULES } from '@/data/ruleAssignmentsData';
import TypingMasterArena from '@/components/TypingMasterArena';
import { useLanguage } from '@/context/LanguageContext';

export default function RuleAssignmentsAndTypingTab() {
  const { lang } = useLanguage();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showTyping, setShowTyping] = useState(true);

  const completedCount = RULE_ASSIGNMENT_MODULES.filter(
    (m) => selectedAnswers[m.id] === m.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              {lang === 'TE'
                ? 'సర్వీస్ రూల్స్ & పన్ను అసైన్‌మెంట్ మాడ్యూల్స్'
                : 'Service Rules & Taxation Assignment Modules'}
            </h3>
            <p className="text-xs text-slate-600">
              5 practical scenario modules covering EL 286-day alert, FR 22-B, Form 10E, Conduct Rules & Commutation.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold">
            Mastered: {completedCount} / {RULE_ASSIGNMENT_MODULES.length}
          </span>
        </div>

        <div className="space-y-4">
          {RULE_ASSIGNMENT_MODULES.map((mod) => {
            const picked = selectedAnswers[mod.id];
            return (
              <div key={mod.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-900">
                    {lang === 'TE' ? mod.titleTE : mod.title}
                  </span>
                  <span className="text-slate-500 font-semibold">
                    {mod.ruleRef} • {mod.durationMins} mins
                  </span>
                </div>
                <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5">{mod.scenario}</p>
                <p className="text-sm font-semibold text-slate-900">{mod.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mod.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isRight = mod.correctIndex === idx;
                    let cls = 'border-slate-200 bg-white hover:border-slate-400 text-slate-800';
                    if (picked !== undefined) {
                      if (isRight) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      else if (isPicked) cls = 'border-red-400 bg-red-50 text-red-900';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedAnswers((prev) => ({ ...prev, [mod.id]: idx }))}
                        className={`text-left text-xs px-3 py-2 rounded-lg border transition ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="text-xs text-emerald-800 font-medium pt-1">✅ {mod.takeaway}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Optional Typing Practice Academy
        </span>
        <button
          type="button"
          onClick={() => setShowTyping((v) => !v)}
          className="text-xs font-bold text-blue-700 hover:underline"
        >
          {showTyping ? 'Hide Typing Arena' : 'Show Typing Arena'}
        </button>
      </div>

      {showTyping && <TypingMasterArena />}
    </div>
  );
}

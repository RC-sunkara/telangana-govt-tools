'use client';

import { useState } from 'react';
import { DEPT_TEST_QUESTIONS } from '@/data/officeUtilitiesData';
import { useLanguage } from '@/context/LanguageContext';

export default function DailyRuleChallenge() {
  const { lang } = useLanguage();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [streak, setStreak] = useState(1);

  const q = DEPT_TEST_QUESTIONS[idx % DEPT_TEST_QUESTIONS.length];

  const handleSelect = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correctIndex) {
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    setIdx((i) => (i + 1) % DEPT_TEST_QUESTIONS.length);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
          ⚡ {lang === 'TE' ? 'రోజువారీ రూల్ ఛాలెంజ్' : 'Daily 1-Min Rule Challenge'}
        </span>
        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
          🔥 Streak: {streak}
        </span>
      </div>

      <p className="text-xs font-semibold text-slate-500 mb-1">{q.topic}</p>
      <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-3">{q.question}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {q.options.map((opt, optIdx) => {
          const isPicked = selected === optIdx;
          const isRight = optIdx === q.correctIndex;
          let style = 'border-slate-200 bg-slate-50 hover:border-slate-400 text-slate-800';
          if (selected !== null) {
            if (isRight) style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
            else if (isPicked) style = 'border-red-400 bg-red-50 text-red-900';
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleSelect(optIdx)}
              className={`text-left text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border transition ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-slate-700 flex-1">{q.explanation}</p>
          <button
            type="button"
            onClick={nextQuestion}
            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800"
          >
            Next Rule →
          </button>
        </div>
      )}
    </div>
  );
}

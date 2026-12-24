'use client';

import { useState } from 'react';
import { Flame, Zap, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { DEPT_TEST_QUESTIONS } from '@/data/officeUtilitiesData';
import { useLanguage } from '@/context/LanguageContext';

export default function DailyRuleChallenge() {
  const { lang } = useLanguage();
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);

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
    <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="neu-inset-sm inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 px-3 py-1.5 rounded-full">
          <Zap className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          <span>
            {lang === 'te' ? 'రోజువారీ 1-నిమిషం రూల్ ఛాలెంజ్' : 'Daily 1-Min Rule Challenge'}
          </span>
        </span>
        <span className="neu-inset-sm inline-flex items-center gap-1 text-xs font-bold text-amber-800 px-3 py-1.5 rounded-full">
          <Flame className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
          <span>
            {lang === 'te' ? `స్ట్రీక్: ${streak}` : `Session Streak: ${streak}`}
          </span>
        </span>
      </div>

      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          {lang === 'te' ? `${q.paperTE} • ${q.topicTE}` : `${q.paper} • ${q.topic}`}
        </p>
        <h3 className="mt-1 text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
          {lang === 'te' ? q.questionTE : q.question}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {(lang === 'te' ? q.optionsTE : q.options).map((opt, optIdx) => {
          const isPicked = selected === optIdx;
          const isRight = optIdx === q.correctIndex;
          let style = 'neu-btn text-slate-800';
          if (selected !== null) {
            if (isRight) style = 'neu-btn-emerald font-bold';
            else if (isPicked)
              style = 'bg-rose-100 border border-rose-400 text-rose-900 font-semibold shadow-inner';
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={selected !== null}
              onClick={() => handleSelect(optIdx)}
              className={`flex items-center justify-between gap-2 text-left text-xs sm:text-sm px-4 py-3 min-h-[44px] rounded-xl transition cursor-pointer disabled:cursor-default ${style}`}
            >
              <span>{opt}</span>
              {selected !== null && isRight && (
                <CheckCircle2 className="h-4 w-4 text-white shrink-0" aria-hidden="true" />
              )}
              {selected !== null && isPicked && !isRight && (
                <XCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-slate-700 flex-1 leading-relaxed">
            {lang === 'te' ? q.explanationTE : q.explanation}
          </p>
          <button
            type="button"
            onClick={nextQuestion}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold hover:bg-slate-800 shrink-0 cursor-pointer"
          >
            <span>{lang === 'te' ? 'తదుపరి నియమం' : 'Next Rule'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

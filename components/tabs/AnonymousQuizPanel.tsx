'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { IFMS_QUIZ_QUESTIONS } from '@/data/treasuryAndQuizData';
import { useLanguage } from '@/context/LanguageContext';

export default function AnonymousQuizPanel() {
  const { lang } = useLanguage();
  // In-memory only — zero login, zero localStorage
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const answeredCount = Object.keys(answers).length;
  const score = IFMS_QUIZ_QUESTIONS.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-800 shrink-0">
            <Award className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {lang === 'te' ? 'IFMIS ప్రాక్టీస్ క్విజ్ (అనామకం)' : 'Anonymous IFMIS Practice Quiz'}
            </h2>
            <p className="text-sm text-slate-600">
              {lang === 'te'
                ? 'పేరు/లాగిన్ అవసరం లేదు. మీ సమాధానాలు ఎక్కడా సేవ్ కావు.'
                : 'Test your bill-making knowledge — no name, login, or score tracking.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="rounded-xl bg-slate-900 px-4 py-2 text-center text-white">
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
              {lang === 'te' ? 'స్కోర్' : 'Score'}
            </div>
            <div className="text-lg font-extrabold">
              {score} / {IFMS_QUIZ_QUESTIONS.length}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-900 hover:text-white min-h-[44px] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{lang === 'te' ? 'రీసెట్' : 'Reset'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {IFMS_QUIZ_QUESTIONS.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
            >
              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  {qIdx + 1}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {lang === 'te' ? q.question.te : q.question.en}
                </h3>
              </div>

              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const showCorrect = isAnswered && optIdx === q.correctIndex;
                  const showWrong = isAnswered && chosen && !isCorrect;

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      aria-pressed={chosen}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`w-full flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors min-h-[44px] cursor-pointer disabled:cursor-default ${
                        showCorrect
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                          : showWrong
                          ? 'border-rose-400 bg-rose-50 text-rose-900 font-bold'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-emerald-500'
                      }`}
                    >
                      <span>{lang === 'te' ? opt.te : opt.en}</span>
                      {showCorrect && (
                        <>
                          <span className="sr-only"> (Correct)</span>
                          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
                        </>
                      )}
                      {showWrong && (
                        <>
                          <span className="sr-only"> (Incorrect)</span>
                          <XCircle className="h-5 w-5 text-rose-600 shrink-0" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                      : 'border-amber-200 bg-amber-50 text-amber-950'
                  }`}
                >
                  <span className="font-bold">
                    {isCorrect
                      ? lang === 'te'
                        ? 'సరైన సమాధానం! '
                        : 'Correct! '
                      : lang === 'te'
                      ? 'గమనిక: '
                      : 'Explanation: '}
                  </span>
                  {lang === 'te' ? q.explanation.te : q.explanation.en}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {answeredCount === IFMS_QUIZ_QUESTIONS.length && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-center space-y-2">
          <p className="text-lg font-extrabold text-emerald-900">
            {lang === 'te'
              ? `అభినందనలు! మీరు ${score} / ${IFMS_QUIZ_QUESTIONS.length} సాధించారు.`
              : `Quiz Complete! You scored ${score} out of ${IFMS_QUIZ_QUESTIONS.length}.`}
          </p>
          <p className="text-sm text-emerald-800">
            {lang === 'te'
              ? 'మీ స్కోర్ ఎక్కడా సేవ్ కాలేదు — పూర్తిగా అనామక ప్రాక్టీస్.'
              : 'Nothing was recorded — this practice run stays 100% private.'}
          </p>
        </div>
      )}
    </div>
  );
}

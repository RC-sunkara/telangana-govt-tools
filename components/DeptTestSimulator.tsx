'use client';

import { useState } from 'react';
import { DEPT_TEST_QUESTIONS } from '@/data/officeUtilitiesData';

export default function DeptTestSimulator() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const score = DEPT_TEST_QUESTIONS.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const weakTopics = Array.from(
    new Set(
      DEPT_TEST_QUESTIONS.filter((q) => answers[q.id] !== q.correctIndex).map((q) => q.topic)
    )
  );

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">TGPSC Departmental Test Simulator</h3>
          <p className="text-xs text-slate-600">
            Open-book mock test for Paper 88, 97, 141 & 148 with weak-topic radar.
          </p>
        </div>
        {submitted && (
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold">
            Score: {score} / {DEPT_TEST_QUESTIONS.length}
          </span>
        )}
      </div>

      <div className="space-y-4">
        {DEPT_TEST_QUESTIONS.map((q, index) => (
          <div key={q.id} className="rounded-xl border border-slate-200 p-4 space-y-2">
            <div className="flex justify-between text-[11px] font-semibold text-slate-500">
              <span>{q.paper}</span>
              <span>{q.topic}</span>
            </div>
            <p className="text-sm font-bold text-slate-900">
              {index + 1}. {q.question}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options.map((opt, optIdx) => {
                const isSelected = answers[q.id] === optIdx;
                const isCorrect = q.correctIndex === optIdx;
                let cls = 'border-slate-200 bg-slate-50 text-slate-800';
                if (submitted) {
                  if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                  else if (isSelected) cls = 'border-red-400 bg-red-50 text-red-900';
                } else if (isSelected) {
                  cls = 'border-blue-600 bg-blue-50 text-blue-900 font-semibold';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                    className={`text-left text-xs px-3 py-2 rounded-lg border transition ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {submitted && <p className="text-xs text-slate-600 pt-1">📘 {q.explanation}</p>}
          </div>
        ))}
      </div>

      {submitted && weakTopics.length > 0 && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
          <strong>Weak-Topic Radar:</strong> Review {weakTopics.join(', ')}.
        </div>
      )}

      <div className="flex gap-2 justify-end">
        {submitted ? (
          <button
            type="button"
            onClick={() => {
              setAnswers({});
              setSubmitted(false);
            }}
            className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
          >
            Retake Mock Exam
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSubmitted(true)}
            className="px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
          >
            Submit Mock Exam
          </button>
        )}
      </div>
    </div>
  );
}

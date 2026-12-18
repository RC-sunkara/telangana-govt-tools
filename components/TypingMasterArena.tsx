'use client';

import { useEffect, useState } from 'react';
import {
  computeStarRating,
  SAMPLE_LEADERBOARD,
  TYPING_ACADEMY_LEVELS,
} from '@/data/typingAcademyData';

export default function TypingMasterArena() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [durationSec, setDurationSec] = useState<60 | 180>(60);
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  const currentLevel = TYPING_ACADEMY_LEVELS[levelIdx];

  useEffect(() => {
    if (!running || finished) return;
    if (timeLeft <= 0) {
      setRunning(false);
      setFinished(true);
      return;
    }
    const id = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [running, finished, timeLeft]);

  const elapsedMins = Math.max((durationSec - timeLeft) / 60, 1 / 60);
  const wordsTyped = typed.trim() ? typed.trim().split(/\s+/).length : 0;
  const wpm = Math.round(wordsTyped / elapsedMins);

  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentLevel.passage[i]) correctChars++;
  }
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const stars = computeStarRating(wpm, accuracy);

  const resetArena = (newDuration: 60 | 180 = durationSec, newLevelIdx = levelIdx) => {
    setDurationSec(newDuration);
    setLevelIdx(newLevelIdx);
    setTyped('');
    setTimeLeft(newDuration);
    setRunning(false);
    setFinished(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Secretariat Typing Master Arena (1★–5★)
          </h3>
          <p className="text-xs text-slate-600">
            Optional 4-level progressive speed test on official Telangana G.O. & Note-File passages.
          </p>
        </div>
        <div className="flex gap-1.5">
          {([60, 180] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => resetArena(sec, levelIdx)}
              className={`px-3 py-1 rounded-lg text-xs font-bold border ${
                durationSec === sec
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {sec}s
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {TYPING_ACADEMY_LEVELS.map((lvl, i) => (
          <button
            key={lvl.level}
            type="button"
            onClick={() => resetArena(durationSec, i)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              levelIdx === i
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-slate-50 text-slate-700 border-slate-200'
            }`}
          >
            {lvl.title} ({lvl.targetWpm} WPM)
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm leading-relaxed font-mono text-slate-800 select-none">
        {currentLevel.passage}
      </div>

      <textarea
        rows={3}
        disabled={finished}
        value={typed}
        onChange={(e) => {
          if (!running && !finished) setRunning(true);
          setTyped(e.target.value);
          if (e.target.value.length >= currentLevel.passage.length) {
            setRunning(false);
            setFinished(true);
          }
        }}
        placeholder="Start typing the official passage above to begin the timer..."
        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-600"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div className="rounded-xl bg-slate-100 p-2.5">
          <p className="text-[11px] text-slate-500 font-semibold">Time Left</p>
          <p className="text-lg font-extrabold text-slate-900">{timeLeft}s</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-2.5">
          <p className="text-[11px] text-slate-500 font-semibold">Speed</p>
          <p className="text-lg font-extrabold text-slate-900">{wpm} WPM</p>
        </div>
        <div className="rounded-xl bg-slate-100 p-2.5">
          <p className="text-[11px] text-slate-500 font-semibold">Accuracy</p>
          <p className="text-lg font-extrabold text-slate-900">{accuracy}%</p>
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5">
          <p className="text-[11px] text-amber-700 font-semibold">Rating</p>
          <p className="text-lg font-extrabold text-amber-600">{'★'.repeat(stars)}{'☆'.repeat(5 - stars)}</p>
        </div>
      </div>

      <div className="flex justify-between items-center pt-1">
        <span className="text-xs text-slate-500">
          {finished ? 'Session complete! Reset to try again.' : 'Timer starts on your first keystroke.'}
        </span>
        <button
          type="button"
          onClick={() => resetArena(durationSec, levelIdx)}
          className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold"
        >
          Reset Test
        </button>
      </div>

      <div className="border-t border-slate-100 pt-3">
        <p className="text-xs font-bold text-slate-700 mb-2">🏆 Department Leaderboard (Sample)</p>
        <div className="space-y-1 text-xs">
          {SAMPLE_LEADERBOARD.map((row) => (
            <div key={row.rank} className="flex justify-between text-slate-600">
              <span>
                #{row.rank} {row.name}
              </span>
              <span className="font-semibold text-slate-900">
                {row.wpm} WPM • {row.accuracy}% • {'★'.repeat(row.stars)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

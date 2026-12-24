'use client';

import { useEffect, useState, useMemo, useRef, useSyncExternalStore } from 'react';
import {
  Keyboard,
  RotateCcw,
  Star,
  Timer,
  CheckCircle2,
  Sparkles,
  Square,
  CheckSquare,
  Edit3,
  ShieldCheck,
} from 'lucide-react';
import { computeStarRating, TYPING_ACADEMY_LEVELS } from '@/data/typingAcademyData';
import { useLanguage } from '@/context/LanguageContext';

interface TypingMasterArenaProps {
  compact?: boolean;
}

const DAILY_DRILLS: { id: string; labelEn: string; labelTe: string; passage: string }[] = [
  {
    id: 'daily-a',
    labelEn: 'Daily Drill: Form-47 Salary Verification',
    labelTe: 'రోజువారీ సాధన: Form-47 జీతపు బిల్లు',
    passage:
      'Before submitting the monthly Form-47 salary bill on IFMIS, verify the employee count, Cadre Strength, GPF and CPS subscription totals, PT slabs, and bank IFSC codes. After DDO Checker approval, perform C-DAC Aadhaar e-Sign carefully.',
  },
  {
    id: 'daily-b',
    labelEn: 'Daily Drill: Surrender of Earned Leave',
    labelTe: 'రోజువారీ సాధన: సరెండర్ లీవ్ నిబంధన',
    passage:
      'Under Telangana Leave Rules, Earned Leave surrender bills must be preferred at the Treasury within ninety days from the date of issue of the sanction proceedings. Employees with 286 days or more at credit should monitor the June 30 threshold.',
  },
  {
    id: 'daily-c',
    labelEn: 'Daily Drill: Works DWA & GST Scrutiny',
    labelTe: 'రోజువారీ సాధన: వర్క్స్ DWA & GST తనిఖీ',
    passage:
      'Every DWA Works Bill requires approved Administrative Sanction, Technical Sanction, Agreement, and Work ID. Verify that gross claim never exceeds eligible TS balance, deductions never exceed net amount, and all 34 scrutiny checkpoints are answered.',
  },
  {
    id: 'daily-d',
    labelEn: 'Daily Drill: Secretariat Dispatch Accuracy',
    labelTe: 'రోజువారీ సాధన: సెక్రటేరియట్ డిస్పాచ్',
    passage:
      'Reference is invited to the Memo cited above. Copies of the Service Register extract, sanctioned increment proceedings, and acquaintance roll duly attested by the Drawing and Disbursing Officer are enclosed herewith for kind perusal.',
  },
];

const TELUGU_DRILLS: { id: string; title: string; passage: string }[] = [
  {
    id: 'te-1',
    title: 'తెలుగు సాధన 1: ఆఫీస్ మెమో',
    passage:
      'తెలంగాణ ప్రభుత్వ ఉద్యోగుల నెలవారీ జీతపు బిల్లులను IFMIS పోర్టల్‌లో సకాలంలో సమర్పించాలి. ప్రతి ఉద్యోగి వివరాలు మరియు బ్యాంక్ ఖాతా నంబర్లను జాగ్రత్తగా పరిశీలించాలి.',
  },
  {
    id: 'te-2',
    title: 'తెలుగు సాధన 2: సెలవు దరఖాస్తు',
    passage:
      'నాకు వ్యక్తిగత కారణాల వల్ల మూడు రోజులు ఆర్జిత సెలవు మంజూరు చేయగలరని వినయపూర్వకంగా మనవి చేస్తున్నాను. నా సెలవు బ్యాలెన్స్ సేవా రిజిస్టర్‌లో సరిగ్గా ఉంది.',
  },
];

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
];

const emptySubscribe = () => () => {};
function getDayOfYear() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  return Math.floor((now.getTime() - start.getTime()) / 86400000);
}

type ModeId = 'daily' | 'levels' | 'telugu' | 'custom';

export default function TypingMasterArena({ compact = false }: TypingMasterArenaProps) {
  const { lang } = useLanguage();
  const [mode, setMode] = useState<ModeId>('daily');
  const [levelIdx, setLevelIdx] = useState(0);
  const [teIdx, setTeIdx] = useState(0);
  const [customText, setCustomText] = useState(
    'Type or paste any official circular, memo, or paragraph here to practice privately inside your browser.'
  );
  const [durationSec, setDurationSec] = useState<60 | 180 | 300>(60);
  const [typed, setTyped] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [dailyChecks, setDailyChecks] = useState<Record<string, boolean>>({});
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Pick a deterministic daily drill based on calendar day (SSR-safe via useSyncExternalStore)
  const dayOfYear = useSyncExternalStore(emptySubscribe, getDayOfYear, () => 0);
  const dailyDrill = DAILY_DRILLS[dayOfYear % DAILY_DRILLS.length];

  const targetPassage = useMemo(() => {
    if (mode === 'daily') return dailyDrill.passage;
    if (mode === 'telugu') return TELUGU_DRILLS[teIdx].passage;
    if (mode === 'custom') return customText.trim() || 'Start typing your custom passage.';
    return TYPING_ACADEMY_LEVELS[levelIdx].passage;
  }, [mode, dailyDrill.passage, teIdx, customText, levelIdx]);

  // Countdown interval — updates state purely inside interval callback (no synchronous effect setState)
  useEffect(() => {
    if (!running || finished) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, finished]);

  const elapsedSec = Math.max(durationSec - timeLeft, 1);
  const elapsedMins = elapsedSec / 60;
  const wordsTyped = typed.trim() ? typed.trim().split(/\s+/).length : 0;
  const wpm = typed.length > 0 ? Math.round(wordsTyped / elapsedMins) : 0;
  const cpm = typed.length > 0 ? Math.round(typed.length / elapsedMins) : 0;

  let correctChars = 0;
  let errorCount = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === targetPassage[i]) correctChars++;
    else errorCount++;
  }
  const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
  const stars = computeStarRating(wpm, accuracy);
  const nextChar = targetPassage[typed.length] ?? '';
  const nextKeyLower = nextChar.toLowerCase();

  const resetArena = (
    nextDuration: 60 | 180 | 300 = durationSec,
    nextMode: ModeId = mode,
    nextLevelIdx = levelIdx,
    nextTeIdx = teIdx
  ) => {
    setDurationSec(nextDuration);
    setMode(nextMode);
    setLevelIdx(nextLevelIdx);
    setTeIdx(nextTeIdx);
    setTyped('');
    setTimeLeft(nextDuration);
    setRunning(false);
    setFinished(false);
    window.setTimeout(() => inputRef.current?.focus(), 40);
  };

  const routineItems = [
    { id: 'warm', en: '2 min home-row warm-up (ASDF / JKL;)', te: '2 నిమిషాలు హోమ్-రో వార్మ్-అప్ (ASDF / JKL;)' },
    { id: 'daily', en: 'Complete today’s TG office drill with ≥ 95% accuracy', te: 'ఈరోజు డ్రిల్ ≥ 95% ఖచ్చితత్వంతో పూర్తి చేయండి' },
    { id: 'num', en: 'Practice Level 3 (G.O. numbers, dates & ₹ symbols)', te: 'Level 3 (G.O. సంఖ్యలు, తేదీలు & ₹ చిహ్నాలు) సాధన చేయండి' },
  ];

  return (
    <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-amber-300">
            <Keyboard className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {lang === 'te'
                ? 'TG డైలీ టైపింగ్ మాస్టర్ (1★–5★)'
                : 'TG Daily Typing Master (1★–5★)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === 'te'
                ? 'అధికారిక G.O., నోట్-ఫైల్, IFMIS & తెలుగు వాక్యాలతో ప్రతిరోజూ అనామకంగా టైపింగ్ సాధన చేయండి.'
                : 'Daily anonymous practice for English & Telugu office drafting — live WPM, CPM, accuracy & next-key guide.'}
            </p>
          </div>
        </div>

        {/* Duration Selector */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
            <Timer className="h-4 w-4" aria-hidden="true" />
            {lang === 'te' ? 'సమయం:' : 'Timer:'}
          </span>
          {([60, 180, 300] as const).map((sec) => (
            <button
              key={sec}
              type="button"
              onClick={() => resetArena(sec)}
              className={`px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-bold border transition cursor-pointer ${
                durationSec === sec
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {sec / 60}m ({sec}s)
            </button>
          ))}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'daily' as const, en: 'Today’s Daily Drill', te: 'ఈరోజు డైలీ డ్రిల్' },
          { id: 'levels' as const, en: '4-Level Speed Ladder', te: '4-లెవల్ స్పీడ్ టెస్ట్' },
          { id: 'telugu' as const, en: 'తెలుగు టైపింగ్', te: 'తెలుగు టైపింగ్' },
          { id: 'custom' as const, en: 'Custom Passage', te: 'కస్టమ్ ప్యాసేజ్' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => resetArena(durationSec, m.id)}
            className={`px-4 py-2 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
              mode === m.id
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-500'
            }`}
          >
            {lang === 'te' ? m.te : m.en}
          </button>
        ))}
      </div>

      {/* Sub-Selectors */}
      {mode === 'daily' && (
        <div className="inline-flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2 text-xs font-bold text-amber-950">
          <Sparkles className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
          <span>{lang === 'te' ? dailyDrill.labelTe : dailyDrill.labelEn}</span>
        </div>
      )}

      {mode === 'levels' && (
        <div className="flex flex-wrap gap-2">
          {TYPING_ACADEMY_LEVELS.map((lvl, i) => (
            <button
              key={lvl.level}
              type="button"
              onClick={() => resetArena(durationSec, 'levels', i)}
              className={`px-3 py-2 min-h-[44px] rounded-xl text-xs font-bold border cursor-pointer transition ${
                levelIdx === i
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {lang === 'te' ? lvl.titleTE : lvl.title} ({lvl.targetWpm} WPM)
            </button>
          ))}
        </div>
      )}

      {mode === 'telugu' && (
        <div className="flex flex-wrap gap-2">
          {TELUGU_DRILLS.map((d, i) => (
            <button
              key={d.id}
              type="button"
              onClick={() => resetArena(durationSec, 'telugu', levelIdx, i)}
              className={`px-3.5 py-2 min-h-[44px] rounded-xl text-xs font-bold border cursor-pointer transition ${
                teIdx === i
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {d.title}
            </button>
          ))}
        </div>
      )}

      {mode === 'custom' && (
        <div className="space-y-1.5">
          <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? 'మీరు సాధన చేయాలనుకుంటున్న టెక్స్ట్‌ను ఇక్కడ పేస్ట్ చేయండి (బ్రౌజర్‌లోనే ఉంటుంది):'
                : 'Paste your own passage to practice (stays strictly in your browser):'}
            </span>
          </label>
          <textarea
            rows={2}
            value={customText}
            onChange={(e) => {
              setCustomText(e.target.value);
              setTyped('');
              setTimeLeft(durationSec);
              setRunning(false);
              setFinished(false);
            }}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs sm:text-sm"
          />
        </div>
      )}

      {/* Live Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
        <div className="rounded-xl bg-slate-900 text-white p-3">
          <p className="text-[11px] font-semibold text-slate-300">
            {lang === 'te' ? 'మిగిలిన సమయం' : 'Time Left'}
          </p>
          <p className="text-xl font-extrabold">{timeLeft}s</p>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
          <p className="text-[11px] font-semibold text-emerald-700">WPM</p>
          <p className="text-xl font-extrabold text-emerald-950">{wpm}</p>
        </div>
        <div className="rounded-xl bg-sky-50 border border-sky-200 p-3">
          <p className="text-[11px] font-semibold text-sky-700">CPM</p>
          <p className="text-xl font-extrabold text-sky-950">{cpm}</p>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
          <p className="text-[11px] font-semibold text-slate-600">
            {lang === 'te' ? 'ఖచ్చితత్వం' : 'Accuracy'}
          </p>
          <p className="text-xl font-extrabold text-slate-900">
            {accuracy}%{' '}
            <span className="text-xs font-semibold text-rose-600">({errorCount})</span>
          </p>
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 col-span-2 sm:col-span-1">
          <p className="text-[11px] font-semibold text-amber-800">
            {lang === 'te' ? 'రేటింగ్' : 'Rating'}
          </p>
          <div className="mt-1 flex items-center justify-center gap-0.5 text-amber-500">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`h-4 w-4 ${n <= stars ? 'fill-amber-500 text-amber-500' : 'text-amber-200'}`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Live Character-by-Character Target Passage */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="rounded-xl bg-slate-50 border border-slate-300 p-3.5 sm:p-5 text-sm sm:text-base lg:text-lg leading-relaxed font-mono break-words select-none cursor-text"
        aria-label="Typing target passage"
      >
        {targetPassage.split('').map((ch, idx) => {
          let cls = 'text-slate-500';
          if (idx < typed.length) {
            cls =
              typed[idx] === ch
                ? 'text-emerald-700 bg-emerald-100/70 rounded-sm'
                : 'text-rose-800 bg-rose-200 rounded-sm underline decoration-rose-600';
          } else if (idx === typed.length && !finished) {
            cls = 'bg-amber-300 text-slate-950 rounded-sm font-bold';
          }
          return (
            <span key={idx} className={cls}>
              {ch}
            </span>
          );
        })}
      </div>

      {/* Input Area */}
      <textarea
        ref={inputRef}
        rows={compact ? 3 : 4}
        disabled={finished}
        value={typed}
        onChange={(e) => {
          const val = e.target.value;
          if (!running && !finished && val.length > 0) setRunning(true);
          setTyped(val);
          if (val.length >= targetPassage.length) {
            setRunning(false);
            setFinished(true);
          }
        }}
        placeholder={
          lang === 'te'
            ? 'టైమర్ ప్రారంభించడానికి పై వాక్యాన్ని ఇక్కడ టైప్ చేయడం మొదలుపెట్టండి...'
            : 'Start typing the passage above to begin the timer automatically...'
        }
        className="w-full rounded-xl border-2 border-slate-300 px-4 py-3 text-base font-mono focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
      />

      {/* Result & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'te'
              ? '100% అనామక సాధన — మీ టైపింగ్ డేటా ఎక్కడా సేవ్ కాదు.'
              : '100% anonymous practice — nothing you type is saved or transmitted.'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => resetArena(durationSec)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold text-white cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{finished ? (lang === 'te' ? 'మళ్ళీ సాధన చేయండి' : 'Practice Again') : lang === 'te' ? 'రీసెట్' : 'Reset'}</span>
        </button>
      </div>

      {finished && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3 text-emerald-950">
          <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'te'
                ? `పూర్తయింది! మీ వేగం: ${wpm} WPM • ఖచ్చితత్వం: ${accuracy}% • ${stars}★`
                : `Session Complete! Speed: ${wpm} WPM • Accuracy: ${accuracy}% • ${stars}★`}
            </span>
          </div>
          <button
            type="button"
            onClick={() => resetArena(durationSec)}
            className="px-4 py-2 min-h-[40px] rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 cursor-pointer"
          >
            {lang === 'te' ? 'కొత్త రౌండ్' : 'Start New Round'}
          </button>
        </div>
      )}

      {/* Next-Key Visual Keyboard Guide (hidden in compact mode or Telugu script) */}
      {!compact && mode !== 'telugu' && (
        <div className="hidden sm:block rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 text-center">
            {lang === 'te' ? 'తదుపరి కీ సూచిక (Next Key Guide)' : 'Next-Key Visual Guide'}
          </p>
          <div className="space-y-1.5">
            {KEYBOARD_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="flex justify-center gap-1.5">
                {row.map((k) => {
                  const isNext = !finished && nextKeyLower === k;
                  return (
                    <div
                      key={k}
                      className={`h-9 w-9 rounded-lg border flex items-center justify-center text-xs font-bold uppercase transition ${
                        isNext
                          ? 'bg-amber-400 border-amber-500 text-slate-950 scale-110 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600'
                      }`}
                    >
                      {k}
                    </div>
                  );
                })}
              </div>
            ))}
            <div className="flex justify-center">
              <div
                className={`h-9 w-64 rounded-lg border flex items-center justify-center text-xs font-bold uppercase transition ${
                  !finished && nextChar === ' '
                    ? 'bg-amber-400 border-amber-500 text-slate-950 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-500'
                }`}
              >
                SPACE
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Daily Practice Routine (Session-only) */}
      {!compact && (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
            {lang === 'te'
              ? 'రోజువారీ 10-నిమిషాల టైపింగ్ రొటీన్ (ఈ సెషన్ మాత్రమే)'
              : 'Daily 10-Minute Practice Routine (Session only)'}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            {routineItems.map((item) => {
              const checked = Boolean(dailyChecks[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setDailyChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className={`flex items-start gap-2 rounded-xl border px-3 py-2.5 text-left text-xs min-h-[44px] transition cursor-pointer ${
                    checked
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-emerald-400'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Square className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <span className={checked ? 'line-through opacity-80' : ''}>
                    {lang === 'te' ? item.te : item.en}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

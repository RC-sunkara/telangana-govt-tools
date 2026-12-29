'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ExternalLink,
  Mic,
  MicOff,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import {
  EBUJJI_ROUTE_CONTEXTS,
  EBUJJI_STARTER_PROMPTS,
  type EbujjiActionLink,
  type EbujjiRouteContext,
} from '@/data/ebujjiKnowledge';
import type { EbujjiReply, EbujjiResponseLang } from '@/lib/ebujjiEngine';

type VoiceInputLang = 'en-IN' | 'te-IN';
type SpeechLang = 'en' | 'te';

type ChatMessage =
  | { id: string; role: 'user'; text: string }
  | { id: string; role: 'assistant'; reply: EbujjiReply };

type SpeechAlternative = { readonly transcript: string; readonly confidence: number };
type SpeechResult = {
  readonly isFinal: boolean;
  readonly length: number;
  readonly [index: number]: SpeechAlternative;
};
type SpeechResultList = { readonly length: number; readonly [index: number]: SpeechResult };
type SpeechResultEvent = Event & { readonly resultIndex: number; readonly results: SpeechResultList };
type SpeechErrorEvent = Event & { readonly error: string };

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: SpeechErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;
type SpeechWindow = Window & {
  SpeechRecognition?: SpeechRecognitionCtor;
  webkitSpeechRecognition?: SpeechRecognitionCtor;
};

function getRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as SpeechWindow;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

function getSynth(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  return window.speechSynthesis;
}

function pickVoice(synth: SpeechSynthesis, lang: SpeechLang): SpeechSynthesisVoice | null {
  const voices = synth.getVoices();
  if (lang === 'te') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'te-in') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('te')) ??
      null
    );
  }
  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-in') ??
    voices.find((v) => v.lang.toLowerCase().startsWith('en-')) ??
    null
  );
}

function matchRouteContext(pathname: string): EbujjiRouteContext | undefined {
  let best: EbujjiRouteContext | undefined;
  for (const ctx of EBUJJI_ROUTE_CONTEXTS) {
    const p = ctx.pathPrefix;
    const hit =
      p !== '/' && (pathname === p || pathname.startsWith(p.endsWith('/') ? p : `${p}/`));
    if (hit && (!best || p.length > best.pathPrefix.length)) best = ctx;
  }
  return best ?? EBUJJI_ROUTE_CONTEXTS.find((c) => c.pathPrefix === '/');
}

const LINK_CHIP =
  'inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition-colors';

export default function EbujjiAssistant() {
  const pathname = usePathname() ?? '/';
  const { lang: siteLang, t } = useLanguage();

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const sttSupported = useSyncExternalStore(
    () => () => {},
    () => getRecognitionCtor() !== null,
    () => false
  );
  const [voiceInputLang, setVoiceInputLang] = useState<VoiceInputLang>('en-IN');
  const [replyPref, setReplyPref] = useState<EbujjiResponseLang>('auto');
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const seqRef = useRef(0);
  const genRef = useRef(0);
  const sendRef = useRef<(query: string, viaVoice: boolean) => Promise<void>>(async () => {});

  const ctx = matchRouteContext(pathname);
  const welcomeEn = ctx?.welcomeEn ?? 'Hi, I am e-bujji. Ask me about any TG Desk service.';
  const welcomeTe = ctx?.welcomeTe ?? 'హాయ్, నేను ఈ-బుజ్జి. TG Desk సేవల గురించి ఏదైనా అడగండి.';
  const prompts = ctx && ctx.prompts.length > 0 ? ctx.prompts : EBUJJI_STARTER_PROMPTS;

  const nextId = () => {
    seqRef.current += 1;
    return `m${seqRef.current}`;
  };

  const stopSpeaking = useCallback(() => {
    getSynth()?.cancel();
    setSpeakingId(null);
  }, []);

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    recognitionRef.current = null;
    if (rec) {
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.abort();
    }
    setListening(false);
  }, []);

  const closePanel = useCallback(() => {
    stopListening();
    stopSpeaking();
    setOpen(false);
  }, [stopListening, stopSpeaking]);

  const speak = useCallback((id: string, text: string, lang: SpeechLang) => {
    const synth = getSynth();
    if (!synth) {
      setNotice(
        t(
          'Read-aloud is not supported in this browser — text reply shown above.',
          'ఈ బ్రౌజర్‌లో వినిపించే సౌకర్యం లేదు — పై సమాధానాన్ని చదవండి.',
        ),
      );
      return;
    }
    synth.cancel();
    const voice = pickVoice(synth, lang);
    if (lang === 'te' && !voice) {
      setSpeakingId(null);
      setNotice(
        'Browser has no Telugu voice pack installed — text reply shown above.',
      );
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'te' ? 'te-IN' : 'en-IN';
    if (voice) utterance.voice = voice;
    const clear = () => setSpeakingId((cur) => (cur === id ? null : cur));
    utterance.onend = clear;
    utterance.onerror = clear;
    setSpeakingId(id);
    synth.speak(utterance);
  }, [t]);

  const runQuery = async (query: string, viaVoice: boolean) => {
    const q = query.trim();
    if (!q || loading) return;
    const gen = genRef.current;
    setNotice(null);
    setMessages((prev) => [...prev, { id: nextId(), role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    try {
      const { askEbujji } = await import('@/lib/ebujjiEngine');
      if (gen !== genRef.current) return;
      const reply = askEbujji(q, replyPref, siteLang);
      const id = nextId();
      setMessages((prev) => [...prev, { id, role: 'assistant', reply }]);
      if (autoSpeak || viaVoice) speak(id, reply.text, reply.lang);
    } catch {
      if (gen !== genRef.current) return;
      setNotice(
        t(
          'e-bujji could not answer right now. Please try again.',
          'ఈ-బుజ్జి ఇప్పుడు సమాధానం ఇవ్వలేకపోయింది. మళ్లీ ప్రయత్నించండి.',
        ),
      );
    } finally {
      if (gen === genRef.current) setLoading(false);
    }
  };

  useEffect(() => {
    sendRef.current = runQuery;
  });

  const startListening = () => {
    const Ctor = getRecognitionCtor();
    if (!Ctor) {
      setNotice(
        t(
          'Voice input is not supported in this browser — please type your question.',
          'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ లేదు — దయచేసి టైప్ చేయండి.',
        ),
      );
      return;
    }
    stopSpeaking();
    stopListening();

    const rec = new Ctor();
    rec.lang = voiceInputLang;
    rec.continuous = false;
    rec.interimResults = true;

    let heardFinal = '';
    rec.onresult = (event) => {
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        const transcript = result[0]?.transcript ?? '';
        if (result.isFinal) heardFinal += transcript;
        else interim += transcript;
      }
      setInput(`${heardFinal}${interim}`.trim());
    };
    rec.onerror = (event) => {
      recognitionRef.current = null;
      setListening(false);
      if (event.error === 'aborted') return;
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setNotice(
          t(
            'Microphone permission was blocked. Allow mic access to use voice.',
            'మైక్ అనుమతి నిరాకరించబడింది. వాయిస్ కోసం మైక్ అనుమతి ఇవ్వండి.',
          ),
        );
      } else if (event.error === 'no-speech') {
        setNotice(t("Didn't catch that — tap the mic and try again.", 'వినిపించలేదు — మైక్ నొక్కి మళ్లీ ప్రయత్నించండి.'));
      } else {
        setNotice(t('Voice input failed — please type your question.', 'వాయిస్ ఇన్‌పుట్ విఫలమైంది — దయచేసి టైప్ చేయండి.'));
      }
    };
    rec.onend = () => {
      recognitionRef.current = null;
      setListening(false);
      const finalQuery = heardFinal.trim();
      if (finalQuery) void sendRef.current(finalQuery, true);
    };

    try {
      rec.start();
      recognitionRef.current = rec;
      setListening(true);
      setNotice(null);
    } catch {
      recognitionRef.current = null;
      setListening(false);
      setNotice(t('Could not start the microphone. Please try again.', 'మైక్ ప్రారంభించలేకపోయాము. మళ్లీ ప్రయత్నించండి.'));
    }
  };

  const toggleMic = () => {
    if (listening) stopListening();
    else startListening();
  };

  const toggleSpeak = (msg: { id: string; reply: EbujjiReply }) => {
    if (speakingId === msg.id) stopSpeaking();
    else speak(msg.id, msg.reply.text, msg.reply.lang);
  };

  const resetChat = () => {
    genRef.current += 1;
    stopListening();
    stopSpeaking();
    setMessages([]);
    setInput('');
    setLoading(false);
    setNotice(null);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void runQuery(input, false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePanel();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, closePanel]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading, open]);

  useEffect(() => {
    return () => {
      const rec = recognitionRef.current;
      recognitionRef.current = null;
      if (rec) {
        rec.onresult = null;
        rec.onerror = null;
        rec.onend = null;
        rec.abort();
      }
      getSynth()?.cancel();
    };
  }, []);

  const renderLink = (l: EbujjiActionLink, lang: SpeechLang) => {
    const label = lang === 'te' ? l.labelTe : l.labelEn;
    if (l.external) {
      return (
        <a
          key={`${l.href}-${label}`}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className={LINK_CHIP}
        >
          {label}
          <ExternalLink size={12} aria-hidden="true" />
        </a>
      );
    }
    return (
      <Link
        key={`${l.href}-${label}`}
        href={l.href}
        onClick={() => {
          if (window.innerWidth < 1024) closePanel();
        }}
        className={LINK_CHIP}
      >
        {label}
      </Link>
    );
  };

  const langButton = (active: boolean, onClick: () => void, label: string) => (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[30px] rounded-full px-3 text-xs font-semibold transition-colors ${
        active
          ? 'bg-emerald-600 text-white shadow-sm'
          : 'bg-white text-slate-600 hover:bg-slate-100'
      }`}
    >
      {label}
    </button>
  );

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask e-bujji — Voice & chat assistant (English / తెలుగు)"
          title="Ask e-bujji — Voice & chat assistant (English / తెలుగు)"
          className="no-print fixed bottom-20 lg:bottom-6 right-4 z-40 neu-btn-emerald inline-flex min-h-[46px] items-center gap-2 rounded-full px-4 text-sm font-bold shadow-lg transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <Sparkles size={18} aria-hidden="true" />
          <span>e-bujji</span>
          <Mic size={12} aria-hidden="true" className="opacity-80" />
        </button>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-label="e-bujji assistant"
          className="no-print fixed bottom-20 lg:bottom-6 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[75vh] sm:max-h-[600px] flex flex-col rounded-3xl neu-raised overflow-hidden border border-white/90 bg-slate-50"
        >
          <header className="neu-hero-dark text-white px-4 py-3 flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500/20">
              <MessageCircle size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-base font-bold leading-tight">
                <span className="whitespace-nowrap">
                  e-bujji <span className="font-medium text-emerald-200">(ఈ-బుజ్జి)</span>
                </span>
              </p>
              <p className="truncate text-[11px] text-slate-300">Local &amp; anonymous</p>
            </div>
            <button
              type="button"
              onClick={resetChat}
              aria-label={t('Reset chat', 'చాట్ రీసెట్')}
              title={t('Reset chat', 'చాట్ రీసెట్')}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10"
            >
              <RotateCcw size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (autoSpeak) stopSpeaking();
                setAutoSpeak((v) => !v);
              }}
              aria-pressed={autoSpeak}
              aria-label={t('Auto-speak replies', 'జవాబులు స్వయంగా చదవండి')}
              title={t('Auto-speak replies', 'జవాబులు స్వయంగా చదవండి')}
              className={`flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10 ${
                autoSpeak ? 'text-emerald-300' : ''
              }`}
            >
              {autoSpeak ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
            </button>
            <button
              type="button"
              onClick={closePanel}
              aria-label="Close"
              title="Close"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-slate-200 bg-white px-3 py-1.5">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Voice in:</span>
              <div className="flex gap-1 rounded-full bg-slate-100 p-0.5">
                {langButton(voiceInputLang === 'en-IN', () => setVoiceInputLang('en-IN'), 'EN-IN')}
                {langButton(voiceInputLang === 'te-IN', () => setVoiceInputLang('te-IN'), 'తెలుగు')}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Reply:</span>
              <div className="flex gap-1 rounded-full bg-slate-100 p-0.5">
                {langButton(replyPref === 'auto', () => setReplyPref('auto'), 'Auto')}
                {langButton(replyPref === 'en', () => setReplyPref('en'), 'EN')}
                {langButton(replyPref === 'te', () => setReplyPref('te'), 'తెలుగు')}
              </div>
            </div>
          </div>

          {notice && (
            <div
              role="status"
              className="mx-3 mt-2 flex items-start justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800"
            >
              <span>{notice}</span>
              <button
                type="button"
                onClick={() => setNotice(null)}
                aria-label="Dismiss"
                className="shrink-0 text-amber-700 hover:text-amber-900"
              >
                <X size={14} aria-hidden="true" />
              </button>
            </div>
          )}

          <div ref={listRef} className="flex-1 min-h-[220px] overflow-y-auto px-3 py-3 space-y-3">
            <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-slate-100 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm">
              <p className="whitespace-pre-line leading-relaxed">{siteLang === 'te' ? welcomeTe : welcomeEn}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {prompts.map((p) => {
                  const label = siteLang === 'te' ? p.te : p.en;
                  return (
                    <button
                      key={p.en}
                      type="button"
                      onClick={() => void runQuery(label, false)}
                      disabled={loading}
                      className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-50 transition-colors"
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {messages.map((msg) =>
              msg.role === 'user' ? (
                <div
                  key={msg.id}
                  className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-emerald-600 px-3.5 py-2 text-sm text-white shadow-sm"
                >
                  <p className="whitespace-pre-line break-words">{msg.text}</p>
                </div>
              ) : (
                <div
                  key={msg.id}
                  className="max-w-[92%] rounded-2xl rounded-bl-md border border-slate-100 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-sm"
                >
                  {msg.reply.badge && (
                    <span className="mb-2 inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      {msg.reply.badge}
                    </span>
                  )}
                  <p className="whitespace-pre-line break-words leading-relaxed">{msg.reply.text}</p>
                  {msg.reply.links.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {msg.reply.links.map((l) => renderLink(l, msg.reply.lang))}
                    </div>
                  )}
                  <div className="mt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => toggleSpeak(msg)}
                      aria-label={speakingId === msg.id ? 'Stop speaking' : 'Speak reply'}
                      className="neu-btn inline-flex min-h-[30px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-slate-600"
                    >
                      {speakingId === msg.id ? (
                        <VolumeX size={14} aria-hidden="true" />
                      ) : (
                        <Volume2 size={14} aria-hidden="true" />
                      )}
                      {speakingId === msg.id
                        ? msg.reply.lang === 'te' ? 'ఆపు' : 'Stop'
                        : msg.reply.lang === 'te' ? 'వినండి' : 'Speak'}
                    </button>
                  </div>
                </div>
              ),
            )}

            {loading && (
              <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-slate-100 bg-white px-3.5 py-2.5 text-xs text-slate-500 shadow-sm">
                {t('e-bujji is thinking…', 'ఈ-బుజ్జి ఆలోచిస్తోంది…')}
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleMic}
                aria-label={listening ? 'Stop listening' : 'Start voice input'}
                title={sttSupported ? (listening ? 'Stop listening' : 'Speak your question') : 'Voice input not supported'}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
                  listening
                    ? 'animate-pulse bg-red-600 text-white shadow-[0_0_0_4px_rgba(220,38,38,0.25)]'
                    : 'neu-btn text-slate-700'
                }`}
              >
                {listening ? <MicOff size={18} aria-hidden="true" /> : <Mic size={18} aria-hidden="true" />}
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  siteLang === 'te'
                    ? 'ప్రశ్న లేదా మైక్ నొక్కండి…'
                    : 'Ask or tap the mic…'
                }
                aria-label={t('Ask e-bujji', 'ఈ-బుజ్జిని అడగండి')}
                className="neu-inset min-h-[44px] min-w-0 flex-1 rounded-full bg-slate-50 px-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label={t('Send', 'పంపు')}
                title={t('Send', 'పంపు')}
                className="neu-btn-emerald flex h-11 w-11 shrink-0 items-center justify-center rounded-full disabled:opacity-40"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 truncate whitespace-nowrap text-center text-[10px] text-slate-500">
              100% browser-local • Zero login • Nothing saved
            </p>
          </form>
        </div>
      )}
    </>
  );
}

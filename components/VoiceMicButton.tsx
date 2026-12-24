'use client';

import { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface SpeechRecognitionResultLike {
  transcript?: string;
}

interface SpeechRecognitionEventLike {
  results?: ArrayLike<ArrayLike<SpeechRecognitionResultLike>>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

export default function VoiceMicButton({
  onTranscript,
}: {
  onTranscript: (spokenText: string) => void;
}) {
  const { lang } = useLanguage();
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      window.alert(
        lang === 'te'
          ? 'వాయిస్ టైపింగ్ Chrome / Edge / Android బ్రౌజర్లలో మాత్రమే పనిచేస్తుంది.'
          : 'Voice typing is supported in Chrome / Edge / Android browsers.'
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'te' ? 'te-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListening(true);
    recognition.onresult = (event) => {
      const text = event.results?.[0]?.[0]?.transcript || '';
      if (text) onTranscript(text);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  return (
    <button
      type="button"
      onClick={startListening}
      title={lang === 'te' ? 'మాట్లాడి నమోదు చేయండి' : 'Dictate locally using browser mic'}
      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-xl font-bold text-xs sm:text-sm border transition shrink-0 cursor-pointer ${
        listening
          ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
          : 'bg-slate-900 text-amber-300 border-slate-800 hover:bg-slate-800'
      }`}
    >
      {listening ? (
        <>
          <MicOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{lang === 'te' ? 'వింటోంది...' : 'Listening...'}</span>
        </>
      ) : (
        <>
          <Mic className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{lang === 'te' ? 'మాట్లాడండి' : 'Speak'}</span>
        </>
      )}
    </button>
  );
}

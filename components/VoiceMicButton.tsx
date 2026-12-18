'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function VoiceMicButton({ onTranscript }: { onTranscript: (spokenText: string) => void }) {
  const { lang } = useLanguage();
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Voice typing is supported in Chrome / Edge / Android browsers.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang === 'TE' ? 'te-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListening(true);
    recognition.onresult = (event: any) => {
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
      title={lang === 'TE' ? 'మాట్లాడి అడగండి' : 'Speak your question'}
      className={`px-3.5 py-3 rounded-xl font-bold text-xs sm:text-sm border transition shrink-0 ${
        listening
          ? 'bg-red-600 text-white border-red-500 animate-pulse'
          : 'bg-slate-800 text-amber-300 border-slate-700 hover:bg-slate-700'
      }`}
    >
      {listening ? (lang === 'TE' ? '🎙️ వింటోంది...' : '🎙️ Listening...') : lang === 'TE' ? '🎤 మాట్లాడండి' : '🎤 Speak'}
    </button>
  );
}

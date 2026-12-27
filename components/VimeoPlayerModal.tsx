'use client';

import { useEffect } from 'react';
import { X, PlaySquare, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import AdSenseUnit from '@/components/AdSenseUnit';
import { useLanguage } from '@/context/LanguageContext';

export interface VimeoModalVideo {
  id: string;
  title: string;
  durationLabel?: string;
}

interface VimeoPlayerModalProps {
  video: VimeoModalVideo | null;
  onClose: () => void;
}

export default function VimeoPlayerModal({ video, onClose }: VimeoPlayerModalProps) {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [video, onClose]);

  if (!video) return null;

  const watchUrl = `https://vimeo.com/${video.id}`;
  const embedUrl = `https://player.vimeo.com/video/${video.id}?dnt=1&title=0&byline=0&portrait=0`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(watchUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div className="flex flex-col w-full max-w-4xl rounded-3xl border border-slate-700 bg-slate-900 text-white shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <PlaySquare className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold truncate">{video.title}</h2>
              <p className="text-[11px] text-slate-400">
                Pixelvide Official Vimeo • {video.durationLabel || 'Tutorial Video'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-xl bg-slate-800 hover:bg-rose-600 px-2.5 py-2 min-h-[40px] min-w-[40px] text-white cursor-pointer transition shrink-0"
            aria-label={lang === 'te' ? 'వీడియో మూసివేయండి' : 'Close video'}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 16:9 Embedded Vimeo Player */}
        <div className="relative w-full aspect-video bg-black">
          <iframe
            src={embedUrl}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>

        {/* Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-slate-950/70 text-xs">
          <span className="font-mono text-slate-400 truncate max-w-full">{watchUrl}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-2 min-h-[40px] font-bold text-slate-100 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>{lang === 'te' ? 'కాపీ అయింది' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'te' ? 'లింక్ కాపీ' : 'Copy Link'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.open(watchUrl, '_blank', 'noopener,noreferrer')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 min-h-[40px] font-bold text-white cursor-pointer"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'Vimeo లో తెరవండి' : 'Open on Vimeo'}</span>
            </button>
          </div>
        </div>

        {/* Policy-Safe Non-Blocking Companion Ad Slot (renders only when numeric slot ID is configured) */}
        <div className="hidden has-[aside]:block bg-[#edf1f6] px-4 sm:px-5 py-3 border-t border-slate-300/60">
          <AdSenseUnit slotId="video-modal-ad" format="leaderboard" hideWhenInactive />
        </div>
      </div>
    </div>
  );
}

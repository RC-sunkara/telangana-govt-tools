'use client';

import { useEffect, useState, useRef } from 'react';
import {
  X,
  Download,
  FileText,
  BookOpen,
  Maximize2,
  Minimize2,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { type OfficialGovtPdf } from '@/data/officialPdfs';
import { useLanguage } from '@/context/LanguageContext';

interface PdfReaderModalProps {
  pdf: OfficialGovtPdf | null;
  onClose: () => void;
  onDownload?: (fileName: string) => void;
  readOnly?: boolean;
}

export default function PdfReaderModal({
  pdf,
  onClose,
  onDownload,
  readOnly = false,
}: PdfReaderModalProps) {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<'pdf' | 'notes'>('pdf');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const allowDownload = Boolean(onDownload) && !readOnly;

  useEffect(() => {
    if (!pdf) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [pdf, onClose]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  if (!pdf) return null;

  const pdfUrl = `/official-pdfs/${pdf.fileName}`;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && dialogRef.current) {
      dialogRef.current.requestFullscreen?.().catch(() => {});
    } else if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'te' ? pdf.titleTe : pdf.titleEn}
    >
      <div
        ref={dialogRef}
        className="flex flex-col w-full max-w-6xl h-[94vh] rounded-2xl border border-slate-700 bg-white shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-3 text-white shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className="rounded-md bg-rose-600 px-2 py-0.5 text-white">
                PDF • {pdf.sizeMb}
              </span>
              <span className="rounded-md bg-emerald-500/20 border border-emerald-400/30 px-2 py-0.5 text-emerald-200">
                {pdf.usedForTests}
              </span>
              {pdf.yearTag && (
                <span className="rounded-md bg-amber-400/20 border border-amber-300/30 px-2 py-0.5 text-amber-200">
                  {pdf.yearTag}
                </span>
              )}
              {readOnly && (
                <span className="rounded-md bg-slate-700 border border-slate-500 px-2 py-0.5 text-slate-200">
                  {lang === 'te' ? 'చదవడానికి మాత్రమే' : 'Read Only'}
                </span>
              )}
            </div>
            <h2 className="mt-1 text-sm sm:text-base font-extrabold truncate">
              {lang === 'te' ? pdf.titleTe : pdf.titleEn}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 px-3 py-2 min-h-[40px] text-xs font-bold text-slate-200 cursor-pointer"
              title={lang === 'te' ? 'ఫుల్ స్క్రీన్' : 'Fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {allowDownload && onDownload && (
              <button
                type="button"
                onClick={() => onDownload(pdf.fileName)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-3.5 py-2 min-h-[40px] text-xs font-bold text-white cursor-pointer"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">
                  {lang === 'te' ? 'డౌన్‌లోడ్' : 'Download'}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-xl bg-slate-800 hover:bg-rose-600 px-2.5 py-2 min-h-[40px] min-w-[40px] text-white cursor-pointer transition"
              aria-label={lang === 'te' ? 'మూసివేయండి' : 'Close reader'}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* View Toggle Bar: Read PDF vs Quick Study Notes */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-100 border-b border-slate-200 px-4 py-2 shrink-0">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab('pdf')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 min-h-[38px] text-xs font-bold transition cursor-pointer ${
                tab === 'pdf'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'PDF చదవండి' : 'Read PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('notes')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 min-h-[38px] text-xs font-bold transition cursor-pointer ${
                tab === 'notes'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'క్విక్ నోట్స్' : 'Quick Study Notes'}</span>
            </button>
          </div>

          <span className="text-[11px] font-mono text-slate-500 truncate max-w-full">
            {pdf.sourceOrg}
          </span>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-auto bg-slate-200/70">
          {tab === 'pdf' ? (
            <div className="flex flex-col h-full">
              <div className="sm:hidden flex items-center gap-2 bg-amber-50 border-b border-amber-200 px-3 py-2 text-[11px] text-amber-950">
                <Info className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
                <span>
                  {allowDownload
                    ? lang === 'te'
                      ? 'ఫోన్ బ్రౌజర్‌లో PDF చిన్నగా కనిపిస్తే "క్విక్ నోట్స్" చూడండి లేదా "డౌన్‌లోడ్" నొక్కండి.'
                      : 'On small phone screens, switch to "Quick Study Notes" or tap "Download" for best reading.'
                    : lang === 'te'
                      ? 'ఫోన్ బ్రౌజర్‌లో సులువుగా చదవడానికి "క్విక్ నోట్స్" ట్యాబ్ ఉపయోగించండి.'
                      : 'On small phone screens, switch to "Quick Study Notes" for comfortable reading.'}
                </span>
              </div>
              <iframe
                src={
                  readOnly
                    ? `${pdfUrl}#toolbar=0&navpanes=0&view=FitH`
                    : `${pdfUrl}#view=FitH`
                }
                title={lang === 'te' ? pdf.titleTe : pdf.titleEn}
                className="w-full flex-1 bg-white border-0 min-h-[60vh]"
              />
            </div>
          ) : (
            <div className="mx-auto max-w-3xl p-4 sm:p-8 space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-sm space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    {lang === 'te' ? 'సంక్షిప్త వివరణ' : 'Optimized Quick Overview'}
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-slate-900">
                    {lang === 'te' ? pdf.titleTe : pdf.titleEn}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                    {lang === 'te' ? pdf.noteTe : pdf.noteEn}
                  </p>
                </div>

                {pdf.highlightsEn && pdf.highlightsEn.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {lang === 'te' ? 'ముఖ్యమైన అంశాలు (త్వరిత రివిజన్)' : 'Key Study Highlights'}
                    </p>
                    <ul className="space-y-2">
                      {(lang === 'te' && pdf.highlightsTe ? pdf.highlightsTe : pdf.highlightsEn).map(
                        (pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200 px-3.5 py-2.5 text-sm text-slate-900"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                )}

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700 space-y-1">
                  <p>
                    <strong>{lang === 'te' ? 'పరీక్షలు / ఉపయోగం: ' : 'Useful For: '}</strong>
                    {pdf.usedForTests}
                  </p>
                  <p>
                    <strong>{lang === 'te' ? 'అధికారిక సోర్స్: ' : 'Official Source: '}</strong>
                    <span className="font-mono">{pdf.sourceOrg}</span>
                  </p>
                  <p>
                    <strong>{lang === 'te' ? 'ఫైల్ సైజ్: ' : 'File Size: '}</strong>
                    {pdf.sizeMb}
                  </p>
                </div>

                {allowDownload && onDownload && (
                  <button
                    type="button"
                    onClick={() => onDownload(pdf.fileName)}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 min-h-[48px] text-sm font-extrabold transition cursor-pointer"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {lang === 'te'
                        ? `పూర్తి PDF డౌన్‌లోడ్ (${pdf.sizeMb})`
                        : `Download Full Official PDF (${pdf.sizeMb})`}
                    </span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

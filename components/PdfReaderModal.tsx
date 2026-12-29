'use client';

import { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Copy,
  Check,
  CheckCircle2,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { type OfficialGovtPdf } from '@/data/officialPdfs';
import { useLanguage } from '@/context/LanguageContext';

interface PdfReaderModalProps {
  pdf: OfficialGovtPdf | null;
  onClose: () => void;
  onDownload?: (fileName: string) => void;
  readOnly?: boolean;
}

/**
 * Copyright-safe Official Source Modal:
 * TG Desk does NOT store or redistribute third-party government PDFs.
 * Shows original bilingual study summaries & links directly to the authoritative .gov.in URL in a new tab.
 */
export default function PdfReaderModal({ pdf, onClose }: PdfReaderModalProps) {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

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

  if (!pdf) return null;

  const highlights = lang === 'te' ? pdf.highlightsTe : pdf.highlightsEn;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(pdf.sourceUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'te' ? pdf.titleTe : pdf.titleEn}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex flex-col w-full max-w-2xl max-h-[90vh] rounded-3xl border border-slate-700 bg-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 bg-slate-900 px-5 py-4 text-white shrink-0">
          <div className="min-w-0 flex-1 space-y-1.5">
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
            </div>
            <h2 className="text-base sm:text-lg font-extrabold leading-snug">
              {lang === 'te' ? pdf.titleTe : pdf.titleEn}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-xl bg-slate-800 hover:bg-rose-600 px-2.5 py-2 min-h-[40px] min-w-[40px] text-white cursor-pointer transition shrink-0"
            aria-label={lang === 'te' ? 'మూసివేయండి' : 'Close'}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 text-sm text-slate-700">
          <div className="flex items-start gap-2.5">
            <FileText className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              {lang === 'te' ? pdf.noteTe : pdf.noteEn}
            </p>
          </div>

          {highlights && highlights.length > 0 && (
            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 space-y-2">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                {lang === 'te' ? 'ముఖ్య అంశాలు (TG Desk సారాంశం)' : 'Key Study Points (TG Desk Summary)'}
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-xs sm:text-sm space-y-1.5">
            <p>
              <strong>{lang === 'te' ? 'పరీక్ష కోడ్‌లు / ఉపయోగం: ' : 'Useful For: '}</strong>
              {pdf.usedForTests}
            </p>
            <p>
              <strong>{lang === 'te' ? 'అధికారిక మూలం: ' : 'Official Issuing Portal: '}</strong>
              <span>{pdf.sourceOrg}</span>
            </p>
            <p className="font-mono text-[11px] text-slate-500 break-all">
              {pdf.sourceUrl}
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200/90 p-3.5 flex items-start gap-2 text-xs text-amber-950 leading-relaxed">
            <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              {lang === 'te'
                ? 'కాపీరైట్ భద్రత కోసం ఈ PDF ఫైల్‌ను tgdesk.in సర్వర్‌లో నిల్వ చేయము. క్రింది బటన్ నేరుగా అధికారిక .gov.in వెబ్‌సైట్‌ను కొత్త ట్యాబ్‌లో తెరుస్తుంది.'
                : 'For copyright compliance and up-to-date accuracy, tgdesk.in does not host or redistribute this PDF. The button below opens the original document directly on the official .gov.in portal in a new tab.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={pdf.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 min-h-[46px] text-xs sm:text-sm font-extrabold transition"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'te'
                  ? 'అధికారిక .gov.in లో PDF తెరవండి'
                  : `Open Official PDF on .gov.in (${pdf.sizeMb})`}
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 px-4 py-3 min-h-[46px] text-xs font-bold cursor-pointer transition"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>{lang === 'te' ? 'కాపీ అయింది' : 'Copied'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'te' ? 'లింక్ కాపీ' : 'Copy Link'}</span>
                </>
              )}
            </button>
          </div>

          {pdf.id === 'new-ehs' && (
            <p className="text-xs text-slate-600">
              {lang === 'te' ? 'కొత్త NEHS పోర్టల్: ' : 'Latest NEHS portal: '}
              <a
                href="https://nehs.telangana.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-700 underline underline-offset-2"
              >
                nehs.telangana.gov.in
              </a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

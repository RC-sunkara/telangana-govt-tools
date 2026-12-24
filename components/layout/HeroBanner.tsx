'use client';

import {
  ShieldCheck,
  Sparkles,
  Library,
  Building2,
  Keyboard,
  Presentation,
  BookOpen,
  FileText,
  Monitor,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export type PortalSectionId =
  | 'knowledge'
  | 'practice'
  | 'pgdca'
  | 'typing'
  | 'utilities'
  | 'templates'
  | 'tutorials';

interface HeroBannerProps {
  onSelectSection?: (section: PortalSectionId) => void;
}

export default function HeroBanner({ onSelectSection }: HeroBannerProps) {
  const { lang } = useLanguage();

  const quickCards: {
    id: PortalSectionId;
    icon: typeof Library;
    titleEn: string;
    titleTe: string;
    descEn: string;
    descTe: string;
    accent: string;
  }[] = [
    {
      id: 'knowledge',
      icon: Library,
      titleEn: 'PDFs & Videos',
      titleTe: 'PDFలు & వీడియోలు',
      descEn: '40 PDFs + Vimeo guides',
      descTe: '40 PDFలు + Vimeo గైడ్‌లు',
      accent: 'text-emerald-300',
    },
    {
      id: 'practice',
      icon: BookOpen,
      titleEn: 'Tests & Assign.',
      titleTe: 'టెస్ట్ & అసైన్‌మెంట్',
      descEn: '30 Qs + 5 cases (shuffled)',
      descTe: 'ప్రతిసారీ కొత్త ప్రశ్నలు',
      accent: 'text-sky-300',
    },
    {
      id: 'pgdca',
      icon: Monitor,
      titleEn: 'PGDCA Course',
      titleTe: 'PGDCA కోర్సు',
      descEn: '6 modules w/ diagrams',
      descTe: 'చిత్రాలతో 6 మాడ్యూల్స్',
      accent: 'text-cyan-300',
    },
    {
      id: 'typing',
      icon: Keyboard,
      titleEn: 'Daily Typing',
      titleTe: 'టైపింగ్ ప్రాక్టీస్',
      descEn: 'EN & Telugu WPM arena',
      descTe: 'ఇంగ్లీష్ & తెలుగు స్పీడ్',
      accent: 'text-amber-300',
    },
    {
      id: 'utilities',
      icon: Building2,
      titleEn: 'Tax & Office',
      titleTe: 'ట్యాక్స్ & ఆఫీస్',
      descEn: 'Excel .xlsx, DDO roll',
      descTe: 'Excel, DDO రోల్, మెమో',
      accent: 'text-teal-300',
    },
    {
      id: 'templates',
      icon: FileText,
      titleEn: 'Word Letters',
      titleTe: 'Word లెటర్లు',
      descEn: 'Free A4 .docx drafts',
      descTe: 'ఉచిత A4 దరఖాస్తులు',
      accent: 'text-indigo-300',
    },
    {
      id: 'tutorials',
      icon: Presentation,
      titleEn: '16 IFMIS Decks',
      titleTe: '16 IFMIS గైడ్‌లు',
      descEn: 'Explained in simple terms',
      descTe: 'చాలా సులువుగా స్లైడ్స్',
      accent: 'text-rose-300',
    },
  ];

  return (
    <section className="no-print px-3 sm:px-6 lg:px-8 pt-5">
      <div className="mx-auto max-w-7xl neu-hero-dark rounded-3xl p-5 sm:p-8 lg:p-10 text-white space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-emerald-400/30 px-3.5 py-1 text-xs font-bold text-emerald-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
              <span>
                {lang === 'te'
                  ? 'తెలంగాణ (TG) • 2029 వరకు ఉచితం • లాగిన్ లేదు'
                  : 'Telangana (TG) • Free till Dec 2029 • Zero Login'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              {lang === 'te'
                ? 'తెలంగాణ ప్రభుత్వ ఉద్యోగుల నాలెడ్జ్ బేస్ & ఆఫీస్ టూల్స్'
                : 'Telangana Govt Employees Knowledge Base & Suite'}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {lang === 'te'
                ? '40 అధికారిక DTA & MCRHRD PDFలు, సంబంధిత Pixelvide Vimeo వీడియోలు, ప్రతిసారీ మారే మాక్ టెస్ట్‌లు & అసైన్‌మెంట్స్, చిత్రాలతో PGDCA కోర్సు, టైపింగ్ మాస్టర్, ట్యాక్స్ Excel & సులువైన 16 IFMIS ప్రెజెంటేషన్‌లు.'
                : '40 official DTA & MCRHRD PDFs linked with official Pixelvide Vimeo videos, auto-shuffling Mock Tests & Assignments, illustrated PGDCA Course, Typing Master, Income Tax Excel & simple-term IFMIS presentations.'}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-2xl bg-white/10 border border-white/15 px-4 py-2.5 text-xs sm:text-sm font-semibold text-emerald-200 self-start">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {lang === 'te' ? 'ఎవరి వివరాలు అడగం • సేవ్ చేయం' : 'No login, no OTP, no data saved'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {quickCards.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectSection?.(c.id)}
                className="neu-glass-tile text-left rounded-2xl p-3 min-h-[44px] cursor-pointer"
              >
                <Icon className={`h-5 w-5 ${c.accent} mb-1.5`} aria-hidden="true" />
                <div className="text-xs font-bold text-white leading-snug">
                  {lang === 'te' ? c.titleTe : c.titleEn}
                </div>
                <div className="mt-1 text-[11px] text-slate-300 leading-snug">
                  {lang === 'te' ? c.descTe : c.descEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

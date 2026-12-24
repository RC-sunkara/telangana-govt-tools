'use client';

import { useState } from 'react';
import {
  ListTree,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Library,
  BookOpen,
  Monitor,
  Keyboard,
  Building2,
  FileText,
  Presentation,
  PlaySquare,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import type { PortalSectionId } from '@/components/layout/HeroBanner';

interface MasterPortalIndexProps {
  onSelectSection: (section: PortalSectionId) => void;
  videoCount: number;
}

export default function MasterPortalIndex({
  onSelectSection,
  videoCount,
}: MasterPortalIndexProps) {
  const { lang } = useLanguage();
  const [open, setOpen] = useState(true);

  const items: {
    num: string;
    id: PortalSectionId;
    icon: typeof Library;
    titleEn: string;
    titleTe: string;
    countLabelEn: string;
    countLabelTe: string;
    descEn: string;
    descTe: string;
  }[] = [
    {
      num: '01',
      id: 'knowledge',
      icon: Library,
      titleEn: 'Knowledge Base, Official PDFs & Vimeo Videos',
      titleTe: 'నాలెడ్జ్ బేస్, అధికారిక PDFలు & వీడియోలు',
      countLabelEn: `40 PDFs • 16 Guides • ${videoCount} Videos`,
      countLabelTe: `40 PDFలు • 16 గైడ్‌లు • ${videoCount} వీడియోలు`,
      descEn: 'Read/download DTA & MCRHRD manuals, matched to official Pixelvide Vimeo tutorials.',
      descTe: 'DTA & MCRHRD పుస్తకాలు, సంబంధిత Vimeo వీడియోలు & TGPSC PC-001–162 సిలబస్.',
    },
    {
      num: '02',
      id: 'practice',
      icon: BookOpen,
      titleEn: 'Unified Assignments & Rotating Mock Tests',
      titleTe: 'అసైన్‌మెంట్స్ & రొటేటింగ్ మాక్ టెస్ట్‌లు',
      countLabelEn: '30+ Qs + 5 Cases (Shuffles Daily/Reload)',
      countLabelTe: '30+ ప్రశ్నలు + 5 కేసులు (ప్రతి రీలోడ్‌కు కొత్త క్రమం)',
      descEn: 'Assignments + PDF Mock Tests merged into one with fresh shuffled question order on every load.',
      descTe: 'అసైన్‌మెంట్స్ & మాక్ టెస్ట్‌లు ఒకే చోట — ప్రతిసారీ ప్రశ్నలు మారిపోతాయి.',
    },
    {
      num: '03',
      id: 'pgdca',
      icon: Monitor,
      titleEn: 'PGDCA & PC-162 Course (With Visual Diagrams)',
      titleTe: 'PGDCA & PC-162 కోర్సు (చిత్రాలతో)',
      countLabelEn: '6 Illustrated Modules • 32 Hrs',
      countLabelTe: '6 చిత్రాల మాడ్యూల్స్ • 32 గంటలు',
      descEn: 'Word, Excel, PowerPoint, DBMS/SQL & Cyber Safety with easy diagram explanations.',
      descTe: 'Word, Excel, PPT, SQL & సైబర్ భద్రత — బొమ్మలతో సులువుగా నేర్చుకోండి.',
    },
    {
      num: '04',
      id: 'typing',
      icon: Keyboard,
      titleEn: 'Daily Typing Master (EN & తెలుగు)',
      titleTe: 'రోజువారీ టైపింగ్ మాస్టర్ (EN & తెలుగు)',
      countLabelEn: 'Daily Drill • 4 Levels • Custom',
      countLabelTe: 'రోజువారీ డ్రిల్ • 4 లెవల్స్',
      descEn: 'Live WPM, CPM, accuracy highlighting & on-screen next-key guide.',
      descTe: 'లైవ్ WPM, ఖచ్చితత్వం & కీబోర్డ్ గైడ్‌తో రోజూ సాధన.',
    },
    {
      num: '05',
      id: 'utilities',
      icon: Building2,
      titleEn: 'Income Tax Excel, DDO Roll & Office Utilities',
      titleTe: 'ఆదాయపు పన్ను Excel, DDO రోల్ & ఆఫీస్ టూల్స్',
      countLabelEn: '3-Sheet .xlsx • Radar • Memo',
      countLabelTe: 'Excel • రాడార్ • నోట్-ఫైల్',
      descEn: 'Tax Optimizer, DDO Bulk Arrear Roll, DOM Note-File Studio, GO Vault & Holidays.',
      descTe: 'ట్యాక్స్ Excel, DDO రోల్, వాయిస్ మెమో స్టూడియో, GO వాల్ట్ & సెలవులు.',
    },
    {
      num: '06',
      id: 'templates',
      icon: FileText,
      titleEn: 'Secretariat Word (.docx) Letter Templates',
      titleTe: 'సెక్రటేరియట్ Word (.docx) లెటర్ టెంప్లేట్లు',
      countLabelEn: 'Free A4 Local Export',
      countLabelTe: 'ఉచిత A4 డౌన్‌లోడ్',
      descEn: 'Leave, Surrender, Increment & NOC letters generated strictly in your browser.',
      descTe: 'సెలవులు, సరెండర్, ఇంక్రిమెంట్ & NOC లెటర్లు మీ ఫోన్‌లోనే తయారు చేసుకోండి.',
    },
    {
      num: '07',
      id: 'tutorials',
      icon: Presentation,
      titleEn: 'Modern IFMIS Bill Presentations (Simple Terms)',
      titleTe: 'IFMIS బిల్లుల స్లైడ్ ప్రెజెంటేషన్‌లు (సులువుగా)',
      countLabelEn: '16 Interactive Decks + Vimeo',
      countLabelTe: '16 స్లైడ్ గైడ్‌లు + వీడియోలు',
      descEn: 'Step-by-step Form-47, e-Sign, Arrears, Legal Heir & Works decks explained simply.',
      descTe: 'Form-47, e-Sign, బకాయిలు, లీగల్ హెయిర్ & వర్క్స్ బిల్లులు చాలా సులువుగా.',
    },
  ];

  return (
    <section
      aria-label={lang === 'te' ? 'వెబ్‌సైట్ ఇండెక్స్' : 'Portal Master Index'}
      className="neu-raised rounded-3xl p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="neu-btn-slate flex h-10 w-10 items-center justify-center rounded-xl text-emerald-400">
            <ListTree className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te' ? 'పోర్టల్ ఇండెక్స్ (విషయ సూచిక)' : 'Master Portal Index'}
            </h2>
            <p className="text-xs text-slate-600">
              {lang === 'te'
                ? 'మీకు కావాల్సిన విభాగంలోకి ఒక్క క్లిక్‌తో వెళ్ళండి.'
                : 'Quick Table of Contents — jump straight to any book, test, course, or bill guide.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="neu-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 min-h-[40px] text-xs font-bold text-slate-800 cursor-pointer"
        >
          {open ? (
            <>
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'దాచు' : 'Hide Index'}</span>
            </>
          ) : (
            <>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'ఇండెక్స్ చూపించు' : 'Show Index'}</span>
            </>
          )}
        </button>
      </div>

      {open && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className="group neu-btn text-left rounded-2xl p-3.5 flex flex-col justify-between gap-2 min-h-[44px] cursor-pointer"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-700">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.num}</span>
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                    {lang === 'te' ? item.titleTe : item.titleEn}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {lang === 'te' ? item.descTe : item.descEn}
                  </p>
                </div>
                <div className="pt-1 flex items-center gap-1 text-[10px] font-bold text-amber-800">
                  <PlaySquare className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? item.countLabelTe : item.countLabelEn}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

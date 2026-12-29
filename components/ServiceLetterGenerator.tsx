'use client';

import { useState, useMemo, useSyncExternalStore } from 'react';
import { Lightbulb, ShieldCheck, Copy, Check, Printer, RotateCcw } from 'lucide-react';
import {
  SERVICE_LETTER_TEMPLATES,
  LetterCategory,
  EmployeeMeta,
} from '@/data/serviceLetterTemplates';
import { generateServiceLetterDocxBlob, resolveLetterSubject } from '@/lib/exportServiceLetterDocx';
import DocxExportButton from './DocxExportButton';
import { useLanguage } from '@/context/LanguageContext';

const emptySubscribe = () => () => {};
let cachedClientDate: string | null = null;
function getClientDateSnapshot() {
  if (cachedClientDate === null) {
    cachedClientDate = new Date().toLocaleDateString('en-GB');
  }
  return cachedClientDate;
}

const LEAVE_GROUPS = [
  { id: 'regular' as const, en: 'Regular Leaves', te: 'సాధారణ సెలవులు' },
  { id: 'medical' as const, en: 'Medical / HPL', te: 'మెడికల్ / HPL' },
  { id: 'special' as const, en: 'Maternity, Paternity & Special', te: 'మెటర్నిటీ, పెటర్నిటీ & స్పెషల్' },
  { id: 'other' as const, en: 'NOC & SR Requests', te: 'NOC & SR అప్లికేషన్లు' },
];

export default function ServiceLetterGenerator({
  defaultCategory = 'CASUAL_LEAVE',
}: {
  defaultCategory?: LetterCategory;
}) {
  const { lang } = useLanguage();
  const defaultDate = useSyncExternalStore(emptySubscribe, getClientDateSnapshot, () => '');
  const [selectedId, setSelectedId] = useState<LetterCategory>(defaultCategory);
  const [group, setGroup] = useState<'regular' | 'medical' | 'special' | 'other'>('regular');
  const [dateEdited, setDateEdited] = useState(false);
  const [emp, setEmp] = useState<EmployeeMeta>({
    name: '',
    designation: '',
    office: '',
    employeeId: '',
    headOfOfficeTitle: 'The Head of Office / DDO,',
    throughProperChannel: '',
    place: '',
    date: '',
  });
  const [dynamicData, setDynamicData] = useState<Record<string, string>>({});
  const [copiedLetter, setCopiedLetter] = useState(false);

  const visibleTemplates = useMemo(
    () => SERVICE_LETTER_TEMPLATES.filter((t) => t.group === group),
    [group]
  );

  const activeTemplate = useMemo(
    () => SERVICE_LETTER_TEMPLATES.find((t) => t.id === selectedId) || visibleTemplates[0],
    [selectedId, visibleTemplates]
  );

  const resolvedEmp = useMemo(
    () => ({ ...emp, date: dateEdited ? emp.date : defaultDate }),
    [emp, dateEdited, defaultDate]
  );

  const resolvedSubject = useMemo(
    () => resolveLetterSubject(activeTemplate, dynamicData),
    [activeTemplate, dynamicData]
  );

  const previewParagraphs = useMemo(
    () => activeTemplate.buildBodyParagraphs(dynamicData, resolvedEmp),
    [activeTemplate, dynamicData, resolvedEmp]
  );

  return (
    <div className="space-y-5">
      {/* Group Filter */}
      <div className="flex flex-wrap gap-2">
        {LEAVE_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => {
              setGroup(g.id);
              const first = SERVICE_LETTER_TEMPLATES.find((t) => t.group === g.id);
              if (first) {
                setSelectedId(first.id);
                setDynamicData({});
              }
            }}
            className={`rounded-xl px-3.5 py-2 min-h-[40px] text-xs font-bold cursor-pointer ${
              group === g.id ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
            }`}
          >
            {lang === 'te' ? g.te : g.en}
          </button>
        ))}
      </div>

      {/* Quick Leave Type Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {visibleTemplates.map((tpl) => {
          const active = tpl.id === activeTemplate.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => {
                setSelectedId(tpl.id);
                setDynamicData({});
              }}
              className={`text-left rounded-xl px-3.5 py-2.5 min-h-[44px] text-xs font-bold cursor-pointer ${
                active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
              }`}
            >
              {lang === 'te' ? tpl.nameTe : tpl.name}
            </button>
          );
        })}
      </div>

      {/* 30-Year AO Rule Tip */}
      <div className="neu-inset-sm rounded-2xl px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-950 border-l-4 border-emerald-600">
        <Lightbulb className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <span className="font-extrabold text-emerald-800">
            {lang === 'te' ? 'ఆఫీస్ రూల్ సూచన: ' : 'AO Desk Tip: '}
          </span>
          <span>{lang === 'te' ? activeTemplate.aoTipTe : activeTemplate.aoTipEn}</span>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          {lang === 'te'
            ? 'మీరు టైప్ చేసే వివరాలు మీ బ్రౌజర్‌లోనే ఉంటాయి — ఎక్కడా సేవ్ కావు.'
            : '100% private & local — typed details stay in your browser only.'}
        </span>
      </div>

      {/* Leave-Specific Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
        {activeTemplate.dynamicFields.map((field) => (
          <label key={field.key} className="block">
            <span className="font-bold text-slate-700">{field.label}</span>
            <input
              type={field.type === 'number' ? 'number' : 'text'}
              placeholder={field.placeholder}
              value={dynamicData[field.key] || ''}
              onChange={(e) => setDynamicData({ ...dynamicData, [field.key]: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
        ))}
      </div>

      {/* Employee & Office Details */}
      <div className="pt-3 border-t border-slate-300/60 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            {lang === 'te' ? 'మీ వివరాలు (ఐచ్ఛికం — స్థానికంగా మాత్రమే)' : 'Your Details (Optional — Local Only)'}
          </p>
          <button
            type="button"
            onClick={() => {
              setDynamicData({});
              setEmp({
                name: '',
                designation: '',
                office: '',
                employeeId: '',
                headOfOfficeTitle: 'The Head of Office / DDO,',
                throughProperChannel: '',
                place: '',
                date: '',
              });
              setDateEdited(false);
            }}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>{lang === 'te' ? 'ఫారమ్ క్లియర్ చేయండి' : 'Clear Form'}</span>
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'పూర్తి పేరు' : 'Full Name'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'పూర్తి పేరు' : 'Full Name'}
              value={emp.name}
              onChange={(e) => setEmp({ ...emp, name: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'హోదా' : 'Designation'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'హోదా (Designation)' : 'Designation'}
              value={emp.designation}
              onChange={(e) => setEmp({ ...emp, designation: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'ఆఫీస్ / శాఖ' : 'Office / School / Dept'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'ఆఫీస్ / పాఠశాల / శాఖ' : 'Office / School / Dept'}
              value={emp.office}
              onChange={(e) => setEmp({ ...emp, office: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'ఎంప్లాయీ ID' : 'Employee ID (optional)'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'ఎంప్లాయీ ID (ఐచ్ఛికం)' : 'Employee ID (optional)'}
              value={emp.employeeId}
              onChange={(e) => setEmp({ ...emp, employeeId: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'ఎవరికి (To)' : 'To (Head of Office)'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'ఎవరికి (ఉదా: ప్రిన్సిపాల్ / DEO)' : 'To (e.g., The Principal / DEO)'}
              value={emp.headOfOfficeTitle}
              onChange={(e) => setEmp({ ...emp, headOfOfficeTitle: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'సరైన ఛానెల్ ద్వారా' : 'Through Proper Channel'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'సరైన ఛానెల్ ద్వారా (ఐచ్ఛికం)' : 'Through Proper Channel (opt.)'}
              value={emp.throughProperChannel || ''}
              onChange={(e) => setEmp({ ...emp, throughProperChannel: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'స్థలం' : 'Place'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'స్థలం (ఉదా: వరంగల్)' : 'Place (e.g., Warangal)'}
              value={emp.place}
              onChange={(e) => setEmp({ ...emp, place: e.target.value })}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
          <label className="block">
            <span className="font-bold text-slate-700">{lang === 'te' ? 'తేదీ' : 'Date'}</span>
            <input
              type="text"
              placeholder={lang === 'te' ? 'తేదీ (DD/MM/YYYY)' : 'Date (DD/MM/YYYY)'}
              value={resolvedEmp.date}
              onChange={(e) => {
                setDateEdited(true);
                setEmp({ ...emp, date: e.target.value });
              }}
              className="neu-inset mt-1 w-full rounded-xl px-3 py-2.5 min-h-[42px] text-sm"
            />
          </label>
        </div>
      </div>

      {/* Crisp Readable A4 Live Preview (Standard Official English — Prints A4 Only!) */}
      <div className="print-only-area bg-white border border-slate-300 rounded-2xl p-5 sm:p-6 shadow-sm text-xs sm:text-sm text-slate-800 space-y-2.5 font-serif">
        <div className="text-right">
          <p>Place: {emp.place || '_________'}</p>
          <p>Date: {resolvedEmp.date}</p>
        </div>
        <div>
          <p className="font-bold">From:</p>
          <p className="pl-4">
            {emp.name || '[Your Name]'}, {emp.designation || '[Designation]'}
          </p>
          <p className="pl-4">{emp.office || '[Office Name]'}</p>
        </div>
        <div>
          <p className="font-bold">To:</p>
          <p className="pl-4">{emp.headOfOfficeTitle}</p>
          <p className="pl-4">{emp.office || '[Office Name]'}</p>
        </div>
        {emp.throughProperChannel && (
          <p>
            <span className="font-bold">Through Proper Channel:</span> {emp.throughProperChannel}
          </p>
        )}
        <p className="pt-1">Sir / Madam,</p>
        <p className="pl-4 font-bold">Sub: {resolvedSubject}</p>
        <div className="space-y-2 pt-1">
          {previewParagraphs.map((p, idx) => (
            <p key={idx} className="indent-6 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
        <div className="pt-2 text-xs text-slate-600">
          <strong>Enclosures:</strong> {activeTemplate.enclosures.join(' • ')}
        </div>
      </div>

      <div className="no-print flex flex-wrap gap-2">
        <button
          type="button"
          onClick={async () => {
            const plain = [
              `Place: ${emp.place || '_________'}`,
              `Date: ${resolvedEmp.date}`,
              '',
              `From:`,
              `${emp.name || '[Your Name]'}, ${emp.designation || '[Designation]'}`,
              `${emp.office || '[Office Name]'}`,
              '',
              `To:`,
              `${emp.headOfOfficeTitle}`,
              `${emp.office || '[Office Name]'}`,
              ...(emp.throughProperChannel ? ['', `Through Proper Channel: ${emp.throughProperChannel}`] : []),
              '',
              `Sir / Madam,`,
              `Sub: ${resolvedSubject}`,
              '',
              ...previewParagraphs,
              '',
              `Enclosures: ${activeTemplate.enclosures.join(' • ')}`,
            ].join('\n');
            try {
              await navigator.clipboard.writeText(plain);
              setCopiedLetter(true);
              setTimeout(() => setCopiedLetter(false), 2000);
            } catch {}
          }}
          className="neu-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 min-h-[42px] text-xs font-bold text-emerald-800 cursor-pointer"
        >
          {copiedLetter ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
          <span>{copiedLetter ? (lang === 'te' ? 'కాపీ అయింది!' : 'Copied!') : (lang === 'te' ? 'టెక్స్ట్ కాపీ' : 'Copy Text')}</span>
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="neu-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 min-h-[42px] text-xs font-bold text-slate-800 cursor-pointer"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>{lang === 'te' ? 'A4 ప్రింట్' : 'Print A4'}</span>
        </button>
      </div>

      <DocxExportButton
        buttonLabel={
          lang === 'te'
            ? 'ఉచిత A4 Word (.docx) డౌన్‌లోడ్'
            : 'Download Ready A4 Word (.docx)'
        }
        fileName={`${activeTemplate.id}_${emp.name.trim().replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'TG_Leave'}.docx`}
        whatsappText={`Free TG ${activeTemplate.name} Word (.docx) generator — private & zero login.`}
        whatsappLabel={lang === 'te' ? 'WhatsApp లో షేర్' : 'Share on WhatsApp'}
        onGenerateDocx={() => generateServiceLetterDocxBlob(activeTemplate, resolvedEmp, dynamicData)}
      />
    </div>
  );
}

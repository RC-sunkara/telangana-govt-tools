'use client';

import { useState, useMemo, useSyncExternalStore } from 'react';
import {
  SERVICE_LETTER_TEMPLATES,
  LetterCategory,
  EmployeeMeta,
} from '@/data/serviceLetterTemplates';
import { generateServiceLetterDocxBlob, resolveLetterSubject } from '@/lib/exportServiceLetterDocx';
import DocxExportButton from './DocxExportButton';

const emptySubscribe = () => () => {};
let cachedClientDate: string | null = null;
function getClientDateSnapshot() {
  if (cachedClientDate === null) {
    cachedClientDate = new Date().toLocaleDateString('en-GB');
  }
  return cachedClientDate;
}

export default function ServiceLetterGenerator({
  defaultCategory = 'EARNED_LEAVE',
}: {
  defaultCategory?: LetterCategory;
}) {
  const defaultDate = useSyncExternalStore(emptySubscribe, getClientDateSnapshot, () => '');
  const [selectedId, setSelectedId] = useState<LetterCategory>(defaultCategory);
  const [dateEdited, setDateEdited] = useState(false);
  const [emp, setEmp] = useState<EmployeeMeta>({
    name: '',
    designation: '',
    office: '',
    employeeId: '',
    headOfOfficeTitle: 'The Principal / Head of Office,',
    throughProperChannel: 'The Administrative Officer / Superintendent',
    place: '',
    date: '',
  });
  const [dynamicData, setDynamicData] = useState<Record<string, string>>({});

  const resolvedEmp = useMemo(
    () => ({ ...emp, date: dateEdited ? emp.date : defaultDate }),
    [emp, dateEdited, defaultDate]
  );

  const activeTemplate = useMemo(
    () => SERVICE_LETTER_TEMPLATES.find((t) => t.id === selectedId) || SERVICE_LETTER_TEMPLATES[0],
    [selectedId]
  );

  const resolvedSubject = useMemo(
    () => resolveLetterSubject(activeTemplate, dynamicData),
    [activeTemplate, dynamicData]
  );

  const previewParagraphs = useMemo(
    () => activeTemplate.buildBodyParagraphs(dynamicData, resolvedEmp),
    [activeTemplate, dynamicData, resolvedEmp]
  );

  const whatsappSummary = `Drafted my ${activeTemplate.name} formatted for Telangana office submission using Telangana Govt Service Tools.`;

  return (
    <div className="space-y-6">
      {/* Template Selector */}
      <div>
        <label className="block text-xs font-bold uppercase text-slate-700">
          Select Representation / Application Type
        </label>
        <select
          value={selectedId}
          onChange={(e) => {
            setSelectedId(e.target.value as LetterCategory);
            setDynamicData({});
          }}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium bg-slate-50"
        >
          {SERVICE_LETTER_TEMPLATES.map((tpl) => (
            <option key={tpl.id} value={tpl.id}>
              {tpl.name}
            </option>
          ))}
        </select>
      </div>

      {/* Employee & Office Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Your Full Name"
          value={emp.name}
          onChange={(e) => setEmp({ ...emp, name: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Designation (e.g., Junior Assistant)"
          value={emp.designation}
          onChange={(e) => setEmp({ ...emp, designation: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Office / College / Department Name"
          value={emp.office}
          onChange={(e) => setEmp({ ...emp, office: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Employee ID / Treasury ID"
          value={emp.employeeId}
          onChange={(e) => setEmp({ ...emp, employeeId: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Addressed To (e.g., The Principal / DEO)"
          value={emp.headOfOfficeTitle}
          onChange={(e) => setEmp({ ...emp, headOfOfficeTitle: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Through Proper Channel (Optional)"
          value={emp.throughProperChannel}
          onChange={(e) => setEmp({ ...emp, throughProperChannel: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Place (e.g., Hanamkonda)"
          value={emp.place}
          onChange={(e) => setEmp({ ...emp, place: e.target.value })}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          placeholder="Date (DD-MM-YYYY)"
          value={resolvedEmp.date}
          onChange={(e) => {
            setDateEdited(true);
            setEmp({ ...emp, date: e.target.value });
          }}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      {/* Template-Specific Fields */}
      <div className="border-t border-slate-200 pt-4">
        <p className="text-xs font-bold uppercase text-slate-600 mb-3">Application Specific Details</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {activeTemplate.dynamicFields.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-medium text-slate-700">{field.label}</label>
              <input
                type={field.type === 'number' ? 'number' : 'text'}
                placeholder={field.placeholder}
                value={dynamicData[field.key] || ''}
                onChange={(e) => setDynamicData({ ...dynamicData, [field.key]: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Live Watermarked A4 Letter Preview */}
      <div className="relative bg-white border border-slate-300 rounded-lg p-6 shadow-inner text-xs text-slate-800 space-y-2 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
          <span className="-rotate-12 text-2xl sm:text-3xl font-extrabold tracking-widest text-slate-900 uppercase text-center">
            DRAFT PREVIEW — DOWNLOAD A4 WORD FILE
          </span>
        </div>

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

        <div className="space-y-2 pt-2 blur-[0.7px]">
          {previewParagraphs.map((p, idx) => (
            <p key={idx} className="indent-6 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </div>

      <DocxExportButton
        buttonLabel="Download Ready-to-Print A4 Word Letter (₹29)"
        amountInPaise={2900}
        receiptNote={`tg_letter_${selectedId.toLowerCase()}`}
        description={`${activeTemplate.name} (A4 DOCX)`}
        fileName={`${activeTemplate.id}_${emp.name.replace(/\s+/g, '_') || 'Application'}.docx`}
        prefillName={emp.name}
        whatsappText={whatsappSummary}
        whatsappLabel="Share Tool on WhatsApp"
        onGenerateDocx={() => generateServiceLetterDocxBlob(activeTemplate, resolvedEmp, dynamicData)}
      />
    </div>
  );
}

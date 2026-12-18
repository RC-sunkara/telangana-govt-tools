'use client';

import { useState } from 'react';
import VoiceMicButton from '@/components/VoiceMicButton';

type DraftMode = 'NOTE_FILE' | 'MEMO_REPLY';

export default function NoteFileAndMemoStudio() {
  const [mode, setMode] = useState<DraftMode>('NOTE_FILE');
  const [officeName, setOfficeName] = useState('O/o The District Collector, Hyderabad');
  const [fileNo, setFileNo] = useState('Rc.No.A1/2026/104');
  const [subject, setSubject] = useState('Sanction of 15 days Earned Leave Surrender');
  const [facts, setFacts] = useState(
    'Sri K. Ramesh, Senior Assistant, has applied for surrender of 15 days EL. Balance at credit is 184 days as per SR.'
  );
  const [copied, setCopied] = useState(false);

  const generatedDraft =
    mode === 'NOTE_FILE'
      ? `NOTE FILE — ${officeName}\nFile No: ${fileNo}\nSubject: ${subject}\n\nSubmitted:\n${facts}\n\nAs per Rule 17 of TG Leave Rules & G.O.Ms.No.153 Finance, the employee is eligible for the requested sanction. Service Register entries have been verified and found correct.\n\nOrders are solicited on whether the above proposal may be approved.\n\n[Senior Assistant] -> [Superintendent] -> [DDO / Head of Office]`
      : `MEMO REPLY — ${officeName}\nRef: ${fileNo}\nSubject: Explanation / Reply — ${subject}\n\nRespected Sir/Madam,\nWith reference to the Memo cited above, I humbly submit the following factual position:\n${facts}\n\nThere was no willful lapse on my part. I kindly request you to consider the above facts sympathetically and drop further action.\n\nYours faithfully,\n[Employee Name & Designation]`;

  const copyDraft = async () => {
    await navigator.clipboard.writeText(generatedDraft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">1-Click DOM Note-File & Memo Studio</h3>
          <p className="text-xs text-slate-600">
            Generate Secretariat / Collectorate District Office Manual (DOM) drafts with voice input.
          </p>
        </div>
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode('NOTE_FILE')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              mode === 'NOTE_FILE' ? 'bg-white shadow text-slate-900' : 'text-slate-600'
            }`}
          >
            DOM Note-File
          </button>
          <button
            type="button"
            onClick={() => setMode('MEMO_REPLY')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              mode === 'MEMO_REPLY' ? 'bg-white shadow text-slate-900' : 'text-slate-600'
            }`}
          >
            Memo Reply
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={officeName}
          onChange={(e) => setOfficeName(e.target.value)}
          placeholder="Office Name"
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <input
          type="text"
          value={fileNo}
          onChange={(e) => setFileNo(e.target.value)}
          placeholder="File / Rc.No."
          className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
      </div>

      <input
        type="text"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Subject"
        className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
      />

      <div className="flex gap-2 items-start">
        <textarea
          rows={3}
          value={facts}
          onChange={(e) => setFacts(e.target.value)}
          placeholder="Enter brief facts or speak..."
          className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
        />
        <VoiceMicButton onTranscript={(spoken) => setFacts((prev) => `${prev} ${spoken}`.trim())} />
      </div>

      <div className="bg-slate-950 text-slate-100 rounded-xl p-4 font-mono text-xs whitespace-pre-wrap">
        {generatedDraft}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={copyDraft}
          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition"
        >
          {copied ? '✓ Copied to Clipboard' : 'Copy Official Draft'}
        </button>
      </div>
    </div>
  );
}

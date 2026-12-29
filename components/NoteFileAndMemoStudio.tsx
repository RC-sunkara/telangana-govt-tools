'use client';

import { useState } from 'react';
import { Copy, Check, FileEdit } from 'lucide-react';
import VoiceMicButton from '@/components/VoiceMicButton';
import { useLanguage } from '@/context/LanguageContext';

type DraftMode = 'NOTE_FILE' | 'MEMO_REPLY';

export default function NoteFileAndMemoStudio() {
  const { lang } = useLanguage();
  const [mode, setMode] = useState<DraftMode>('NOTE_FILE');
  const [officeName, setOfficeName] = useState('');
  const [fileNo, setFileNo] = useState('');
  const [subject, setSubject] = useState('Sanction of 15 days Earned Leave Surrender');
  const [facts, setFacts] = useState(
    'The employee has applied for surrender of 15 days EL. Service Register balance verified.'
  );
  const [copied, setCopied] = useState(false);

  const safeOffice = officeName.trim() || '[Office / Department Name]';
  const safeFile = fileNo.trim() || '[Rc.No. / File No.]';

  const generatedDraft =
    mode === 'NOTE_FILE'
      ? `NOTE FILE — ${safeOffice}\nFile No: ${safeFile}\nSubject: ${subject}\n\nSubmitted:\n${facts}\n\nAs per Rule 17 of TG Leave Rules & G.O.Ms.No.153 Finance, the employee is eligible for the requested sanction. Service Register entries have been verified and found correct.\n\nOrders are solicited on whether the above proposal may be approved.\n\n[Senior Assistant] -> [Superintendent] -> [DDO / Head of Office]`
      : `MEMO REPLY — ${safeOffice}\nRef: ${safeFile}\nSubject: Explanation / Reply — ${subject}\n\nRespected Sir/Madam,\nWith reference to the Memo cited above, I humbly submit the following factual position:\n${facts}\n\nThere was no willful lapse on my part. I kindly request you to consider the above facts sympathetically and drop further action.\n\nYours faithfully,\n[Employee Name & Designation]`;

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(generatedDraft);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <FileEdit className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? '1-క్లిక్ DOM నోట్-ఫైల్ & మెమో స్టూడియో'
                : '1-Click DOM Note-File & Memo Studio'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === 'te'
                ? 'వాయిస్ ఇన్‌పుట్‌తో బ్రౌజర్‌లోనే అనామకంగా అధికారిక డ్రాఫ్ట్‌లను తయారు చేసుకోండి.'
                : 'Draft District Office Manual (DOM) note-files & memo replies locally with optional browser voice input.'}
            </p>
          </div>
        </div>
        <div className="neu-inset-sm flex rounded-xl p-1">
          <button
            type="button"
            onClick={() => setMode('NOTE_FILE')}
            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-bold cursor-pointer transition ${
              mode === 'NOTE_FILE' ? 'neu-btn-slate text-white' : 'neu-chip text-slate-800'
            }`}
          >
            {lang === 'te' ? 'నోట్-ఫైల్' : 'DOM Note-File'}
          </button>
          <button
            type="button"
            onClick={() => setMode('MEMO_REPLY')}
            className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-bold cursor-pointer transition ${
              mode === 'MEMO_REPLY' ? 'neu-btn-slate text-white' : 'neu-chip text-slate-800'
            }`}
          >
            {lang === 'te' ? 'మెమో రిప్లై' : 'Memo Reply'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          value={officeName}
          onChange={(e) => setOfficeName(e.target.value)}
          placeholder={lang === 'te' ? 'కార్యాలయం పేరు (ఐచ్ఛికం)' : 'Office Name (optional, local only)'}
          className="neu-inset rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 min-h-[44px]"
        />
        <input
          type="text"
          value={fileNo}
          onChange={(e) => setFileNo(e.target.value)}
          placeholder={lang === 'te' ? 'ఫైల్ / Rc.No. (ఐచ్ఛికం)' : 'File / Rc.No. (optional)'}
          className="neu-inset rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 min-h-[44px]"
        />
      </div>

      <input
        type="text"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder={lang === 'te' ? 'విషయం' : 'Subject'}
        className="neu-inset w-full rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 min-h-[44px]"
      />

      <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-start">
        <textarea
          rows={3}
          value={facts}
          onChange={(e) => setFacts(e.target.value)}
          placeholder={
            lang === 'te'
              ? 'సంక్షిప్త వివరాలు టైప్ చేయండి లేదా మాట్లాడండి...'
              : 'Enter brief facts or use local voice dictation...'
          }
          className="neu-inset flex-1 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
        />
        <VoiceMicButton
          onTranscript={(spoken) => setFacts((prev) => `${prev} ${spoken}`.trim())}
        />
      </div>

      <div className="neu-inset rounded-xl p-4 font-mono text-xs sm:text-sm text-slate-900 leading-relaxed whitespace-pre-wrap">
        {generatedDraft}
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={copyDraft}
          className="neu-btn-emerald inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'కాపీ చేయబడింది' : 'Copied to Clipboard'}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'డ్రాఫ్ట్ కాపీ చేయండి' : 'Copy Official Draft'}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface MsOfficeMockupProps {
  moduleId: string;
}

/**
 * Authentic interactive Microsoft Office Ribbon & Page UI Mockups
 * built for real hands-on employee self-training (Word, Excel, PowerPoint,
 * Windows Explorer, Access/DBMS, Outlook/Edge Security).
 */
export default function MsOfficeMockup({ moduleId }: MsOfficeMockupProps) {
  const { lang } = useLanguage();
  const [activeRibbon, setActiveRibbon] = useState(0);

  if (moduleId === 'm1-fundamentals') {
    const tabs = ['Home', 'Share', 'View'];
    const tipsEn = [
      'Home → New Folder (Ctrl+Shift+N) to organize files by Year & Section.',
      'Share → Compress to ZIP before emailing large folders to Treasury/HOD.',
      'View → Details shows File Type (DOCX/XLSX/PDF), Size & Modified Date.',
    ];
    const tipsTe = [
      'Home → New Folder (Ctrl+Shift+N): సంవత్సరం & సెక్షన్ వారీగా ఫోల్డర్లు చేయండి.',
      'Share → ZIP చేసి పెద్ద ఫైళ్లను సులువుగా మెయిల్ చేయండి.',
      'View → Details ఆన్ చేస్తే ఫైల్ రకం, సైజ్ & తేదీ స్పష్టంగా కనిపిస్తాయి.',
    ];
    return (
      <div className="rounded-2xl border border-slate-300 bg-white shadow-sm overflow-hidden text-xs">
        <div className="flex items-center justify-between bg-[#1f2937] text-white px-3.5 py-2">
          <span className="font-semibold">File Explorer — TG_Office_2026</span>
          <span className="text-[10px] text-slate-300">Windows Real Menu Demo</span>
        </div>
        <div className="flex gap-1 bg-[#f3f4f6] border-b border-slate-200 px-2 pt-1.5">
          {tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveRibbon(i)}
              className={`px-3 py-1.5 rounded-t-md font-bold cursor-pointer ${
                activeRibbon === i
                  ? 'bg-white text-sky-700 border border-b-0 border-slate-200'
                  : 'text-slate-600 hover:bg-slate-200/60'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="p-3 bg-white border-b border-slate-200 text-slate-700 font-medium">
          {lang === 'te' ? tipsTe[activeRibbon] : tipsEn[activeRibbon]}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 min-h-[160px]">
          <div className="sm:col-span-4 bg-slate-50 border-b sm:border-b-0 sm:border-r border-slate-200 p-3 space-y-1.5 font-medium text-slate-700">
            <div className="rounded-md bg-sky-100 text-sky-900 px-2 py-1 font-bold">📁 TG_Office_2026</div>
            <div className="pl-3">📁 01_Salary_Bills</div>
            <div className="pl-3">📁 02_GOs_2026</div>
            <div className="pl-3">📁 03_Govt_Letters</div>
            <div className="pl-3">📁 04_Tax_Reports</div>
          </div>
          <div className="sm:col-span-8 p-3 overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-1 pr-2">Name</th>
                  <th className="py-1 pr-2">Type</th>
                  <th className="py-1">Size</th>
                </tr>
              </thead>
              <tbody className="text-slate-800">
                <tr className="border-b border-slate-100">
                  <td className="py-1.5 pr-2 font-semibold">2026-12_Form47_Salary.pdf</td>
                  <td className="py-1.5 pr-2">PDF (Locked)</td>
                  <td className="py-1.5">420 KB</td>
                </tr>
                <tr className="border-b border-slate-100">
                  <td className="py-1.5 pr-2 font-semibold">2026_DA_Arrear_Sheet.xlsx</td>
                  <td className="py-1.5 pr-2">Excel</td>
                  <td className="py-1.5">86 KB</td>
                </tr>
                <tr>
                  <td className="py-1.5 pr-2 font-semibold">EL_Sanction_Draft.docx</td>
                  <td className="py-1.5 pr-2">Word Draft</td>
                  <td className="py-1.5">34 KB</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === 'm2-word') {
    const tabs = ['Home', 'Insert', 'Layout', 'Mailings'];
    const tipsEn = [
      'Home: Calibri / Times 12pt, Line Spacing 1.15, Justify (Ctrl+J) for clean paragraphs.',
      'Insert: Table (Repeat Header Row), Page Number → Bottom ("Page X of Y").',
      'Layout: Size → A4 (210×297 mm) • Margins → Normal (1 inch) • Orientation → Portrait.',
      'Mailings: Start Mail Merge → Select Recipients (Use Excel List) → Insert Merge Field → Finish.',
    ];
    const tipsTe = [
      'Home: ఫాంట్ 12pt, లైన్ స్పేసింగ్ 1.15, Justify (Ctrl+J) పెట్టండి.',
      'Insert: Table, పేజీ నంబర్లు (కింద "Page X of Y") జోడించండి.',
      'Layout: Size → A4 • Margins → Normal (1 ఇంచ్) సెట్ చేయండి.',
      'Mailings: Excel లిస్టు కనెక్ట్ చేసి 100 మందికి ఒకేసారి మెమోలు ప్రింట్ చేయండి.',
    ];
    return (
      <div className="rounded-2xl border border-slate-300 bg-white shadow-sm overflow-hidden text-xs">
        <div className="flex items-center justify-between bg-[#185abd] text-white px-3.5 py-2">
          <span className="font-bold">Microsoft Word — Sanction_Proceeding.docx</span>
          <span className="text-[10px] opacity-90">Real Ribbon UI</span>
        </div>
        <div className="flex flex-wrap gap-1 bg-[#f3f2f1] border-b border-slate-200 px-2 pt-1.5">
          {tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveRibbon(i)}
              className={`px-3 py-1.5 rounded-t-md font-bold cursor-pointer ${
                activeRibbon === i
                  ? 'bg-white text-[#185abd] border border-b-0 border-slate-200'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="p-3 bg-white border-b border-slate-200 font-medium text-slate-800">
          {lang === 'te' ? tipsTe[activeRibbon] : tipsEn[activeRibbon]}
        </div>
        <div className="bg-[#e1dfdd] p-4 sm:p-5 flex justify-center">
          <div className="w-full max-w-md bg-white shadow border border-slate-300 p-4 sm:p-5 space-y-2 text-[11px] font-serif text-slate-800">
            <div className="text-center font-bold uppercase tracking-wide border-b border-slate-300 pb-1.5">
              GOVERNMENT OF TELANGANA • A4 (1&quot; Margins)
            </div>
            <div className="text-right text-[10px] text-slate-600">Place: Hyderabad | Date: DD-MM-YYYY</div>
            <p><span className="font-bold">From:</span> [Employee Name], Designation</p>
            <p><span className="font-bold">To:</span> The Head of Office / DDO</p>
            <p className="font-bold">Sub: Sanction of 15 days Earned Leave Surrender — Reg.</p>
            <p className="indent-6 leading-relaxed">
              Sir/Madam, I humbly request permission to surrender 15 days of Earned Leave at my credit…
            </p>
            <div className="pt-2 text-center text-[10px] text-slate-400">Page 1 of 1</div>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === 'm3-excel') {
    const tabs = ['Home', 'Formulas', 'Data', 'Page Layout'];
    const fxList = [
      '=ROUND(A2*(C2-B2)/100,0)*D2',
      '=IF(E2>=286,"Surrender Alert","OK")',
      '=VLOOKUP(A2,Master!A:D,3,FALSE)',
      'Landscape • Fit All Columns on 1 Page',
    ];
    const tipsEn = [
      'Home: Currency ₹ format, Bold headers, Wrap Text & Borders for clean rolls.',
      'Formulas: Use =SUM(), =ROUND(), =IF(), and =VLOOKUP() — never type totals manually!',
      'Data: Toggle Filter (Ctrl+Shift+L) to sort by GPF/CPS or Department instantly.',
      'Page Layout: Set Orientation → Landscape & Scale to Fit → 1 Page Wide.',
    ];
    const tipsTe = [
      'Home: ₹ ఫార్మాట్, బోల్డ్ హెడ్డింగ్, Wrap Text & బోర్డర్లు వేయండి.',
      'Formulas: =SUM(), =ROUND(), =IF(), =VLOOKUP() వాడండి — టోటల్ చేతితో టైప్ చేయకండి!',
      'Data: Filter (Ctrl+Shift+L) తో GPF/CPS లేదా డిపార్ట్‌మెంట్ వారీగా వేరు చేయండి.',
      'Page Layout: Landscape + "Fit 1 Page Wide" పెట్టి నీట్‌గా ప్రింట్ తీయండి.',
    ];
    return (
      <div className="rounded-2xl border border-slate-300 bg-white shadow-sm overflow-hidden text-xs">
        <div className="flex items-center justify-between bg-[#107c41] text-white px-3.5 py-2">
          <span className="font-bold">Microsoft Excel — DA_Arrear_Roll.xlsx</span>
          <span className="text-[10px] opacity-90">Real Formula Bar Demo</span>
        </div>
        <div className="flex flex-wrap gap-1 bg-[#f3f2f1] border-b border-slate-200 px-2 pt-1.5">
          {tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveRibbon(i)}
              className={`px-3 py-1.5 rounded-t-md font-bold cursor-pointer ${
                activeRibbon === i
                  ? 'bg-white text-[#107c41] border border-b-0 border-slate-200'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="p-2.5 bg-white border-b border-slate-200 text-slate-700 font-medium">
          {lang === 'te' ? tipsTe[activeRibbon] : tipsEn[activeRibbon]}
        </div>
        <div className="flex items-center gap-2 bg-slate-50 border-b border-slate-200 px-3 py-1.5 font-mono text-[11px]">
          <span className="rounded bg-white border border-slate-300 px-2 py-0.5 font-bold text-slate-600">fx</span>
          <span className="text-[#107c41] font-bold truncate">{fxList[activeRibbon]}</span>
        </div>
        <div className="overflow-x-auto bg-white">
          <table className="w-full text-left border-collapse text-[11px] font-mono">
            <thead>
              <tr className="bg-slate-100 text-slate-600">
                <th className="border border-slate-200 px-2 py-1 text-center w-8">#</th>
                <th className="border border-slate-200 px-2 py-1">A: Basic</th>
                <th className="border border-slate-200 px-2 py-1">B: Old DA%</th>
                <th className="border border-slate-200 px-2 py-1">C: New DA%</th>
                <th className="border border-slate-200 px-2 py-1">D: Months</th>
                <th className="border border-slate-200 px-2 py-1 bg-emerald-50 text-emerald-800">E: Arrear</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-200 px-2 py-1 text-center bg-slate-50">2</td>
                <td className="border border-slate-200 px-2 py-1">45,960</td>
                <td className="border border-slate-200 px-2 py-1">22.75%</td>
                <td className="border border-slate-200 px-2 py-1">26.39%</td>
                <td className="border border-slate-200 px-2 py-1">6</td>
                <td className="border border-slate-200 px-2 py-1 bg-emerald-50 font-bold text-emerald-900">10,038</td>
              </tr>
              <tr>
                <td className="border border-slate-200 px-2 py-1 text-center bg-slate-50">3</td>
                <td className="border border-slate-200 px-2 py-1">31,040</td>
                <td className="border border-slate-200 px-2 py-1">22.75%</td>
                <td className="border border-slate-200 px-2 py-1">26.39%</td>
                <td className="border border-slate-200 px-2 py-1">6</td>
                <td className="border border-slate-200 px-2 py-1 bg-emerald-50 font-bold text-emerald-900">6,780</td>
              </tr>
              <tr className="bg-amber-50 font-bold">
                <td className="border border-slate-200 px-2 py-1 text-center">4</td>
                <td colSpan={4} className="border border-slate-200 px-2 py-1 text-right">Grand Total =SUM(E2:E3)</td>
                <td className="border border-slate-200 px-2 py-1 text-amber-900">₹16,818</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (moduleId === 'm4-ppt') {
    const tabs = ['Home', 'Insert', 'View (Master)', 'Slide Show'];
    const tipsEn = [
      'Home → New Slide (Ctrl+M) & pick clean layouts (Title + Content / Two Content).',
      'Insert → SmartArt (Process flow) or Chart (Bar/Column) for instant officer clarity.',
      'View → Slide Master: add Dept Logo & footer ONCE to appear on every slide.',
      'Slide Show → Use Presenter View (Alt+F5) to keep speaking notes private on your laptop.',
    ];
    const tipsTe = [
      'Home → New Slide (Ctrl+M) నొక్కి సరైన లేఅవుట్ ఎంచుకోండి.',
      'Insert → SmartArt లేదా చార్ట్ వేస్తే అధికారులు వెంటనే అర్థం చేసుకుంటారు.',
      'View → Slide Master లో ఒక్కసారి లోగో/ఫూటర్ పెడితే అన్ని స్లైడ్లకు వస్తుంది.',
      'Slide Show → Alt+F5 నొక్కితే నోట్స్ మీ ల్యాప్‌టాప్‌లో మాత్రమే కనిపిస్తాయి.',
    ];
    return (
      <div className="rounded-2xl border border-slate-300 bg-white shadow-sm overflow-hidden text-xs">
        <div className="flex items-center justify-between bg-[#c43e1c] text-white px-3.5 py-2">
          <span className="font-bold">Microsoft PowerPoint — Review_Deck.pptx</span>
          <span className="text-[10px] opacity-90">Real Slide Master UI</span>
        </div>
        <div className="flex flex-wrap gap-1 bg-[#f3f2f1] border-b border-slate-200 px-2 pt-1.5">
          {tabs.map((t, i) => (
            <button
              key={t}
              type="button"
              onClick={() => setActiveRibbon(i)}
              className={`px-3 py-1.5 rounded-t-md font-bold cursor-pointer ${
                activeRibbon === i
                  ? 'bg-white text-[#c43e1c] border border-b-0 border-slate-200'
                  : 'text-slate-600 hover:bg-slate-200/70'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="p-3 bg-white border-b border-slate-200 font-medium text-slate-800">
          {lang === 'te' ? tipsTe[activeRibbon] : tipsEn[activeRibbon]}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12 bg-[#f3f2f1] p-3 gap-3">
          <div className="sm:col-span-3 flex sm:flex-col gap-1.5 overflow-x-auto">
            {['1. Title', '2. Progress', '3. Chart', '4. Action Plan'].map((s, idx) => (
              <div
                key={s}
                className={`shrink-0 rounded-md border px-2 py-2 text-[10px] font-bold bg-white ${
                  idx === 1 ? 'border-[#c43e1c] ring-1 ring-[#c43e1c]' : 'border-slate-300 text-slate-500'
                }`}
              >
                {s}
              </div>
            ))}
          </div>
          <div className="sm:col-span-9 rounded-lg bg-white border border-slate-300 shadow p-4 space-y-2">
            <div className="text-sm font-extrabold text-slate-900">District Monthly Review (24pt+)</div>
            <ul className="list-disc pl-5 text-[11px] text-slate-700 space-y-1">
              <li>Keep max 6 crisp points per slide (6×6 rule)</li>
              <li>Use high-contrast bar charts instead of giant raw tables</li>
              <li>End with clear Action Plan + Deadline + Officer Owner</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (moduleId === 'm5-dbms') {
    return (
      <div className="rounded-2xl border border-slate-300 bg-white shadow-sm overflow-hidden text-xs">
        <div className="flex items-center justify-between bg-[#a4373a] text-white px-3.5 py-2">
          <span className="font-bold">Microsoft Access / SQL — Relationships View</span>
          <span className="text-[10px] opacity-90">Real DBMS Table Design</span>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50">
          <div className="rounded-xl border border-slate-300 bg-white overflow-hidden">
            <div className="bg-slate-900 text-white px-3 py-1.5 font-bold">Table: Employees</div>
            <div className="p-2.5 space-y-1 font-mono text-[11px]">
              <div className="font-bold text-amber-700">🔑 EmpCode (Primary Key)</div>
              <div>Name (TEXT)</div>
              <div>Designation (TEXT)</div>
              <div>DeptCode (TEXT)</div>
            </div>
          </div>
          <div className="rounded-xl border border-slate-300 bg-white overflow-hidden">
            <div className="bg-emerald-700 text-white px-3 py-1.5 font-bold">Table: Bills</div>
            <div className="p-2.5 space-y-1 font-mono text-[11px]">
              <div className="font-bold text-amber-700">🔑 BillID (Primary Key)</div>
              <div className="font-bold text-sky-700">🔗 EmpCode (Foreign Key)</div>
              <div>Month (DATE)</div>
              <div>NetAmount (NUMBER)</div>
            </div>
          </div>
        </div>
        <div className="bg-slate-900 text-emerald-300 px-4 py-2.5 font-mono text-[11px]">
          SELECT e.Name, b.Month, b.NetAmount FROM Employees e JOIN Bills b ON e.EmpCode = b.EmpCode WHERE b.NetAmount &gt; 0;
        </div>
      </div>
    );
  }

  // m6-cyber-pc162
  return (
    <div className="rounded-2xl border border-slate-300 bg-white shadow-sm overflow-hidden text-xs">
      <div className="flex items-center justify-between bg-[#0f172a] text-white px-3.5 py-2">
        <span className="font-bold">Microsoft Edge / Outlook — Safety Check</span>
        <span className="text-[10px] text-emerald-300">Official Domain Guide</span>
      </div>
      <div className="p-3 bg-slate-100 border-b border-slate-200 flex items-center gap-2 font-mono text-[11px]">
        <span className="rounded-full bg-emerald-600 text-white px-2 py-0.5 font-bold">🔒 HTTPS</span>
        <span className="flex-1 rounded-lg bg-white border border-emerald-400 px-3 py-1 text-emerald-900 font-bold truncate">
          https://ifmis.telangana.gov.in
        </span>
      </div>
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 space-y-1">
          <div className="font-bold text-emerald-900">✓ Safe Govt Email (BCC)</div>
          <p className="text-emerald-800">TO: Self • BCC: 80 Staff Emails (keeps every address private)</p>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 space-y-1">
          <div className="font-bold text-rose-900">✕ Never Share Over Phone/WhatsApp</div>
          <p className="text-rose-800">IFMIS Password, DSC PIN, Aadhaar e-Sign OTP</p>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useSyncExternalStore } from 'react';
import {
  Calculator,
  FileSpreadsheet,
  ShieldAlert,
  BookMarked,
  Plus,
  Download,
  Calendar,
} from 'lucide-react';
import IncomeTaxMasterCenter from '@/components/IncomeTaxMasterCenter';
import NoteFileAndMemoStudio from '@/components/NoteFileAndMemoStudio';
import { exportBulkOfficeArrearDocx, BulkEmployeeRow } from '@/lib/exportBulkOfficeArrearDocx';
import { exportFamilyVaultDocx } from '@/lib/exportFamilyVaultDocx';
import { generateServiceAlerts } from '@/lib/serviceAlertRadar';
import { computeTelanganaCareerMilestones } from '@/lib/telanganaMilestones';
import { GO_VAULT_LIST, TREASURY_CHECKLISTS } from '@/data/officeUtilitiesData';
import { TG_HOLIDAY_AND_IFMIS_CALENDAR } from '@/data/tgHolidayCalendar';
import { useLanguage } from '@/context/LanguageContext';

const emptySubscribe = () => () => {};
function getCurrentYear() {
  return new Date().getFullYear();
}
function getCurrentMonth() {
  return new Date().getMonth() + 1;
}

type SubTab = 'TAX' | 'DDO_BULK' | 'RADAR_VAULT' | 'CHECKLISTS_GO';

export default function OfficeUtilitiesHub() {
  const { lang } = useLanguage();
  const [subTab, setSubTab] = useState<SubTab>('TAX');

  // Anonymous sample defaults (no real personal IDs stored or required)
  const [officeName, setOfficeName] = useState('');
  const [ddoCode, setDdoCode] = useState('');
  const [bulkRows, setBulkRows] = useState<BulkEmployeeRow[]>([
    {
      empId: 'SAMPLE-01',
      name: 'Staff Member A',
      designation: 'Senior Assistant',
      basicPay: 45960,
      oldDaPct: 22.75,
      newDaPct: 26.39,
      months: 6,
      scheme: 'GPF',
    },
    {
      empId: 'SAMPLE-02',
      name: 'Staff Member B',
      designation: 'Junior Assistant',
      basicPay: 31040,
      oldDaPct: 22.75,
      newDaPct: 26.39,
      months: 6,
      scheme: 'CPS',
    },
  ]);

  // Service Alert Radar & Milestones State (local only)
  const [elBalance, setElBalance] = useState(288);
  const [joiningDate, setJoiningDate] = useState('2015-07-01');
  const [dob, setDob] = useState('1988-05-14');
  const [nomineeName, setNomineeName] = useState('');

  const refYear = useSyncExternalStore(emptySubscribe, getCurrentYear, () => 2026);
  const refMonth = useSyncExternalStore(emptySubscribe, getCurrentMonth, () => 12);

  const nextIncrementYear = refMonth > 7 ? refYear + 1 : refYear;
  const alerts = generateServiceAlerts({
    elBalanceDays: elBalance,
    joiningDateIso: joiningDate,
    dobIso: dob,
    nextIncrementMonth: `July ${nextIncrementYear}`,
    probationDeclared: true,
    referenceYear: refYear,
    referenceMonth: refMonth,
  });
  const milestones = computeTelanganaCareerMilestones(joiningDate, dob, refYear, refMonth);

  const subTabs: { id: SubTab; labelEn: string; labelTe: string; icon: typeof Calculator }[] = [
    { id: 'TAX', labelEn: 'Income Tax & Excel', labelTe: 'ఆదాయపు పన్ను & Excel', icon: Calculator },
    { id: 'DDO_BULK', labelEn: 'DDO Roll & Memo Studio', labelTe: 'DDO రోల్ & మెమో స్టూడియో', icon: FileSpreadsheet },
    { id: 'RADAR_VAULT', labelEn: 'Service Radar & Family Vault', labelTe: 'సర్వీస్ రాడార్ & ఫ్యామిలీ వాల్ట్', icon: ShieldAlert },
    { id: 'CHECKLISTS_GO', labelEn: 'G.O. Vault & Holidays', labelTe: 'G.O.లు, చెక్‌లిస్ట్ & సెలవులు', icon: BookMarked },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-500 hover:text-emerald-800'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? tab.labelTe : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {subTab === 'TAX' && <IncomeTaxMasterCenter />}

      {subTab === 'DDO_BULK' && (
        <div className="space-y-5">
          <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  {lang === 'te'
                    ? 'DDO బల్క్ ఆఫీస్ DA బకాయి రోల్ (.docx)'
                    : 'DDO Bulk Office DA Arrear Roll'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  {lang === 'te'
                    ? 'సిబ్బంది వరుసలను జోడించి, బ్రౌజర్‌లోనే A4 Word (.docx) క్లెయిమ్ రోల్ డౌన్‌లోడ్ చేసుకోండి.'
                    : 'Add sample/local staff rows and export a ready A4 Word (.docx) claim roll directly in your browser.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  exportBulkOfficeArrearDocx(
                    officeName.trim() || 'Office Name',
                    ddoCode.trim() || 'DDO-CODE',
                    bulkRows
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'te' ? '.docx రోల్ డౌన్‌లోడ్' : 'Export Bulk .docx Roll'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <input
                type="text"
                aria-label={lang === 'te' ? 'కార్యాలయం పేరు' : 'Office Name'}
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
                placeholder={lang === 'te' ? 'కార్యాలయం పేరు (ఐచ్ఛికం)' : 'Office Name (optional, local only)'}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 min-h-[44px] text-sm"
              />
              <input
                type="text"
                aria-label={lang === 'te' ? 'DDO కోడ్' : 'DDO Code'}
                value={ddoCode}
                onChange={(e) => setDdoCode(e.target.value)}
                placeholder={lang === 'te' ? 'DDO కోడ్ (ఐచ్ఛికం)' : 'DDO Code (optional, local only)'}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 min-h-[44px] text-sm"
              />
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs sm:text-sm text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-2.5 px-3 font-bold">Ref ID</th>
                    <th className="py-2.5 px-3 font-bold">{lang === 'te' ? 'పేరు' : 'Label'}</th>
                    <th className="py-2.5 px-3 font-bold">{lang === 'te' ? 'బేసిక్ పే' : 'Basic Pay'}</th>
                    <th className="py-2.5 px-3 font-bold">{lang === 'te' ? 'నెలలు' : 'Months'}</th>
                    <th className="py-2.5 px-3 font-bold">{lang === 'te' ? 'స్కీమ్' : 'Scheme'}</th>
                  </tr>
                </thead>
                <tbody>
                  {bulkRows.map((r, i) => (
                    <tr key={`${r.empId}-${i}`} className="border-b border-slate-100 last:border-0">
                      <td className="py-2.5 px-3 font-mono text-slate-700">{r.empId}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">{r.name}</td>
                      <td className="py-2.5 px-3">₹{r.basicPay.toLocaleString('en-IN')}</td>
                      <td className="py-2.5 px-3">{r.months}</td>
                      <td className="py-2.5 px-3">
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-700">
                          {r.scheme}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() =>
                setBulkRows((prev) => [
                  ...prev,
                  {
                    empId: `SAMPLE-0${prev.length + 1}`,
                    name: `Staff Member ${prev.length + 1}`,
                    designation: 'Office Subordinate',
                    basicPay: 24280,
                    oldDaPct: 22.75,
                    newDaPct: 26.39,
                    months: 6,
                    scheme: 'CPS',
                  },
                ])
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[44px] rounded-xl border border-slate-300 bg-slate-50 text-xs sm:text-sm font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'కొత్త వరుస జోడించండి' : 'Add Sample Employee Row'}</span>
            </button>
          </div>

          <NoteFileAndMemoStudio />
        </div>
      )}

      {subTab === 'RADAR_VAULT' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                {lang === 'te'
                  ? 'సర్వీస్ అలర్ట్ రాడార్, AAS మైలురాళ్ళు & ఫ్యామిలీ వాల్ట్'
                  : 'Service Alert Radar, AAS Milestones & Family Vault'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                {lang === 'te'
                  ? '286-రోజుల EL అలర్ట్, 6/12/18/24 ఏళ్ల AAS తేదీలు, 61 ఏళ్ల రిటైర్మెంట్ & ఫ్యామిలీ వాల్ట్ (.docx) — పూర్తిగా అనామకం.'
                  : 'Check 286-day EL lapsing risk, 6/12/18/24-yr AAS dates, Age-61 superannuation & printable Family Vault (.docx) locally.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                exportFamilyVaultDocx({
                  employeeName: '____________________',
                  employeeId: '____________________',
                  department: officeName.trim() || '____________________',
                  gpfOrPranNumber: '____________________',
                  tsgliPolicyNo: '____________________',
                  ehsCardNo: '____________________',
                  nomineeName: nomineeName.trim() || '____________________',
                  nomineeRelation: '____________________',
                  bankAccountInfo: '____________________',
                  emergencyNotes: 'Fill safely offline after printing. Never share online.',
                })
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{lang === 'te' ? 'బ్లాంక్ వాల్ట్ (.docx)' : 'Export Blank Family Vault (.docx)'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <label className="block">
              <span className="font-semibold text-slate-700">
                {lang === 'te' ? 'EL బ్యాలెన్స్ (రోజులు)' : 'EL Balance (Days)'}
              </span>
              <input
                type="number"
                value={elBalance}
                onChange={(e) => setElBalance(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 min-h-[44px] text-sm"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-700">
                {lang === 'te' ? 'చేరిన తేదీ (DOJ)' : 'Date of Joining'}
              </span>
              <input
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 min-h-[44px] text-sm"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-700">
                {lang === 'te' ? 'పుట్టిన తేదీ (Age 61)' : 'Date of Birth (Age 61)'}
              </span>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 min-h-[44px] text-sm"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-700">
                {lang === 'te' ? 'నామినీ (ఐచ్ఛికం)' : 'Nominee Label (optional)'}
              </span>
              <input
                type="text"
                value={nomineeName}
                onChange={(e) => setNomineeName(e.target.value)}
                placeholder="Optional — local only"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 min-h-[44px] text-sm"
              />
            </label>
          </div>

          <div className="space-y-2.5" role="status" aria-live="polite">
            {alerts.map((a) => (
              <div
                key={a.id}
                className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                  a.severity === 'CRITICAL'
                    ? 'bg-rose-50 border-rose-200 text-rose-950'
                    : a.severity === 'WARNING'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-sky-50 border-sky-200 text-sky-950'
                }`}
              >
                <p className="font-bold">{a.title}</p>
                <p className="mt-0.5 opacity-90">{a.detail}</p>
              </div>
            ))}
          </div>

          {milestones && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs sm:text-sm">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <span className="text-slate-500 font-semibold">6-Yr SG</span>
                <p className="mt-1 font-extrabold text-slate-900">{milestones.aas6YearDate}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <span className="text-slate-500 font-semibold">12-Yr SPP-IA</span>
                <p className="mt-1 font-extrabold text-slate-900">{milestones.aas12YearDate}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <span className="text-slate-500 font-semibold">18-Yr SPP-IB</span>
                <p className="mt-1 font-extrabold text-slate-900">{milestones.aas18YearDate}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <span className="text-slate-500 font-semibold">24-Yr SPP-II</span>
                <p className="mt-1 font-extrabold text-slate-900">{milestones.aas24YearDate}</p>
              </div>
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 col-span-2 sm:col-span-1">
                <span className="text-emerald-700 font-semibold">
                  {lang === 'te' ? 'రిటైర్మెంట్ (61)' : 'Retirement (61)'}
                </span>
                <p className="mt-1 font-extrabold text-emerald-950">
                  {milestones.superannuationDate}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'CHECKLISTS_GO' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-3">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te' ? 'ట్రెజరీ & IFMIS బిల్ చెక్‌లిస్ట్‌లు' : 'Treasury & IFMIS Bill Checklists'}
            </h3>
            {TREASURY_CHECKLISTS.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 text-xs sm:text-sm space-y-1.5">
                <div className="flex justify-between gap-2 font-bold text-slate-900">
                  <span>{lang === 'te' ? c.titleTE : c.title}</span>
                  <span className="text-emerald-700 shrink-0">{c.billType}</span>
                </div>
                <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
                  {(lang === 'te' ? c.itemsTE : c.items).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-3">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                {lang === 'te' ? 'TG ముఖ్య G.O. వాల్ట్' : 'TG G.O. Vault'}
              </h3>
              {GO_VAULT_LIST.map((go) => (
                <div key={go.goNumber} className="rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 text-xs sm:text-sm">
                  <div className="flex justify-between gap-2 font-bold text-slate-900">
                    <span>{go.goNumber}</span>
                    <span className="text-emerald-700 shrink-0">{go.date}</span>
                  </div>
                  <p className="font-semibold text-slate-800 mt-0.5">
                    {lang === 'te' ? go.subjectTE : go.subject}
                  </p>
                  <p className="text-slate-600 mt-0.5">
                    {lang === 'te' ? go.summaryTE : go.summary}
                  </p>
                </div>
              ))}
            </div>

            <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-3">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-amber-600" aria-hidden="true" />
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {lang === 'te' ? 'TG సెలవులు & IFMIS కట్-ఆఫ్ తేదీలు' : 'TG Holidays & IFMIS Cut-offs'}
                </h3>
              </div>
              <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                {TG_HOLIDAY_AND_IFMIS_CALENDAR.map((h) => (
                  <div key={`${h.date}-${h.nameEN}`} className="py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span className="font-mono font-bold text-slate-700 w-24 shrink-0">{h.date}</span>
                    <span className="flex-1 min-w-0 break-words text-slate-900">
                      {lang === 'te' ? h.nameTE || h.nameEN : h.nameEN}
                    </span>
                    <span className="text-[11px] font-bold rounded-full bg-slate-100 px-2 py-0.5 text-slate-600 shrink-0">
                      {h.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

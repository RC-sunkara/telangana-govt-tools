'use client';

import { useState } from 'react';
import IncomeTaxMasterCenter from '@/components/IncomeTaxMasterCenter';
import NoteFileAndMemoStudio from '@/components/NoteFileAndMemoStudio';
import { exportBulkOfficeArrearDocx, BulkEmployeeRow } from '@/lib/exportBulkOfficeArrearDocx';
import { exportFamilyVaultDocx } from '@/lib/exportFamilyVaultDocx';
import { generateServiceAlerts } from '@/lib/serviceAlertRadar';
import { computeTelanganaCareerMilestones } from '@/lib/telanganaMilestones';
import { GO_VAULT_LIST, TREASURY_CHECKLISTS } from '@/data/officeUtilitiesData';
import { TG_HOLIDAY_AND_IFMIS_CALENDAR } from '@/data/tgHolidayCalendar';

type SubTab = 'TAX' | 'DDO_BULK' | 'RADAR_VAULT' | 'CHECKLISTS_GO';

export default function OfficeUtilitiesHub() {
  const [subTab, setSubTab] = useState<SubTab>('TAX');

  // DDO Bulk Arrear State
  const [officeName, setOfficeName] = useState('MRO Office, Serilingampally');
  const [ddoCode, setDdoCode] = useState('27010402001');
  const [bulkRows, setBulkRows] = useState<BulkEmployeeRow[]>([
    {
      empId: '1425890',
      name: 'K. Ramesh',
      designation: 'Senior Assistant',
      basicPay: 45960,
      oldDaPct: 22.75,
      newDaPct: 26.39,
      months: 6,
      scheme: 'GPF',
    },
    {
      empId: '1892341',
      name: 'M. Swathi',
      designation: 'Junior Assistant',
      basicPay: 31040,
      oldDaPct: 22.75,
      newDaPct: 26.39,
      months: 6,
      scheme: 'CPS',
    },
  ]);

  // Service Alert Radar & Milestones State
  const [elBalance, setElBalance] = useState(288);
  const [joiningDate, setJoiningDate] = useState('2015-07-01');
  const [dob, setDob] = useState('1988-05-14');
  const [nomineeName, setNomineeName] = useState('Smt. Lakshmi');

  const alerts = generateServiceAlerts({
    elBalanceDays: elBalance,
    joiningDateIso: joiningDate,
    dobIso: dob,
    nextIncrementMonth: 'July 2026',
    probationDeclared: true,
  });
  const milestones = computeTelanganaCareerMilestones(joiningDate, dob);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'TAX', label: '💰 Income Tax & Excel' },
          { id: 'DDO_BULK', label: '🧾 DDO Bulk Arrear Roll' },
          { id: 'RADAR_VAULT', label: '🚨 Service Radar & Family Vault' },
          { id: 'CHECKLISTS_GO', label: '📚 Checklists, G.O.s & Holidays' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id as SubTab)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition ${
              subTab === tab.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subTab === 'TAX' && <IncomeTaxMasterCenter />}

      {subTab === 'DDO_BULK' && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900">DDO Bulk Office DA Arrear Roll</h3>
                <p className="text-xs text-slate-600">
                  Add office staff rows and download an A4 Word (.docx) DDO claim roll.
                </p>
              </div>
              <button
                type="button"
                onClick={() => exportBulkOfficeArrearDocx(officeName, ddoCode, bulkRows)}
                className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold"
              >
                📄 Export Bulk .docx Roll
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <input
                type="text"
                value={officeName}
                onChange={(e) => setOfficeName(e.target.value)}
                placeholder="Office Name"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                value={ddoCode}
                onChange={(e) => setDdoCode(e.target.value)}
                placeholder="DDO Code"
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-2">Emp ID</th>
                    <th className="py-2 pr-2">Name</th>
                    <th className="py-2 pr-2">Basic Pay</th>
                    <th className="py-2 pr-2">Months</th>
                    <th className="py-2 pr-2">Scheme</th>
                  </tr>
                </thead>
                <tbody>
                  {bulkRows.map((r, i) => (
                    <tr key={`${r.empId}-${i}`} className="border-b border-slate-100">
                      <td className="py-2 pr-2 font-mono">{r.empId}</td>
                      <td className="py-2 pr-2 font-semibold">{r.name}</td>
                      <td className="py-2 pr-2">₹{r.basicPay.toLocaleString('en-IN')}</td>
                      <td className="py-2 pr-2">{r.months}</td>
                      <td className="py-2 pr-2">{r.scheme}</td>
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
                    empId: String(1900000 + prev.length + 1),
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
              className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              + Add Sample Employee Row
            </button>
          </div>

          <NoteFileAndMemoStudio />
        </div>
      )}

      {subTab === 'RADAR_VAULT' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">
                Service Alert Radar, AAS Milestones & Family Vault
              </h3>
              <p className="text-xs text-slate-600">
                Track 286-day EL lapsing risk, 6/12/18/24-yr AAS dates, Age-61 superannuation & printable Family Vault.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                exportFamilyVaultDocx({
                  employeeName: 'TG Govt Employee',
                  employeeId: '1425890',
                  department: officeName,
                  gpfOrPranNumber: 'GPF/TG-88241',
                  tsgliPolicyNo: 'TSGLI-451092',
                  ehsCardNo: 'EHS-992014',
                  nomineeName,
                  nomineeRelation: 'Spouse',
                  bankAccountInfo: 'SBI Secretariat Branch',
                  emergencyNotes: 'Service Register & GPF Passbook kept in home safe.',
                })
              }
              className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold"
            >
              🛡️ Export Family Vault (.docx)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <label className="block">
              <span className="font-semibold text-slate-700">EL Balance (Days)</span>
              <input
                type="number"
                value={elBalance}
                onChange={(e) => setElBalance(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-700">Date of Joining</span>
              <input
                type="date"
                value={joiningDate}
                onChange={(e) => setJoiningDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-700">Date of Birth (Age 61)</span>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
            <label className="block">
              <span className="font-semibold text-slate-700">Primary Nominee</span>
              <input
                type="text"
                value={nomineeName}
                onChange={(e) => setNomineeName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </label>
          </div>

          <div className="space-y-2">
            {alerts.map((a) => (
              <div
                key={a.id}
                className={`rounded-xl border p-3 text-xs ${
                  a.severity === 'CRITICAL'
                    ? 'bg-red-50 border-red-200 text-red-900'
                    : a.severity === 'WARNING'
                    ? 'bg-amber-50 border-amber-200 text-amber-900'
                    : 'bg-blue-50 border-blue-200 text-blue-900'
                }`}
              >
                <p className="font-bold">{a.title}</p>
                <p className="mt-0.5">{a.detail}</p>
              </div>
            ))}
          </div>

          {milestones && (
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500">6-Yr SG</span>
                <p className="font-bold text-slate-900">{milestones.aas6YearDate}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500">12-Yr SPP-IA</span>
                <p className="font-bold text-slate-900">{milestones.aas12YearDate}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500">18-Yr SPP-IB</span>
                <p className="font-bold text-slate-900">{milestones.aas18YearDate}</p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <span className="text-slate-500">24-Yr SPP-II</span>
                <p className="font-bold text-slate-900">{milestones.aas24YearDate}</p>
              </div>
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                <span className="text-emerald-700">Retirement (61)</span>
                <p className="font-bold text-emerald-950">{milestones.superannuationDate}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {subTab === 'CHECKLISTS_GO' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
            <h3 className="text-base font-extrabold text-slate-900">Treasury & IFMIS Bill Checklists</h3>
            {TREASURY_CHECKLISTS.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 p-3 text-xs space-y-1.5">
                <div className="flex justify-between font-bold text-slate-900">
                  <span>{c.title}</span>
                  <span className="text-slate-500">{c.billType}</span>
                </div>
                <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
                  {c.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3">
              <h3 className="text-base font-extrabold text-slate-900">TG G.O. Vault</h3>
              {GO_VAULT_LIST.map((go) => (
                <div key={go.goNumber} className="rounded-xl border border-slate-200 p-3 text-xs">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{go.goNumber}</span>
                    <span className="text-emerald-700">{go.date}</span>
                  </div>
                  <p className="font-semibold text-slate-800 mt-0.5">{go.subject}</p>
                  <p className="text-slate-600 mt-0.5">{go.summary}</p>
                </div>
              ))}
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2">
              <h3 className="text-base font-extrabold text-slate-900">TG Holidays & IFMIS Cut-offs</h3>
              <div className="divide-y divide-slate-100 text-xs">
                {TG_HOLIDAY_AND_IFMIS_CALENDAR.map((h) => (
                  <div key={`${h.date}-${h.nameEN}`} className="py-1.5 flex justify-between gap-2">
                    <span className="font-mono font-bold text-slate-700 w-24 shrink-0">{h.date}</span>
                    <span className="flex-1 text-slate-900">{h.nameEN}</span>
                    <span className="text-[11px] font-semibold text-slate-500">{h.type}</span>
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

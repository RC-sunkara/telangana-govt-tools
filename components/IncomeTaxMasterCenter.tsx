'use client';

import { useState } from 'react';
import { exportTaxCalculatorExcel } from '@/lib/exportTaxCalculatorExcel';
import { TAX_AUDIT_PRECAUTIONS, TAX_SAVING_GUIDE } from '@/data/taxGuideData';
import { useLanguage } from '@/context/LanguageContext';

export default function IncomeTaxMasterCenter() {
  const { lang } = useLanguage();
  const [employeeName, setEmployeeName] = useState('TG Govt Employee');
  const [employeeId, setEmployeeId] = useState('1425890');
  const [basicPay, setBasicPay] = useState(54220);
  const [daPercent, setDaPercent] = useState(26.39);
  const [hraMonthly, setHraMonthly] = useState(9217);
  const [otherMonthly, setOtherMonthly] = useState(0);
  const [sec80C, setSec80C] = useState(150000);
  const [sec80D, setSec80D] = useState(25000);
  const [cpsEmpAnnual, setCpsEmpAnnual] = useState(50000);
  const [cpsGovtAnnual, setCpsGovtAnnual] = useState(96000);

  const grossAnnual = Math.round((basicPay + (basicPay * daPercent) / 100 + hraMonthly + otherMonthly) * 12);
  const oldTaxable = Math.max(
    0,
    grossAnnual - 50000 - 2400 - Math.min(sec80C, 150000) - sec80D - Math.min(cpsEmpAnnual, 50000) - cpsGovtAnnual
  );
  const newTaxable = Math.max(0, grossAnnual - 75000 - cpsGovtAnnual);

  const calcOldTax = (inc: number) => {
    if (inc <= 500000) return 0;
    let tax = 0;
    if (inc > 1000000) tax += (inc - 1000000) * 0.3 + 112500;
    else if (inc > 500000) tax += (inc - 500000) * 0.2 + 12500;
    return Math.round(tax * 1.04);
  };

  const calcNewTax = (inc: number) => {
    if (inc <= 700000) return 0;
    let tax = 0;
    if (inc > 300000) tax += Math.min(inc - 300000, 400000) * 0.05;
    if (inc > 700000) tax += Math.min(inc - 700000, 300000) * 0.1;
    if (inc > 1000000) tax += Math.min(inc - 1000000, 200000) * 0.15;
    if (inc > 1200000) tax += Math.min(inc - 1200000, 300000) * 0.2;
    if (inc > 1500000) tax += (inc - 1500000) * 0.3;
    return Math.round(tax * 1.04);
  };

  const oldTax = calcOldTax(oldTaxable);
  const newTax = calcNewTax(newTaxable);
  const recommended = oldTax < newTax ? 'Old Tax Regime' : 'New Tax Regime';

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900">
            Income Tax Optimizer & 3-Sheet Excel (.xlsx)
          </h3>
          <p className="text-xs text-slate-600">
            Compare Old vs New Regime with CPS 14% Sec 80CCD(2) & export formula-linked Excel.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            exportTaxCalculatorExcel({
              employeeName,
              employeeId,
              financialYear: '2025-26',
              basicPayMonthly: basicPay,
              daPercent,
              hraMonthly,
              otherAllowancesMonthly: otherMonthly,
              sec80C,
              sec80D,
              cpsEmployeeAnnual: cpsEmpAnnual,
              cpsGovtAnnual,
              professionTaxAnnual: 2400,
            })
          }
          className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition"
        >
          📥 Download 3-Sheet .xlsx
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <label className="block">
          <span className="font-semibold text-slate-700">Employee Name</span>
          <input
            type="text"
            value={employeeName}
            onChange={(e) => setEmployeeName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">Employee ID</span>
          <input
            type="text"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">Basic Pay (Monthly ₹)</span>
          <input
            type="number"
            value={basicPay}
            onChange={(e) => setBasicPay(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">DA %</span>
          <input
            type="number"
            step="0.01"
            value={daPercent}
            onChange={(e) => setDaPercent(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">HRA (Monthly ₹)</span>
          <input
            type="number"
            value={hraMonthly}
            onChange={(e) => setHraMonthly(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">Other Allowances (₹)</span>
          <input
            type="number"
            value={otherMonthly}
            onChange={(e) => setOtherMonthly(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">Sec 80C (Annual ₹)</span>
          <input
            type="number"
            value={sec80C}
            onChange={(e) => setSec80C(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block">
          <span className="font-semibold text-slate-700">Sec 80D + 80CCD(1B) (₹)</span>
          <input
            type="number"
            value={sec80D + cpsEmpAnnual}
            onChange={(e) => {
              const total = Number(e.target.value) || 0;
              setSec80D(Math.min(25000, total));
              setCpsEmpAnnual(Math.max(0, total - 25000));
            }}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
        <label className="block col-span-2 sm:col-span-4">
          <span className="font-semibold text-slate-700">Employer 14% CPS Share u/s 80CCD(2) (Annual ₹)</span>
          <input
            type="number"
            value={cpsGovtAnnual}
            onChange={(e) => setCpsGovtAnnual(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
          <p className="text-xs text-slate-500 font-semibold">Gross Annual Salary</p>
          <p className="text-xl font-extrabold text-slate-900">₹{grossAnnual.toLocaleString('en-IN')}</p>
        </div>
        <div className="rounded-xl bg-blue-50 border border-blue-200 p-3.5">
          <p className="text-xs text-blue-700 font-semibold">Old Regime Tax (incl. 4% Cess)</p>
          <p className="text-xl font-extrabold text-blue-900">₹{oldTax.toLocaleString('en-IN')}</p>
        </div>
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5">
          <p className="text-xs text-emerald-700 font-semibold">New Regime Tax (incl. 4% Cess)</p>
          <p className="text-xl font-extrabold text-emerald-900">₹{newTax.toLocaleString('en-IN')}</p>
        </div>
      </div>

      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs font-bold text-amber-900">
        💡 Recommended: {recommended} (Saves ₹{Math.abs(oldTax - newTax).toLocaleString('en-IN')})
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
        {TAX_SAVING_GUIDE.map((tip) => (
          <div key={tip.id} className="rounded-xl border border-slate-200 p-3 text-xs">
            <div className="flex justify-between font-bold text-slate-900 mb-1">
              <span>{tip.section}: {lang === 'TE' ? tip.titleTE : tip.titleEN}</span>
              <span className="text-emerald-700">{tip.limitText}</span>
            </div>
            <p className="text-slate-600">{lang === 'TE' ? tip.detailTE : tip.detailEN}</p>
          </div>
        ))}
      </div>

      <ul className="text-xs text-slate-600 list-disc pl-5 space-y-1">
        {TAX_AUDIT_PRECAUTIONS.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

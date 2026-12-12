'use client';

import { useState, useMemo } from 'react';
import tgRules from '@/data/telanganaRules.json';
import { TGToolType } from '@/data/telanganaPages';
import { LetterCategory } from '@/data/serviceLetterTemplates';
import {
  TGAccountType,
  calculateTelanganaDAArrears,
  compareTelanganaPromotionFixation,
} from '@/lib/telanganaPayEngine';
import { generateArrearDocxBlob } from '@/lib/exportArrearDocx';
import DocxExportButton from './DocxExportButton';
import PensionCalculator from './PensionCalculator';
import SurrenderLeaveCalculator from './SurrenderLeaveCalculator';
import ServiceLetterGenerator from './ServiceLetterGenerator';

interface Props {
  toolType: TGToolType;
  defaultLetterCategory?: LetterCategory;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function CalculatorClientShell({ toolType, defaultLetterCategory }: Props) {
  // Route standalone modules cleanly
  if (toolType === 'TG_PENSION') {
    return <PensionCalculator />;
  }
  if (toolType === 'TG_SURRENDER_LEAVE') {
    return <SurrenderLeaveCalculator />;
  }
  if (toolType === 'TG_SERVICE_LETTER') {
    return <ServiceLetterGenerator defaultCategory={defaultLetterCategory} />;
  }

  return <TelanganaPayModules toolType={toolType} />;
}

function TelanganaPayModules({ toolType }: { toolType: 'TG_DA_ARREAR' | 'TG_PROMOTION_AAS' }) {
  const [employeeInfo, setEmployeeInfo] = useState({
    name: '',
    designation: '',
    office: '',
    employeeId: '',
  });

  // --- STATE FOR TG DA ARREAR CALCULATOR ---
  const [initialBasicPay, setInitialBasicPay] = useState<number>(27130);
  const [incrementMonth, setIncrementMonth] = useState<number>(7);
  const [startYear, setStartYear] = useState<number>(2024);
  const [startMonth, setStartMonth] = useState<number>(7);
  const [numberOfMonths, setNumberOfMonths] = useState<number>(12);
  const [drawnDA, setDrawnDA] = useState<number>(37.31);
  const [dueDA, setDueDA] = useState<number>(40.04);
  const [drawnHRA, setDrawnHRA] = useState<number>(17);
  const [dueHRA, setDueHRA] = useState<number>(17);
  const [accountType, setAccountType] = useState<TGAccountType>('GPF');

  // --- STATE FOR TG PROMOTION / AAS FIXATION ---
  const [promotedScaleMin, setPromotedScaleMin] = useState<number>(32810);
  const [promoMonth, setPromoMonth] = useState<number>(3);
  const [promoYear, setPromoYear] = useState<number>(2026);
  const [regularIncrementMonth, setRegularIncrementMonth] = useState<number>(7);

  const arrearResult = useMemo(() => {
    if (toolType !== 'TG_DA_ARREAR') return null;
    return calculateTelanganaDAArrears({
      initialBasicPay,
      incrementMonth,
      startYear,
      startMonth,
      numberOfMonths,
      drawnDAPercent: drawnDA,
      dueDAPercent: dueDA,
      drawnHRAPercent: drawnHRA,
      dueHRAPercent: dueHRA,
      accountType,
    });
  }, [
    toolType,
    initialBasicPay,
    incrementMonth,
    startYear,
    startMonth,
    numberOfMonths,
    drawnDA,
    dueDA,
    drawnHRA,
    dueHRA,
    accountType,
  ]);

  const fixationResult = useMemo(() => {
    if (toolType !== 'TG_PROMOTION_AAS') return null;
    return compareTelanganaPromotionFixation({
      currentBasicPay: initialBasicPay,
      promotedScaleMin,
      promotionMonth: promoMonth,
      promotionYear: promoYear,
      regularIncrementMonth,
    });
  }, [toolType, initialBasicPay, promotedScaleMin, promoMonth, promoYear, regularIncrementMonth]);

  return (
    <div className="space-y-8">
      {/* ========================================================= */}
      {/* VIEW 1: TELANGANA RPS 2020 DA & HRA ARREARS CALCULATOR    */}
      {/* ========================================================= */}
      {toolType === 'TG_DA_ARREAR' && arrearResult && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Basic Pay (80-Stage Master Scale)
              </label>
              <select
                value={initialBasicPay}
                onChange={(e) => setInitialBasicPay(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {tgRules.masterScaleStages.map((stage) => (
                  <option key={stage} value={stage}>
                    ₹{stage.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Disbursement Account Type
              </label>
              <select
                value={accountType}
                onChange={(e) => setAccountType(e.target.value as TGAccountType)}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="GPF">GPF (100% GPF Account Credit)</option>
                <option value="CPS">CPS (10% PRAN + 90% Cash)</option>
                <option value="PENSIONER_DR">Pensioner DR (100% Cash)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Annual Grade Increment Month
              </label>
              <select
                value={incrementMonth}
                onChange={(e) => setIncrementMonth(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>
                    1st {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Arrear Start Month & Year
              </label>
              <div className="flex gap-2 mt-1">
                <select
                  value={startMonth}
                  onChange={(e) => setStartMonth(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm bg-white"
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i + 1}>
                      {m}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={startYear}
                  onChange={(e) => setStartYear(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">Number of Months</label>
              <input
                type="number"
                min={1}
                max={48}
                value={numberOfMonths}
                onChange={(e) => setNumberOfMonths(Math.max(1, Number(e.target.value)))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Drawn DA % → Due DA %
              </label>
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="number"
                  step="0.01"
                  value={drawnDA}
                  onChange={(e) => setDrawnDA(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
                />
                <span className="text-slate-400">→</span>
                <input
                  type="number"
                  step="0.01"
                  value={dueDA}
                  onChange={(e) => setDueDA(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
                />
              </div>
            </div>

            <div className="sm:col-span-2 md:col-span-3">
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                HRA Slab % (Drawn → Due) — Disabled automatically for Pensioners
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-1">
                <select
                  disabled={accountType === 'PENSIONER_DR'}
                  value={drawnHRA}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setDrawnHRA(v);
                    setDueHRA(v);
                  }}
                  className="rounded-lg border border-slate-300 px-2 py-2 text-sm bg-white disabled:bg-slate-100"
                >
                  {tgRules.hraSlabs.map((slab) => (
                    <option key={slab.code} value={slab.ratePercent}>
                      {slab.label}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  step="0.5"
                  disabled={accountType === 'PENSIONER_DR'}
                  value={drawnHRA}
                  onChange={(e) => setDrawnHRA(Number(e.target.value))}
                  placeholder="Drawn HRA %"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                />
                <input
                  type="number"
                  step="0.5"
                  disabled={accountType === 'PENSIONER_DR'}
                  value={dueHRA}
                  onChange={(e) => setDueHRA(Number(e.target.value))}
                  placeholder="Due HRA %"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm disabled:bg-slate-100"
                />
              </div>
            </div>
          </div>

          {/* Summary KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">Total Gross Arrears</p>
              <p className="text-2xl font-bold text-slate-900">
                ₹{arrearResult.totalGrossArrear.toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">
                {accountType === 'GPF'
                  ? 'Credited to GPF Account'
                  : accountType === 'CPS'
                    ? 'CPS PRAN Credit (10% DA)'
                    : 'GPF / PRAN Credit'}
              </p>
              <p className="text-2xl font-bold text-amber-700">
                ₹{arrearResult.totalGPFOrPranCredit.toLocaleString('en-IN')}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase font-medium">Net Cash Payable</p>
              <p className="text-2xl font-bold text-emerald-700">
                ₹{arrearResult.totalCashPayable.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Month-by-Month Breakdown Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="px-3 py-2">Month</th>
                  <th className="px-3 py-2">Basic Pay</th>
                  <th className="px-3 py-2">DA Diff ({(dueDA - drawnDA).toFixed(2)}%)</th>
                  <th className="px-3 py-2">HRA Diff</th>
                  <th className="px-3 py-2">GPF / PRAN</th>
                  <th className="px-3 py-2 text-right">Cash Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {arrearResult.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="px-3 py-2 font-medium text-slate-900">{row.monthLabel}</td>
                    <td className="px-3 py-2">₹{row.basicPay.toLocaleString('en-IN')}</td>
                    <td className="px-3 py-2">₹{row.daDifference.toLocaleString('en-IN')}</td>
                    <td className="px-3 py-2">₹{row.hraDifference.toLocaleString('en-IN')}</td>
                    <td className="px-3 py-2 text-amber-700">₹{row.gpfOrPranCredit.toLocaleString('en-IN')}</td>
                    <td className="px-3 py-2 text-right font-semibold text-slate-900">
                      ₹{row.cashPayable.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Watermarked A4 Preview & Paid Export Gate */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-base font-bold text-slate-900">
              Generate Official A4 Submission Statement (Word / DOCX)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Enter your service details below to populate the print-ready A4 Telangana arrear sheet.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              <input
                type="text"
                placeholder="Employee Full Name"
                value={employeeInfo.name}
                onChange={(e) => setEmployeeInfo({ ...employeeInfo, name: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Designation (e.g., Junior Assistant / SGT)"
                value={employeeInfo.designation}
                onChange={(e) => setEmployeeInfo({ ...employeeInfo, designation: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Office / School / Department"
                value={employeeInfo.office}
                onChange={(e) => setEmployeeInfo({ ...employeeInfo, office: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Employee ID / Treasury ID"
                value={employeeInfo.employeeId}
                onChange={(e) => setEmployeeInfo({ ...employeeInfo, employeeId: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            </div>

            {/* Watermarked Live Preview */}
            <div className="relative mt-5 bg-white border border-slate-300 shadow-inner p-6 rounded-lg overflow-hidden">
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-15">
                <span className="-rotate-12 text-2xl sm:text-3xl font-extrabold tracking-widest text-slate-900 uppercase text-center">
                  PREVIEW — UNLOCK CLEAN A4 DOCX
                </span>
              </div>
              <div className="text-center font-bold text-sm underline text-slate-900">
                TELANGANA RPS 2020 — STATEMENT OF DA / DR ARREARS
              </div>
              <div className="mt-3 text-xs text-slate-700 space-y-1">
                <p>
                  <strong>Name & Designation:</strong> {employeeInfo.name || '[Employee Name]'},{' '}
                  {employeeInfo.designation || '[Designation]'}
                </p>
                <p>
                  <strong>Office / Department:</strong> {employeeInfo.office || '[Department / Institution]'} (ID:{' '}
                  {employeeInfo.employeeId || '[ID No.]'})
                </p>
              </div>
              <div className="mt-3 text-xs border border-slate-300 p-2 bg-slate-50 blur-[1.5px]">
                <div className="flex justify-between font-semibold border-b pb-1">
                  <span>Period ({arrearResult.rows.length} Months)</span>
                  <span>Gross: ₹{arrearResult.totalGrossArrear.toLocaleString('en-IN')}</span>
                  <span>Cash: ₹{arrearResult.totalCashPayable.toLocaleString('en-IN')}</span>
                </div>
                <p className="mt-2 text-slate-500">
                  Certified that the above arrear claim has been verified with Service Register & Treasury Acquittance.
                </p>
              </div>
            </div>

            <DocxExportButton
              buttonLabel="Download Official A4 Word File (₹49)"
              amountInPaise={4900}
              receiptNote="tg_da_arrear_docx"
              description="Telangana RPS 2020 Official A4 DA Arrear Statement (DOCX)"
              fileName={`TG_DA_Arrear_Statement_${employeeInfo.name.replace(/\s+/g, '_') || 'Official'}.docx`}
              prefillName={employeeInfo.name}
              whatsappText={`Telangana RPS 2020 DA Arrear Estimate (${arrearResult.rows.length} Months):\n• Gross Arrears: ₹${arrearResult.totalGrossArrear.toLocaleString('en-IN')}\n• GPF/PRAN Credit: ₹${arrearResult.totalGPFOrPranCredit.toLocaleString('en-IN')}\n• Cash Payable: ₹${arrearResult.totalCashPayable.toLocaleString('en-IN')}`}
              onGenerateDocx={() => generateArrearDocxBlob(employeeInfo, accountType, arrearResult)}
            />
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* VIEW 2: TELANGANA PROMOTION / AAS PAY FIXATION SIMULATOR  */}
      {/* ========================================================= */}
      {toolType === 'TG_PROMOTION_AAS' && fixationResult && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Current Basic Pay (Lower Scale)
              </label>
              <select
                value={initialBasicPay}
                onChange={(e) => setInitialBasicPay(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {tgRules.masterScaleStages.map((stage) => (
                  <option key={stage} value={stage}>
                    ₹{stage.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Promoted / AAS Scale Minimum
              </label>
              <select
                value={promotedScaleMin}
                onChange={(e) => setPromotedScaleMin(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {tgRules.commonCadreScales.map((c) => (
                  <option key={c.cadre} value={c.min}>
                    {c.cadre} (Min ₹{c.min.toLocaleString('en-IN')})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Date of Promotion / AAS Order
              </label>
              <div className="flex gap-2 mt-1">
                <select
                  value={promoMonth}
                  onChange={(e) => setPromoMonth(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm bg-white"
                >
                  {MONTHS.map((m, i) => (
                    <option key={m} value={i + 1}>
                      {m}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  value={promoYear}
                  onChange={(e) => setPromoYear(Number(e.target.value))}
                  className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase">
                Regular Annual Increment Month
              </label>
              <select
                value={regularIncrementMonth}
                onChange={(e) => setRegularIncrementMonth(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>
                    1st {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
            <p className="text-xs font-bold uppercase text-emerald-800">
              Mathematically Optimal Option (24-Month Horizon)
            </p>
            <p className="text-lg font-bold text-emerald-950 mt-1">
              {fixationResult.recommendedOption === 'OPTION_B_DNI'
                ? 'Option B: Fixation on Date of Next Increment (DNI — FR 31(2))'
                : 'Option A: Fixation Directly on Date of Promotion / Order (FR 22(a)(i))'}
            </p>
            <p className="text-sm text-emerald-800 mt-0.5">
              Net Cumulative Basic Pay Advantage over 24 Months:{' '}
              <strong>+₹{fixationResult.netBasicGainOver24Months.toLocaleString('en-IN')}</strong> (excluding additional
              DA & HRA)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-xl p-4">
              <h4 className="font-bold text-slate-900">Option A: Date of Promotion / Order</h4>
              <ul className="mt-2 text-sm text-slate-600 space-y-1">
                <li>
                  Immediate Fixed Basic:{' '}
                  <strong>₹{fixationResult.optionAPromotionDate.immediateBasic.toLocaleString('en-IN')}</strong>
                </li>
                <li>
                  Basic After Next Increment:{' '}
                  <strong>₹{fixationResult.optionAPromotionDate.basicAfterNextIncrement.toLocaleString('en-IN')}</strong>
                </li>
                <li className="pt-2 border-t text-slate-900 font-semibold">
                  24-Month Cumulative Basic: ₹
                  {fixationResult.optionAPromotionDate.cumulative24MonthBasic.toLocaleString('en-IN')}
                </li>
              </ul>
            </div>

            <div className="border border-slate-200 rounded-xl p-4">
              <h4 className="font-bold text-slate-900">Option B: Date of Next Increment (DNI)</h4>
              <ul className="mt-2 text-sm text-slate-600 space-y-1">
                <li>
                  Interim Basic Until DNI:{' '}
                  <strong>₹{fixationResult.optionBDNI.interimBasicUntilDNI.toLocaleString('en-IN')}</strong>
                </li>
                <li>
                  Re-Fixed Basic on DNI:{' '}
                  <strong>₹{fixationResult.optionBDNI.fixedBasicOnDNI.toLocaleString('en-IN')}</strong>
                </li>
                <li className="pt-2 border-t text-slate-900 font-semibold">
                  24-Month Cumulative Basic: ₹{fixationResult.optionBDNI.cumulative24MonthBasic.toLocaleString('en-IN')}
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

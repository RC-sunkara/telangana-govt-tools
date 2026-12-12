'use client';

import { useState, useMemo } from 'react';
import tgRules from '@/data/telanganaRules.json';
import { calculateTelanganaRetirementBenefits } from '@/lib/telanganaPensionEngine';
import { generatePensionDocxBlob } from '@/lib/exportPensionDocx';
import DocxExportButton from './DocxExportButton';

export default function PensionCalculator() {
  const [retireeInfo, setRetireeInfo] = useState({
    name: '',
    designation: '',
    office: '',
    retirementDate: '',
    ppoOrId: '',
  });

  const [lastBasic, setLastBasic] = useState<number>(65570);
  const [drPercent, setDrPercent] = useState<number>(40.04);
  const [serviceYears, setServiceYears] = useState<number>(30);
  const [serviceMonths, setServiceMonths] = useState<number>(4);
  const [ageNextBirthday, setAgeNextBirthday] = useState<number>(62); // Age 61 superannuation -> 62 next birthday
  const [commutePct, setCommutePct] = useState<number>(40);
  const [elDays, setElDays] = useState<number>(285);
  const [hplDays, setHplDays] = useState<number>(40);

  const pensionInput = useMemo(
    () => ({
      lastDrawnBasic: lastBasic,
      drPercentAtRetirement: drPercent,
      qualifyingServiceYears: serviceYears,
      qualifyingServiceMonths: serviceMonths,
      ageNextBirthday,
      commutationPercent: commutePct,
      elBalanceDays: elDays,
      hplBalanceDays: hplDays,
    }),
    [lastBasic, drPercent, serviceYears, serviceMonths, ageNextBirthday, commutePct, elDays, hplDays]
  );

  const result = useMemo(() => calculateTelanganaRetirementBenefits(pensionInput), [pensionInput]);

  const whatsappSummary = `Telangana Retirement Benefits Estimate (RPS 2020):\n• Total Lump Sum (Commutation + ₹16L Gratuity + Leave): ₹${result.totalRetirementCorpus.toLocaleString('en-IN')}\n• Net Monthly Pension In-Hand: ₹${result.netMonthlyPensionInHand.toLocaleString('en-IN')}/mo`;

  return (
    <div className="space-y-6">
      {/* Input Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">
            Last Drawn Basic Pay (RPS 2020 Stage)
          </label>
          <select
            value={lastBasic}
            onChange={(e) => setLastBasic(Number(e.target.value))}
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
          <label className="block text-xs font-semibold uppercase text-slate-700">DR % at Retirement</label>
          <input
            type="number"
            step="0.01"
            value={drPercent}
            onChange={(e) => setDrPercent(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Qualifying Service (Yrs / Mos)</label>
          <div className="flex gap-2 mt-1">
            <input
              type="number"
              min={0}
              max={45}
              value={serviceYears}
              onChange={(e) => setServiceYears(Number(e.target.value))}
              className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
              placeholder="Years"
            />
            <input
              type="number"
              min={0}
              max={11}
              value={serviceMonths}
              onChange={(e) => setServiceMonths(Number(e.target.value))}
              className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
              placeholder="Months"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">
            Age Next Birthday (62 for Age 61)
          </label>
          <input
            type="number"
            min={55}
            max={70}
            value={ageNextBirthday}
            onChange={(e) => setAgeNextBirthday(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Commutation % (Max 40%)</label>
          <input
            type="number"
            min={0}
            max={40}
            value={commutePct}
            onChange={(e) => setCommutePct(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">EL / HPL Balance Days</label>
          <div className="flex gap-2 mt-1">
            <input
              type="number"
              min={0}
              max={300}
              value={elDays}
              onChange={(e) => setElDays(Number(e.target.value))}
              className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
              placeholder="EL Days"
            />
            <input
              type="number"
              min={0}
              max={300}
              value={hplDays}
              onChange={(e) => setHplDays(Number(e.target.value))}
              className="w-1/2 rounded-lg border border-slate-300 px-2 py-2 text-sm"
              placeholder="HPL Days"
            />
          </div>
        </div>
      </div>

      {/* Headline KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900 text-white p-5 rounded-xl">
        <div>
          <p className="text-xs uppercase text-slate-300">Total Retirement Lump-Sum Corpus</p>
          <p className="text-3xl font-bold text-emerald-400 mt-1">
            ₹{result.totalRetirementCorpus.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Commutation + Gratuity (₹16L Cap) + Leave Encashment
          </p>
        </div>

        <div>
          <p className="text-xs uppercase text-slate-300">Net Monthly Pension In-Hand</p>
          <p className="text-3xl font-bold text-white mt-1">
            ₹{result.netMonthlyPensionInHand.toLocaleString('en-IN')} / mo
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Residual Basic (₹{result.residualBasicPension.toLocaleString('en-IN')}) + DR on Full Basic (₹
            {result.dearnessReliefMonthly.toLocaleString('en-IN')})
          </p>
        </div>
      </div>

      {/* Detailed Breakdown Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
        <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
          <p className="text-xs font-semibold text-slate-500 uppercase">Commutation Lump Sum</p>
          <p className="text-lg font-bold text-slate-900 mt-1">
            ₹{result.commutationLumpSum.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            Factor: {result.commutationFactor} (Restores in 15 yrs)
          </p>
        </div>

        <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
          <p className="text-xs font-semibold text-slate-500 uppercase">Retirement Gratuity (DCRG)</p>
          <p className="text-lg font-bold text-slate-900 mt-1">
            ₹{result.payableGratuity.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            {result.qualifyingHalfYears} Six-Monthly Periods (Max ₹16L)
          </p>
        </div>

        <div className="border border-slate-200 rounded-lg p-3.5 bg-slate-50">
          <p className="text-xs font-semibold text-slate-500 uppercase">Leave Encashment</p>
          <p className="text-lg font-bold text-slate-900 mt-1">
            ₹{result.leaveEncashmentAmount.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">
            {result.eligibleEL} EL + {result.eligibleHPL} HPL days
          </p>
        </div>
      </div>

      {/* Telangana Additional Quantum Note */}
      <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900">
        <strong>Telangana Rule Note:</strong> Full Basic Pension is ₹{result.fullBasicPension.toLocaleString('en-IN')} (Min
        ₹9,500). Normal Family Pension: ₹{result.normalFamilyPension.toLocaleString('en-IN')}. Additional Quantum of
        Pension in Telangana starts at <strong>75 years</strong> (+15% at 75–79 yrs, +20% at 80–84 yrs).
      </div>

      {/* Retiree Metadata + Paid Export */}
      <div className="border-t border-slate-200 pt-5 space-y-3">
        <p className="text-xs font-bold uppercase text-slate-700">
          Retiree Details for Official A4 Verification Sheet
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Retiree Full Name"
            value={retireeInfo.name}
            onChange={(e) => setRetireeInfo({ ...retireeInfo, name: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Designation at Retirement"
            value={retireeInfo.designation}
            onChange={(e) => setRetireeInfo({ ...retireeInfo, designation: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Office / Department"
            value={retireeInfo.office}
            onChange={(e) => setRetireeInfo({ ...retireeInfo, office: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Date of Retirement (DD-MM-YYYY)"
            value={retireeInfo.retirementDate}
            onChange={(e) => setRetireeInfo({ ...retireeInfo, retirementDate: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <DocxExportButton
          buttonLabel="Download Official Pension & Gratuity A4 Sheet (₹49)"
          amountInPaise={4900}
          receiptNote="tg_pension_statement_docx"
          description="Telangana Official Pension & Retirement Benefits Sheet (DOCX)"
          fileName={`TG_Pension_Statement_${retireeInfo.name.replace(/\s+/g, '_') || 'Retiree'}.docx`}
          prefillName={retireeInfo.name}
          whatsappText={whatsappSummary}
          whatsappLabel="Share Pension Summary on WhatsApp"
          onGenerateDocx={() => generatePensionDocxBlob(retireeInfo, pensionInput, result)}
        />
      </div>
    </div>
  );
}

'use client';

import { useState, useMemo } from 'react';
import tgRules from '@/data/telanganaRules.json';
import { calculateTelanganaSurrenderLeave } from '@/lib/telanganaPayEngine';
import { generateSurrenderLeaveDocxBlob } from '@/lib/exportSurrenderLeaveDocx';
import DocxExportButton from './DocxExportButton';

export default function SurrenderLeaveCalculator() {
  const [employeeInfo, setEmployeeInfo] = useState({
    name: '',
    designation: '',
    office: '',
    employeeId: '',
    blockYear: '2026-27',
  });

  const [basicPay, setBasicPay] = useState<number>(42300);
  const [daPercent, setDaPercent] = useState<number>(40.04);
  const [hraPercent, setHraPercent] = useState<number>(17);
  const [irPercent, setIrPercent] = useState<number>(0);
  const [daysSurrendered, setDaysSurrendered] = useState<15 | 30>(15);
  const [divisorDays, setDivisorDays] = useState<number>(30);

  const result = useMemo(
    () =>
      calculateTelanganaSurrenderLeave({
        basicPay,
        daPercent,
        hraPercent,
        irPercent,
        daysSurrendered,
        divisorDays,
      }),
    [basicPay, daPercent, hraPercent, irPercent, daysSurrendered, divisorDays]
  );

  const whatsappSummary = `Telangana Surrender Leave Encashment (${daysSurrendered} Days):\n• Basic Pay: ₹${basicPay.toLocaleString('en-IN')}\n• Gross Bill Amount: ₹${result.grossEncashmentAmount.toLocaleString('en-IN')}`;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">
            Basic Pay (RPS 2020 Stage)
          </label>
          <select
            value={basicPay}
            onChange={(e) => setBasicPay(Number(e.target.value))}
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
          <label className="block text-xs font-semibold uppercase text-slate-700">DA % (RPS 2020)</label>
          <input
            type="number"
            step="0.01"
            value={daPercent}
            onChange={(e) => setDaPercent(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">HRA Slab (G.O.Ms.No.53)</label>
          <select
            value={hraPercent}
            onChange={(e) => setHraPercent(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            {tgRules.hraSlabs.map((slab) => (
              <option key={slab.code} value={slab.ratePercent}>
                {slab.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Days to Surrender</label>
          <select
            value={daysSurrendered}
            onChange={(e) => setDaysSurrendered(Number(e.target.value) as 15 | 30)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value={15}>15 Days (Annual)</option>
            <option value={30}>30 Days (Once in 2 Financial Years)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Month Divisor</label>
          <select
            value={divisorDays}
            onChange={(e) => setDivisorDays(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value={30}>30 Days (Standard)</option>
            <option value={31}>31 Days (Calendar Month)</option>
            <option value={28}>28 Days (Feb)</option>
            <option value={29}>29 Days (Leap Feb)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-700">Interim Relief (IR %)</label>
          <input
            type="number"
            step="0.01"
            value={irPercent}
            onChange={(e) => setIrPercent(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* KPI Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-900 text-white p-5 rounded-xl">
        <div>
          <p className="text-xs uppercase text-slate-300">Gross Surrender Leave Bill</p>
          <p className="text-3xl font-bold text-emerald-400 mt-1">
            ₹{result.grossEncashmentAmount.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            {daysSurrendered} Days ÷ {divisorDays} Days
          </p>
        </div>

        <div>
          <p className="text-xs uppercase text-slate-300">Monthly Emoluments</p>
          <p className="text-2xl font-bold text-white mt-1">
            ₹{result.monthlyEmoluments.toLocaleString('en-IN')}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            Basic + DA (₹{result.daAmount.toLocaleString('en-IN')}) + HRA (₹{result.hraAmount.toLocaleString('en-IN')})
          </p>
        </div>

        <div>
          <p className="text-xs uppercase text-slate-300">Treasury Presentation Rule</p>
          <p className="text-lg font-bold text-amber-300 mt-1">90-Day Validity</p>
          <p className="text-xs text-slate-400 mt-1">
            Bill must be preferred within 90 days of sanction order.
          </p>
        </div>
      </div>

      {/* Employee Details + Export Gate */}
      <div className="border-t border-slate-200 pt-5 space-y-3">
        <p className="text-xs font-bold uppercase text-slate-700">
          Employee Details for Official A4 Surrender Leave Sheet
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="Employee Full Name"
            value={employeeInfo.name}
            onChange={(e) => setEmployeeInfo({ ...employeeInfo, name: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Designation"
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
            placeholder="Employee ID"
            value={employeeInfo.employeeId}
            onChange={(e) => setEmployeeInfo({ ...employeeInfo, employeeId: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Financial / Block Year (e.g., 2026-27)"
            value={employeeInfo.blockYear}
            onChange={(e) => setEmployeeInfo({ ...employeeInfo, blockYear: e.target.value })}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <DocxExportButton
          buttonLabel="Download Official Surrender Leave A4 Sheet (₹49)"
          amountInPaise={4900}
          receiptNote="tg_surrender_leave_docx"
          description="Telangana Surrender Leave Encashment Statement (DOCX)"
          fileName={`TG_Surrender_Leave_${employeeInfo.name.replace(/\s+/g, '_') || 'Employee'}.docx`}
          prefillName={employeeInfo.name}
          whatsappText={whatsappSummary}
          onGenerateDocx={() => generateSurrenderLeaveDocxBlob(employeeInfo, result)}
        />
      </div>
    </div>
  );
}

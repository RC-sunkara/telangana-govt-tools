'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Wallet,
  TrendingUp,
  UserCheck,
  Calculator,
  Briefcase,
  Printer,
  Download,
  ArrowRight,
  HeartPulse,
  Copy,
  Check,
  RotateCcw,
  Scale,
} from 'lucide-react';
import {
  TG_MASTER_SCALE_STAGES,
  TG_COMMON_CADRES,
  TG_DA_SLABS,
  TG_HRA_SLABS,
  TG_COMMUTATION_FACTORS,
  TG_REQUIRED_IT_SECTIONS,
  UGC_PAY_LEVELS,
  UGC_DA_SLABS,
  UGC_HRA_SLABS,
  stepMasterScale,
  stepUgcCell,
  getTgAdditionalPensionPct,
  getTgProfessionTaxMonthly,
  calcNehsMonthly,
} from '@/data/tgPayScaleData';
import IncomeTaxMasterCenter from '@/components/IncomeTaxMasterCenter';
import OfficeUtilitiesHub from '@/components/OfficeUtilitiesHub';
import PayFixationAndArrearsStudio from '@/components/PayFixationAndArrearsStudio';
import { useLanguage } from '@/context/LanguageContext';

type CalcTab = 'payslip' | 'changes' | 'fixation' | 'pension' | 'tax' | 'office';

function fmtRs(n: number) {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

export default function SalaryCalculatorSuite({
  initialTab = 'payslip',
  headingOverride,
}: {
  initialTab?: CalcTab;
  headingOverride?: { en: string; te: string };
} = {}) {
  const { lang } = useLanguage();
  const [tab, setTab] = useState<CalcTab>(initialTab);

  // Shared Employee Pay Inputs (100% local & anonymous)
  const [paySystem, setPaySystem] = useState<'state' | 'ugc'>('state');
  const [cadreIdx, setCadreIdx] = useState(4); // Senior Assistant default
  const [ugcLevelIdx, setUgcLevelIdx] = useState(0); // Level 10 Asst. Prof / Lecturer default
  const [basicPay, setBasicPay] = useState(45960);
  const [daPct, setDaPct] = useState(40.04);
  const [hraPct, setHraPct] = useState(17);
  const [cca, setCca] = useState(0);
  const [otherAllow, setOtherAllow] = useState(0);
  const [scheme, setScheme] = useState<'CPS' | 'GPF'>('CPS');

  // Deductions
  const [gpfSub, setGpfSub] = useState(3000);
  const [tsgli, setTsgli] = useState(1000);
  const [gis, setGis] = useState(60);
  const [ehsMode, setEhsMode] = useState<'auto' | 'exempt' | 'manual'>('auto');
  const [manualEhs, setManualEhs] = useState(689);
  const [itTds, setItTds] = useState(0);
  const [otherDed, setOtherDed] = useState(0);

  // Changes Simulator (Increment / DA / HRA / PRC)
  const [newDaPct, setNewDaPct] = useState(40.04);
  const [newHraPct, setNewHraPct] = useState(17);
  const [fitmentPct, setFitmentPct] = useState(0);
  const [applyIncrement, setApplyIncrement] = useState(true);
  const [arrearMonths, setArrearMonths] = useState(6);

  // Pensioner View
  const [lastBasic, setLastBasic] = useState(72850);
  const [drPct, setDrPct] = useState(40.04);
  const [serviceYears, setServiceYears] = useState(33);
  const [retireAge, setRetireAge] = useState(61);
  const [currentAge, setCurrentAge] = useState(61);
  const [commutePct, setCommutePct] = useState(40);
  const [finalElDays, setFinalElDays] = useState(300);
  const [pensionEhsExempt, setPensionEhsExempt] = useState(false);

  // Shared-PC-safe opt-in local persistence (OFF by default)
  const [rememberLocal, setRememberLocal] = useState(false);
  const [copiedSlip, setCopiedSlip] = useState(false);

  const STORAGE_KEY = 'tg_salary_calc_saved_v1';

  useEffect(() => {
    let rafId = 0;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const p = JSON.parse(saved);
      if (p && p.remember === true) {
        rafId = window.requestAnimationFrame(() => {
          setRememberLocal(true);
          if (p.paySystem === 'state' || p.paySystem === 'ugc') setPaySystem(p.paySystem);
          if (Number.isInteger(p.cadreIdx) && p.cadreIdx >= 0 && p.cadreIdx < TG_COMMON_CADRES.length) {
            setCadreIdx(p.cadreIdx);
          }
          if (Number.isInteger(p.ugcLevelIdx) && p.ugcLevelIdx >= 0 && p.ugcLevelIdx < UGC_PAY_LEVELS.length) {
            setUgcLevelIdx(p.ugcLevelIdx);
          }
          if (typeof p.basicPay === 'number' && Number.isFinite(p.basicPay)) setBasicPay(Math.max(0, p.basicPay));
          if (typeof p.daPct === 'number' && Number.isFinite(p.daPct)) setDaPct(Math.max(0, p.daPct));
          if (typeof p.hraPct === 'number' && Number.isFinite(p.hraPct)) setHraPct(Math.max(0, p.hraPct));
          if (typeof p.cca === 'number' && Number.isFinite(p.cca)) setCca(Math.max(0, p.cca));
          if (typeof p.otherAllow === 'number' && Number.isFinite(p.otherAllow)) setOtherAllow(Math.max(0, p.otherAllow));
          if (p.scheme === 'CPS' || p.scheme === 'GPF') setScheme(p.scheme);
          if (typeof p.gpfSub === 'number' && Number.isFinite(p.gpfSub)) setGpfSub(Math.max(0, p.gpfSub));
          if (typeof p.tsgli === 'number' && Number.isFinite(p.tsgli)) setTsgli(Math.max(0, p.tsgli));
          if (typeof p.gis === 'number' && Number.isFinite(p.gis)) setGis(Math.max(0, p.gis));
          if (p.ehsMode === 'auto' || p.ehsMode === 'exempt' || p.ehsMode === 'manual') setEhsMode(p.ehsMode);
          if (typeof p.manualEhs === 'number' && Number.isFinite(p.manualEhs)) setManualEhs(Math.max(0, p.manualEhs));
          if (typeof p.itTds === 'number' && Number.isFinite(p.itTds)) setItTds(Math.max(0, p.itTds));
          if (typeof p.otherDed === 'number' && Number.isFinite(p.otherDed)) setOtherDed(Math.max(0, p.otherDed));
        });
      }
    } catch {
      // Ignore storage errors
    }
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    try {
      if (rememberLocal) {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            remember: true,
            paySystem, cadreIdx, ugcLevelIdx, basicPay, daPct, hraPct, cca, otherAllow,
            scheme, gpfSub, tsgli, gis, ehsMode, manualEhs, itTds, otherDed,
          })
        );
      }
    } catch {
      // Ignore storage errors
    }
  }, [rememberLocal, paySystem, cadreIdx, ugcLevelIdx, basicPay, daPct, hraPct, cca, otherAllow, scheme, gpfSub, tsgli, gis, ehsMode, manualEhs, itTds, otherDed]);

  const switchPaySystem = (next: 'state' | 'ugc') => {
    setPaySystem(next);
    if (next === 'ugc') {
      const lv = UGC_PAY_LEVELS[0];
      setUgcLevelIdx(0);
      setBasicPay(lv.entryPay);
      setDaPct(53);
      setNewDaPct(53);
      setDrPct(53);
      setHraPct(24);
      setNewHraPct(24);
      setLastBasic(144200);
      setManualEhs(calcNehsMonthly(lv.entryPay, false));
    } else {
      setCadreIdx(4);
      setBasicPay(45960);
      setDaPct(40.04);
      setNewDaPct(40.04);
      setDrPct(40.04);
      setHraPct(17);
      setNewHraPct(17);
      setLastBasic(72850);
      setManualEhs(689);
    }
  };

  const resetCalculator = () => {
    setPaySystem('state');
    setCadreIdx(4);
    setUgcLevelIdx(0);
    setBasicPay(45960);
    setDaPct(40.04);
    setNewDaPct(40.04);
    setDrPct(40.04);
    setHraPct(17);
    setNewHraPct(17);
    setLastBasic(72850);
    setCca(0);
    setOtherAllow(0);
    setScheme('CPS');
    setGpfSub(3000);
    setTsgli(1000);
    setGis(60);
    setEhsMode('auto');
    setManualEhs(689);
    setItTds(0);
    setOtherDed(0);
    setRememberLocal(false);
    try { window.localStorage.removeItem(STORAGE_KEY); } catch {}
  };

  const selectedCadre = TG_COMMON_CADRES[cadreIdx] ?? TG_COMMON_CADRES[4];
  const selectedUgcLevel = UGC_PAY_LEVELS[ugcLevelIdx] ?? UGC_PAY_LEVELS[0];
  const activeDaSlabs = paySystem === 'ugc' ? UGC_DA_SLABS : TG_DA_SLABS;
  const activeHraSlabs = paySystem === 'ugc' ? UGC_HRA_SLABS : TG_HRA_SLABS;
  const cadreStages = useMemo(
    () =>
      paySystem === 'ugc'
        ? selectedUgcLevel.cells
        : TG_MASTER_SCALE_STAGES.filter(
            (s) => s >= selectedCadre.min && s <= selectedCadre.max
          ),
    [paySystem, selectedUgcLevel, selectedCadre]
  );

  // --- Monthly Payslip Calculation ---
  const daAmt = Math.round((basicPay * daPct) / 100);
  const hraAmt = Math.round((basicPay * hraPct) / 100);
  const grossMonthly = basicPay + daAmt + hraAmt + cca + otherAllow;
  const ptAmt = getTgProfessionTaxMonthly(grossMonthly);
  const cpsEmpAmt = scheme === 'CPS' ? Math.round((basicPay + daAmt) * 0.1) : 0;
  const cpsGovtMatch = scheme === 'CPS' ? Math.round((basicPay + daAmt) * 0.14) : 0;
  const ehs =
    ehsMode === 'auto'
      ? calcNehsMonthly(basicPay, false)
      : ehsMode === 'exempt'
        ? 0
        : manualEhs;
  const nehsGovtMatch = ehsMode === 'exempt' ? 0 : calcNehsMonthly(basicPay, false);
  const coreRetireDed = scheme === 'CPS' ? cpsEmpAmt : gpfSub;
  const totalDeductions = coreRetireDed + tsgli + gis + ehs + ptAmt + itTds + otherDed;
  const netPay = Math.max(0, grossMonthly - totalDeductions);

  // --- Increment / DA / HRA / PRC Comparison ---
  const afterIncBasic = applyIncrement
    ? paySystem === 'ugc'
      ? stepUgcCell(ugcLevelIdx, basicPay, 1)
      : stepMasterScale(basicPay, 1)
    : basicPay;
  const fitmentBasic =
    fitmentPct > 0
      ? paySystem === 'ugc'
        ? stepUgcCell(ugcLevelIdx, Math.round(afterIncBasic * (1 + fitmentPct / 100)), 0)
        : stepMasterScale(Math.round(afterIncBasic * (1 + fitmentPct / 100)), 0)
      : afterIncBasic;
  const afterDaAmt = Math.round((fitmentBasic * newDaPct) / 100);
  const afterHraAmt = Math.round((fitmentBasic * newHraPct) / 100);
  const afterGross = fitmentBasic + afterDaAmt + afterHraAmt + cca + otherAllow;
  const afterNehs = ehsMode === 'exempt' ? 0 : calcNehsMonthly(fitmentBasic, false);
  const nehsDelta = ehsMode === 'auto' ? afterNehs - ehs : 0;
  const monthlyGain = afterGross - grossMonthly;
  const safeArrearMonths = Math.max(0, arrearMonths);
  const arrearGross = Math.max(0, monthlyGain) * safeArrearMonths;
  const arrearBasicDaGain = Math.max(0, (fitmentBasic - basicPay) + (afterDaAmt - daAmt)) * safeArrearMonths;
  const arrearRetireCredit =
    scheme === 'GPF' ? arrearGross : Math.round(arrearBasicDaGain * 0.1);
  const arrearCash = Math.max(0, arrearGross - arrearRetireCredit);

  // --- Pensioner Calculations (TG Revised Pension Rules 1980 + RPS 2020 + NEHS 1.5%) ---
  const effService = Math.min(33, Math.max(10, serviceYears));
  const rawPension = Math.round((lastBasic * 0.5 * effService) / 33);
  const basicPension = Math.max(9500, rawPension);
  const commutedPart = Math.round((basicPension * Math.min(40, Math.max(0, commutePct))) / 100);
  const factor = TG_COMMUTATION_FACTORS[Math.min(70, Math.max(55, retireAge + 1))] ?? 8.093;
  const commutationLumpSum = Math.round(commutedPart * 12 * factor);
  const drOnPension = Math.round((basicPension * drPct) / 100);
  const addQuantumPct = getTgAdditionalPensionPct(currentAge);
  const addQuantumAmt = Math.round(((basicPension + drOnPension) * addQuantumPct) / 100);
  const pensionNehsDed = calcNehsMonthly(basicPension, pensionEhsExempt);
  const monthlyPensionBeforeNehs = Math.max(0, basicPension - commutedPart + drOnPension + addQuantumAmt);
  const monthlyPensionInHand = Math.max(0, monthlyPensionBeforeNehs - pensionNehsDed);
  const dcrgRaw = Math.round(((lastBasic + Math.round((lastBasic * drPct) / 100)) * Math.max(0, Math.min(33, serviceYears)) * 0.5));
  const dcrgCap = paySystem === 'ugc' ? 2500000 : 1600000;
  const dcrgPayable = Math.min(dcrgCap, dcrgRaw);
  const safeElDays = Math.min(300, Math.max(0, finalElDays));
  const elEncashment = Math.round(((lastBasic + Math.round((lastBasic * drPct) / 100)) * safeElDays) / 30);
  // Family Pension (TG Revised Pension Rules 1980: 30% Ordinary, 50% Enhanced up to 7 yrs)
  const ordFamilyBasic = Math.max(9500, Math.round(lastBasic * 0.3));
  const ordFamilyWithDr = ordFamilyBasic + Math.round((ordFamilyBasic * drPct) / 100);
  const enhFamilyBasic = Math.max(9500, Math.round(lastBasic * 0.5));
  const enhFamilyWithDr = enhFamilyBasic + Math.round((enhFamilyBasic * drPct) / 100);

  const payScaleLabel =
    paySystem === 'ugc'
      ? `UGC 2016 / 7th CPC (Level ${selectedUgcLevel.id} — ${selectedUgcLevel.oldAgp})`
      : `TG State RPS 2020 (${selectedCadre.cadre})`;

  const downloadPayslipCsv = () => {
    const rows = [
      ['TG Employee Services Hub — Monthly Salary Slip (Estimate)', 'Amount (Rs.)'],
      ['Pay System / Cadre', payScaleLabel],
      ['Basic Pay', basicPay],
      [`DA (${daPct}%)`, daAmt],
      [`HRA (${hraPct}%)`, hraAmt],
      ['CCA', cca],
      ['Other Allowances', otherAllow],
      ['Gross Monthly Pay', grossMonthly],
      [scheme === 'CPS' ? 'CPS Employee (10% Basic+DA)' : 'GPF Subscription', coreRetireDed],
      ['TSGLI', tsgli],
      ['GIS', gis],
      [ehsMode === 'auto' ? 'NEHS (1.5% Basic — G.O.Ms.No.79)' : ehsMode === 'exempt' ? 'NEHS (Exempt — Single-Cut Rule)' : 'NEHS / EHS (Manual)', ehs],
      ['Profession Tax (PT)', ptAmt],
      ['Income Tax TDS', itTds],
      ['Loans / Other Recoveries', otherDed],
      ['Total Deductions', totalDeductions],
      ['Net Take-Home Pay', netPay],
      ...(nehsGovtMatch > 0 ? [['Govt 1.5% NEHS Match (Info Only)', nehsGovtMatch]] : []),
      ...(scheme === 'CPS' ? [['Govt 14% CPS Match (Info Only)', cpsGovtMatch]] : []),
      ['Note', 'Estimate only — verify with official IFMIS Form-47 payslip'],
    ];
    const escapeCsv = (val: string | number) => {
      const s = String(val);
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const csv = rows.map((r) => r.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TG_Payslip_${basicPay}.csv`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const copyPayslipSummary = async () => {
    const text = [
      `TG Salary Slip Estimate (tgdesk.in)`,
      `Scale: ${payScaleLabel}`,
      `Basic: ${fmtRs(basicPay)} | DA (${daPct}%): ${fmtRs(daAmt)} | HRA (${hraPct}%): ${fmtRs(hraAmt)}`,
      `Gross Monthly Pay: ${fmtRs(grossMonthly)}`,
      `${scheme === 'CPS' ? 'CPS 10%' : 'GPF'}: -${fmtRs(coreRetireDed)} | TSGLI+GIS: -${fmtRs(tsgli + gis)} | NEHS: -${fmtRs(ehs)} | PT: -${fmtRs(ptAmt)}`,
      ...(itTds + otherDed > 0 ? [`IT TDS + Loans: -${fmtRs(itTds + otherDed)}`] : []),
      `Total Deductions: -${fmtRs(totalDeductions)}`,
      `Estimated Net Pay: ${fmtRs(netPay)}/mo`,
      `Note: Estimate only — verify with IFMIS Form-47.`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSlip(true);
      setTimeout(() => setCopiedSlip(false), 2000);
    } catch {
      // Fallback ignored on restricted clipboards
    }
  };

  const tabs: { id: CalcTab; icon: typeof Wallet; en: string; te: string }[] = [
    { id: 'payslip', icon: Wallet, en: 'Salary & Payslip', te: 'జీతం & పే-స్లిప్' },
    { id: 'changes', icon: TrendingUp, en: 'Increment / DA / PRC', te: 'ఇంక్రిమెంట్ / DA / PRC' },
    { id: 'fixation', icon: Scale, en: 'FR 22-B / DA Ledger / Diff', te: 'FR 22-B / DA లెడ్జర్ / పోలిక' },
    { id: 'pension', icon: UserCheck, en: 'Pensioner View', te: 'పెన్షనర్ లెక్క' },
    { id: 'tax', icon: Calculator, en: 'Income Tax & Sections', te: 'ఆదాయపు పన్ను & సెక్షన్లు' },
    { id: 'office', icon: Briefcase, en: 'Office Utilities', te: 'ఆఫీస్ టూల్స్' },
  ];

  return (
    <div className="space-y-5 tabular-nums">
      {tab === 'payslip' && (
        <div className="lg:hidden sticky top-[62px] z-20 flex items-center justify-between gap-2 rounded-2xl bg-slate-900/95 backdrop-blur px-3.5 py-2.5 text-white shadow-md no-print">
          <div className="min-w-0">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="text-[10px] font-semibold text-slate-300">Net Take-Home</span>
              <span className="text-sm font-extrabold tabular-nums">{fmtRs(netPay)}</span>
            </div>
            <p className="whitespace-nowrap text-[10px] text-slate-300">
              Gross {fmtRs(grossMonthly)} · Ded {fmtRs(totalDeductions)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById('payslip-summary-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="shrink-0 rounded-full bg-emerald-500 px-3 py-1 text-xs font-extrabold text-white min-h-[34px] cursor-pointer"
          >
            View Slip
          </button>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
          {headingOverride
            ? (lang === 'te' ? headingOverride.te : headingOverride.en)
            : (lang === 'te' ? 'సాలరీ క్యాలిక్యులేటర్ & ట్యాక్స్' : 'Salary Calculator')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          {lang === 'te'
            ? 'TG రాష్ట్ర RPS 2020 & UGC 2016 / 7th CPC (లెక్చరర్లు, ప్రొఫెసర్లు) జీతం, పే-స్లిప్ కోతలు, DA/HRA/PRC మార్పులు, పెన్షన్ & ట్యాక్స్.'
            : 'Estimate monthly salary for both TG State RPS 2020 & UGC 2016 / 7th CPC (Lecturers & Professors), deductions, increments, pension & income tax.'}
        </p>
      </div>

      {/* Pay Scale System Switcher: State RPS 2020 vs UGC 2016 (Lecturers & Professors) */}
      <div className="no-print inline-flex flex-wrap gap-1.5 rounded-2xl bg-slate-200/70 p-1 text-xs font-extrabold">
        {([
          {
            id: 'state' as const,
            en: 'TG State RPS 2020 (Employees)',
            te: 'TG రాష్ట్ర RPS 2020 (ఉద్యోగులు)',
          },
          {
            id: 'ugc' as const,
            en: 'UGC 2016 / 7th CPC (Lecturers & Professors)',
            te: 'UGC 2016 / 7th CPC (లెక్చరర్లు & ప్రొఫెసర్లు)',
          },
        ]).map((ps) => (
          <button
            key={ps.id}
            type="button"
            aria-pressed={paySystem === ps.id}
            onClick={() => switchPaySystem(ps.id)}
            className={`rounded-xl px-3.5 py-2 min-h-[40px] cursor-pointer transition ${
              paySystem === ps.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-700 hover:bg-white/60'
            }`}
          >
            {lang === 'te' ? ps.te : ps.en}
          </button>
        ))}
      </div>

      {/* Sub-Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 snap-x scroll-smooth lg:flex-wrap lg:overflow-visible">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex shrink-0 snap-start whitespace-nowrap items-center gap-1.5 rounded-xl px-3.5 py-2.5 min-h-[42px] text-xs font-bold cursor-pointer ${
                active ? 'neu-btn-emerald' : 'neu-btn text-slate-800'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{lang === 'te' ? t.te : t.en}</span>
            </button>
          );
        })}
      </div>

      {/* === 1. MONTHLY SALARY & PAYSLIP === */}
      {tab === 'payslip' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-7 neu-raised rounded-3xl p-5 space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">
              {paySystem === 'ugc'
                ? (lang === 'te' ? '1. UGC 2016 అకడమిక్ పే స్కేల్ & భత్యాలు' : '1. UGC 2016 / 7th CPC Academic Pay & Earnings')
                : (lang === 'te' ? 'మీ పే స్కేల్ & భత్యాలు' : '1. Pay Scale & Earnings (RPS 2020)')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {paySystem === 'ugc' ? (
                <label className="block sm:col-span-2">
                  <span className="font-bold text-slate-700">
                    {lang === 'te' ? 'UGC అకడమిక్ లెవల్ / హోదా' : 'UGC Academic Level / Cadre'}
                  </span>
                  <select
                    value={ugcLevelIdx}
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      setUgcLevelIdx(idx);
                      setBasicPay(UGC_PAY_LEVELS[idx].entryPay);
                    }}
                    className="neu-inset mt-1 min-w-0 w-full rounded-xl px-3 pr-8 py-2.5 min-h-[44px] text-ellipsis text-sm font-semibold tabular-nums"
                  >
                    {UGC_PAY_LEVELS.map((lv, idx) => (
                      <option key={lv.id} value={idx}>
                        {lang === 'te' ? lv.designationTe : lv.designationEn} ({fmtRs(lv.entryPay)}–{fmtRs(lv.maxPay)})
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                <label className="block sm:col-span-2">
                  <span className="font-bold text-slate-700">
                    {lang === 'te' ? 'కేడర్ / పోస్ట్' : 'Cadre / Scale'}
                  </span>
                  <select
                    value={cadreIdx}
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      setCadreIdx(idx);
                      setBasicPay(TG_COMMON_CADRES[idx].defaultBasic);
                    }}
                    className="neu-inset mt-1 min-w-0 w-full rounded-xl px-3 pr-8 py-2.5 min-h-[44px] text-ellipsis text-sm font-semibold tabular-nums"
                  >
                    {TG_COMMON_CADRES.map((c, idx) => (
                      <option key={c.cadre} value={idx}>
                        {lang === 'te' ? c.cadreTe : c.cadre} ({fmtRs(c.min)}–{fmtRs(c.max)})
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className="block">
                <span className="font-bold text-slate-700">
                  {paySystem === 'ugc'
                    ? (lang === 'te' ? `బేసిక్ పే (లెవల్ ${selectedUgcLevel.id} సెల్)` : `Basic Pay Cell (Level ${selectedUgcLevel.id})`)
                    : (lang === 'te' ? 'బేసిక్ పే (RPS 2020 స్టేజ్)' : 'Basic Pay Stage')}
                </span>
                <select
                  value={cadreStages.includes(basicPay) ? basicPay : ''}
                  onChange={(e) => {
                    if (e.target.value) setBasicPay(Number(e.target.value));
                  }}
                  className="neu-inset mt-1 min-w-0 w-full rounded-xl px-3 pr-8 py-2.5 min-h-[44px] text-ellipsis text-sm font-bold tabular-nums"
                >
                  {!cadreStages.includes(basicPay) && (
                    <option value="">Custom: {fmtRs(basicPay)}</option>
                  )}
                  {cadreStages.map((s, idx) => (
                    <option key={s} value={s}>
                      {paySystem === 'ugc' ? `Cell ${idx + 1} — ${fmtRs(s)}` : fmtRs(s)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="font-bold text-slate-700">DA %</span>
                <div className="mt-1 flex gap-1.5">
                  <input
                    type="number"
                    step="0.01"
                    value={daPct}
                    onChange={(e) => setDaPct(Math.max(0, Number(e.target.value) || 0))}
                    className="neu-inset w-full rounded-xl px-3 py-2 min-h-[42px] text-sm font-bold"
                  />
                </div>
              </label>

              <label className="block sm:col-span-2">
                <span className="font-bold text-slate-700">
                  {lang === 'te' ? 'HRA స్లాబ్' : 'HRA Slab'}
                </span>
                <select
                  value={hraPct}
                  onChange={(e) => setHraPct(Number(e.target.value))}
                  className="neu-inset mt-1 min-w-0 w-full rounded-xl px-3 pr-8 py-2.5 min-h-[44px] text-ellipsis text-sm font-semibold tabular-nums"
                >
                  {activeHraSlabs.map((h) => (
                    <option key={h.pct} value={h.pct}>
                      {lang === 'te' ? h.labelTe : h.labelEn}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="font-bold text-slate-700">CCA (₹/mo)</span>
                <input
                  type="number"
                  value={cca}
                  onChange={(e) => setCca(Math.max(0, Number(e.target.value) || 0))}
                  className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[42px] text-sm"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-700">
                  {lang === 'te' ? 'ఇతర భత్యాలు (IR/Spl Pay)' : 'Other (IR / Spl Pay ₹)'}
                </span>
                <input
                  type="number"
                  value={otherAllow}
                  onChange={(e) => setOtherAllow(Math.max(0, Number(e.target.value) || 0))}
                  className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[42px] text-sm"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {activeDaSlabs.map((d) => (
                <button
                  key={d.ratePercent}
                  type="button"
                  onClick={() => setDaPct(d.ratePercent)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    daPct === d.ratePercent ? 'neu-btn-slate text-white' : 'neu-btn text-slate-700'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-300/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900">
                  {lang === 'te' ? '2. పే-స్లిప్ కోతలు (Deductions)' : '2. Payslip Deductions'}
                </h2>
                <div className="flex gap-1.5">
                  {(['CPS', 'GPF'] as const).map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => setScheme(sc)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                        scheme === sc ? 'neu-btn-emerald' : 'neu-btn text-slate-700'
                      }`}
                    >
                      {sc}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {scheme === 'GPF' ? (
                  <label className="block">
                    <span className="font-bold text-slate-700">GPF (₹)</span>
                    <input
                      type="number"
                      value={gpfSub}
                      onChange={(e) => setGpfSub(Math.max(0, Number(e.target.value) || 0))}
                      className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm"
                    />
                  </label>
                ) : (
                  <div className="neu-inset-sm rounded-xl p-2.5">
                    <span className="font-bold text-slate-500">CPS 10% (Auto)</span>
                    <p className="text-sm font-extrabold text-slate-900">{fmtRs(cpsEmpAmt)}</p>
                  </div>
                )}

                <label className="block">
                  <span className="font-bold text-slate-700">TSGLI (₹)</span>
                  <input
                    type="number"
                    value={tsgli}
                    onChange={(e) => setTsgli(Math.max(0, Number(e.target.value) || 0))}
                    className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm"
                  />
                </label>

                <label className="block">
                  <span className="font-bold text-slate-700">GIS (₹)</span>
                  <input
                    type="number"
                    value={gis}
                    onChange={(e) => setGis(Math.max(0, Number(e.target.value) || 0))}
                    className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm"
                  />
                </label>

                <div className="block col-span-2 sm:col-span-3">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-bold text-slate-700">
                      {lang === 'te' ? 'NEHS (బేసిక్‌లో 1.5%)' : 'NEHS (1.5% Basic • G.O.79)'}
                    </span>
                    <div className="inline-flex rounded-lg bg-slate-200/70 p-0.5 text-[10px] font-bold">
                      {([
                        { id: 'auto', en: 'Auto 1.5%', te: 'ఆటో 1.5%' },
                        { id: 'exempt', en: 'Exempt ₹0', te: 'మినహాయింపు' },
                        { id: 'manual', en: 'Manual', te: 'మాన్యువల్' },
                      ] as const).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setEhsMode(m.id)}
                          className={`rounded-md px-1.5 py-0.5 cursor-pointer transition ${
                            ehsMode === m.id ? 'bg-slate-900 text-white' : 'text-slate-600'
                          }`}
                        >
                          {lang === 'te' ? m.te : m.en}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    type="number"
                    disabled={ehsMode !== 'manual'}
                    value={ehs}
                    onChange={(e) => setManualEhs(Math.max(0, Number(e.target.value) || 0))}
                    className={`neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm font-bold ${
                      ehsMode !== 'manual' ? 'opacity-80 text-slate-700' : ''
                    }`}
                  />
                  <p className="mt-1 text-[10px] text-slate-500">
                    {lang === 'te'
                      ? 'దంపతులిద్దరూ ఉద్యోగులు/పెన్షనర్లు అయితే ఒకరికే కట్ అవుతుంది.'
                      : 'Single-cut rule: Exempt if spouse/other pension already pays 1.5%.'}{' '}
                    <Link href="/nehs-guide" className="font-bold text-emerald-700 underline underline-offset-2">
                      {lang === 'te' ? 'NEHS గైడ్' : 'NEHS Guide'}
                    </Link>
                  </p>
                </div>

                <label className="block">
                  <span className="font-bold text-slate-700">IT TDS (₹)</span>
                  <input
                    type="number"
                    value={itTds}
                    onChange={(e) => setItTds(Math.max(0, Number(e.target.value) || 0))}
                    className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm"
                  />
                </label>

                <label className="block col-span-1 sm:col-span-2">
                  <span className="font-bold text-slate-700">
                    {lang === 'te' ? 'లోన్లు / ఇతర (₹)' : 'Loans / Other (₹)'}
                  </span>
                  <input
                    type="number"
                    value={otherDed}
                    onChange={(e) => setOtherDed(Math.max(0, Number(e.target.value) || 0))}
                    className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Official Clean Payslip Summary Card */}
          <div id="payslip-summary-card" className="print-only-area xl:col-span-5 neu-raised rounded-3xl p-5 space-y-4 scroll-mt-32">
            <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                {lang === 'te' ? 'నెలవారీ చేతికి వచ్చే జీతం (Net Pay)' : 'Estimated Net Take-Home Pay'}
              </p>
              <p className="text-3xl font-extrabold">{fmtRs(netPay)}</p>
              <p className="text-xs text-slate-300">
                Gross: {fmtRs(grossMonthly)} • Deductions: {fmtRs(totalDeductions)}
              </p>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm">
              <div className="flex justify-between"><span>Basic Pay</span><span className="font-bold">{fmtRs(basicPay)}</span></div>
              <div className="flex justify-between"><span>DA ({daPct}%)</span><span className="font-bold">{fmtRs(daAmt)}</span></div>
              <div className="flex justify-between"><span>HRA ({hraPct}%)</span><span className="font-bold">{fmtRs(hraAmt)}</span></div>
              {cca > 0 && <div className="flex justify-between"><span>CCA</span><span className="font-bold">{fmtRs(cca)}</span></div>}
              {otherAllow > 0 && <div className="flex justify-between"><span>Other</span><span className="font-bold">{fmtRs(otherAllow)}</span></div>}
              <div className="flex justify-between border-t border-slate-300 pt-1.5 font-extrabold text-emerald-800">
                <span>Gross Pay</span><span>{fmtRs(grossMonthly)}</span>
              </div>
              <div className="flex justify-between text-rose-700 pt-1">
                <span>{scheme === 'CPS' ? 'CPS 10%' : 'GPF'}</span><span>−{fmtRs(coreRetireDed)}</span>
              </div>
              <div className="flex justify-between text-rose-700">
                <span>{`TSGLI + GIS + NEHS${ehsMode === 'auto' ? ' (1.5%)' : ehsMode === 'exempt' ? ' (Exempt)' : ''}`}</span>
                <span>−{fmtRs(tsgli + gis + ehs)}</span>
              </div>
              <div className="flex justify-between text-rose-700"><span>Profession Tax (PT)</span><span>−{fmtRs(ptAmt)}</span></div>
              {(itTds + otherDed) > 0 && (
                <div className="flex justify-between text-rose-700"><span>IT TDS + Loans</span><span>−{fmtRs(itTds + otherDed)}</span></div>
              )}
              <div className="flex justify-between border-t border-slate-300 pt-1.5 font-extrabold text-slate-900">
                <span>Total Deductions</span><span>−{fmtRs(totalDeductions)}</span>
              </div>
              {nehsGovtMatch > 0 && (
                <p className="pt-1 text-[11px] text-sky-800 font-semibold">
                  + Govt 1.5% NEHS Match: {fmtRs(nehsGovtMatch)}/mo ({fmtRs(ehs * 12)}/yr u/s 80D Old)
                </p>
              )}
              {scheme === 'CPS' && (
                <p className="text-[11px] text-emerald-800 font-semibold">
                  + Govt 14% CPS Employer Match: {fmtRs(cpsGovtMatch)}/mo (extra u/s 80CCD(2))
                </p>
              )}
            </div>

            <div className="no-print space-y-2.5 pt-2 border-t border-slate-300/50">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={copyPayslipSummary}
                  className="neu-btn flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 min-h-[42px] text-xs font-bold text-emerald-800 cursor-pointer"
                >
                  {copiedSlip ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                  <span>{copiedSlip ? (lang === 'te' ? 'కాపీ అయింది!' : 'Copied!') : (lang === 'te' ? 'కాపీ సారాంశం' : 'Copy Summary')}</span>
                </button>
                <button
                  type="button"
                  onClick={downloadPayslipCsv}
                  className="neu-btn-emerald flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 min-h-[42px] text-xs font-bold cursor-pointer"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>CSV Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="neu-btn inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 min-h-[42px] text-xs font-bold text-slate-800 cursor-pointer"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Print</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <label className="inline-flex items-center gap-1.5 font-semibold text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberLocal}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setRememberLocal(next);
                      if (!next) {
                        try { window.localStorage.removeItem(STORAGE_KEY); } catch {}
                      }
                    }}
                    className="h-3.5 w-3.5 accent-emerald-600 cursor-pointer"
                  />
                  <span>
                    {lang === 'te'
                      ? 'ఈ డివైస్‌లో గుర్తుంచుకోండి (షేర్డ్ PC లో వద్దు)'
                      : 'Remember on this device (avoid on shared PC)'}
                  </span>
                </label>
                <button
                  type="button"
                  onClick={resetCalculator}
                  className="inline-flex items-center gap-1 font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>{lang === 'te' ? 'రీసెట్' : 'Reset'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* === 2. INCREMENT / DA / HRA / PRC CHANGE SIMULATOR === */}
      {tab === 'changes' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? 'ఇంక్రిమెంట్, DA, HRA & PRC మార్పుల ప్రభావం'
                : 'Understand Increment, DA, HRA & PRC Changes'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {lang === 'te'
                ? `మీ ప్రస్తుత బేసిక్ ${fmtRs(basicPay)} నుండి కొత్త మార్పులతో నెలవారీ & ఏడాది జీతం ఎంత పెరుగుతుందో చూడండి.`
                : `See exact rupee difference from your current Basic ${fmtRs(basicPay)} on the real RPS 2020 Master Scale.`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="neu-inset-sm rounded-xl p-3 flex items-center justify-between">
              <span className="font-bold text-slate-700">
                {lang === 'te' ? '+1 వార్షిక ఇంక్రిమెంట్' : '+1 Annual Increment'}
              </span>
              <input
                type="checkbox"
                checked={applyIncrement}
                onChange={(e) => setApplyIncrement(e.target.checked)}
                className="h-5 w-5 accent-emerald-600 cursor-pointer"
              />
            </div>

            <label className="block">
              <span className="font-bold text-slate-700">New DA % (Now {daPct}%)</span>
              <input
                type="number"
                step="0.01"
                value={newDaPct}
                onChange={(e) => setNewDaPct(Math.max(0, Number(e.target.value) || 0))}
                className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[42px] text-sm font-bold"
              />
            </label>

            <label className="block">
              <span className="font-bold text-slate-700">New HRA Slab</span>
              <select
                value={newHraPct}
                onChange={(e) => setNewHraPct(Number(e.target.value))}
                className="neu-inset mt-1 min-w-0 w-full rounded-xl px-3 pr-8 py-2 min-h-[44px] text-ellipsis text-sm font-semibold tabular-nums"
              >
                {activeHraSlabs.map((h) => (
                  <option key={h.pct} value={h.pct}>
                    {lang === 'te' ? h.labelTe : h.labelEn}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-bold text-slate-700">
                {lang === 'te' ? 'PRC ఫిట్‌మెంట్ % (అంచనా)' : 'PRC Fitment % (What-If)'}
              </span>
              <input
                type="number"
                value={fitmentPct}
                onChange={(e) => setFitmentPct(Math.max(0, Math.min(60, Number(e.target.value) || 0)))}
                className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[42px] text-sm font-bold"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="neu-inset-sm rounded-2xl p-4 space-y-1">
              <p className="text-xs font-bold text-slate-500">Before (Current)</p>
              <p className="text-sm font-semibold">Basic: {fmtRs(basicPay)}</p>
              <p className="text-sm font-semibold">DA ({daPct}%): {fmtRs(daAmt)}</p>
              <p className="text-sm font-semibold">HRA ({hraPct}%): {fmtRs(hraAmt)}</p>
              <p className="pt-1 text-xl font-extrabold text-slate-900">{fmtRs(grossMonthly)}/mo</p>
            </div>

            <div className="flex flex-col items-center justify-center text-center gap-1">
              <ArrowRight className="h-6 w-6 text-emerald-600 hidden md:block" aria-hidden="true" />
              <span className="rounded-full bg-emerald-600 text-white px-4 py-1.5 text-sm font-extrabold">
                {monthlyGain >= 0 ? `+${fmtRs(monthlyGain)}` : fmtRs(monthlyGain)} / mo
              </span>
              <span className="text-xs font-bold text-slate-600">
                {fmtRs(monthlyGain * 12)} / {lang === 'te' ? 'ఏడాదికి' : 'year'}
              </span>
              {ehsMode === 'auto' && nehsDelta !== 0 && (
                <span className="text-[11px] font-semibold text-sky-800">
                  NEHS (1.5%): {nehsDelta > 0 ? `+${fmtRs(nehsDelta)}` : fmtRs(nehsDelta)}/mo
                </span>
              )}
            </div>

            <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-4 space-y-1">
              <p className="text-xs font-bold text-emerald-700">After (Projected)</p>
              <p className="text-sm font-semibold">Basic: {fmtRs(fitmentBasic)}</p>
              <p className="text-sm font-semibold">DA ({newDaPct}%): {fmtRs(afterDaAmt)}</p>
              <p className="text-sm font-semibold">HRA ({newHraPct}%): {fmtRs(afterHraAmt)}</p>
              <p className="pt-1 text-xl font-extrabold text-emerald-950">{fmtRs(afterGross)}/mo</p>
            </div>
          </div>

          <div className="neu-inset-sm rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-sm">
            <label className="flex items-center gap-2 font-bold text-slate-800">
              <span>{lang === 'te' ? 'బకాయి నెలలు:' : 'Arrear Months:'}</span>
              <input
                type="number"
                value={arrearMonths}
                onChange={(e) => setArrearMonths(Math.max(0, Number(e.target.value) || 0))}
                className="neu-raised-sm w-20 rounded-lg px-2 py-1 text-center font-bold"
              />
            </label>
            <div className="font-bold text-slate-800">
              Gross Arrear: <span className="text-emerald-700">{fmtRs(arrearGross)}</span> •{' '}
              {scheme === 'GPF'
                ? `GPF Credit (100%): ${fmtRs(arrearRetireCredit)}`
                : `PRAN (10%): ${fmtRs(arrearRetireCredit)} • Cash (90%): ${fmtRs(arrearCash)}`}
            </div>
          </div>
        </div>
      )}

      {/* === 2B. FR 22-B FIXATION, DA ARREAR LEDGER & CSV DIFF === */}
      {tab === 'fixation' && <PayFixationAndArrearsStudio />}

      {/* === 3. PENSIONER VIEW === */}
      {tab === 'pension' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? 'పెన్షనర్ క్యాలిక్యులేటర్ (61 ఏళ్లు, ₹16L గ్రాట్యుటీ, 75+ అదనపు పెన్షన్)'
                : 'Pensioner Calculator (Age 61 • ₹16L DCRG • 75+ Addl. Quantum)'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Telangana Revised Pension Rules 1980, G.O.Ms.No.45 &amp; G.O.Ms.No.56.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
            <label className="block">
              <span className="font-bold text-slate-700">Last Basic Pay (₹)</span>
              <input type="number" value={lastBasic} onChange={(e) => setLastBasic(Math.max(0, Number(e.target.value) || 0))} className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm font-bold" />
            </label>
            <label className="block">
              <span className="font-bold text-slate-700">DR %</span>
              <input type="number" step="0.01" value={drPct} onChange={(e) => setDrPct(Math.max(0, Number(e.target.value) || 0))} className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm font-bold" />
            </label>
            <label className="block">
              <span className="font-bold text-slate-700">Service Yrs</span>
              <input type="number" min={0} max={45} value={serviceYears} onChange={(e) => setServiceYears(Math.max(0, Math.min(45, Number(e.target.value) || 0)))} className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm font-bold" />
            </label>
            <label className="block">
              <span className="font-bold text-slate-700">Retire Age</span>
              <input type="number" min={0} max={70} value={retireAge} onChange={(e) => setRetireAge(Math.max(0, Math.min(70, Number(e.target.value) || 0)))} className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm font-bold" />
            </label>
            <label className="block">
              <span className="font-bold text-slate-700">Current Age</span>
              <input type="number" min={0} max={110} value={currentAge} onChange={(e) => setCurrentAge(Math.max(0, Math.min(110, Number(e.target.value) || 0)))} className="neu-inset mt-1 w-full rounded-xl px-3 py-2 min-h-[40px] text-sm font-bold" />
            </label>
            <div className="block">
              <span className="font-bold text-slate-700">Commute % / EL</span>
              <div className="mt-1 flex gap-1">
                <input type="number" aria-label="Commutation percentage" min={0} max={40} value={commutePct} onChange={(e) => setCommutePct(Math.max(0, Math.min(40, Number(e.target.value) || 0)))} className="neu-inset w-1/2 rounded-lg px-2 py-2 min-h-[40px] text-xs font-bold" />
                <input type="number" aria-label="Final EL encashment days" min={0} max={300} value={finalElDays} onChange={(e) => setFinalElDays(Math.max(0, Math.min(300, Number(e.target.value) || 0)))} className="neu-inset w-1/2 rounded-lg px-2 py-2 min-h-[40px] text-xs font-bold" />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl neu-inset-sm px-4 py-2.5 text-xs">
            <label className="inline-flex items-center gap-2 font-bold text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={pensionEhsExempt}
                onChange={(e) => setPensionEhsExempt(e.target.checked)}
                className="h-4 w-4 accent-emerald-600 cursor-pointer"
              />
              <span>
                {lang === 'te'
                  ? 'NEHS 1.5% మినహాయింపు (దంపతులు / డ్యూయల్ పెన్షన్ సింగిల్-కట్)'
                  : 'Exempt 1.5% NEHS (Spouse / Dual Pension Single-Cut Rule)'}
              </span>
            </label>
            <Link
              href="/nehs-guide"
              className="inline-flex items-center gap-1 font-extrabold text-emerald-700 hover:text-emerald-900"
            >
              <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'te' ? 'NEHS గైడ్ & రూమ్ అర్హత' : 'NEHS Guide & Room Eligibility'}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="bg-slate-900 text-white rounded-2xl p-4">
              <p className="text-[11px] font-bold text-emerald-300">Monthly Pension In-Hand</p>
              <p className="text-2xl font-extrabold mt-1">{fmtRs(monthlyPensionInHand)}</p>
              <p className="text-[11px] text-slate-300">
                Basic {fmtRs(basicPension)} − Comm {fmtRs(commutedPart)} + DR {fmtRs(drOnPension)}
                {addQuantumPct > 0 ? ` + ${addQuantumPct}% Age` : ''}
                {pensionNehsDed > 0 ? ` − NEHS ${fmtRs(pensionNehsDed)}` : ' (NEHS Exempt)'}
              </p>
            </div>
            <div className="neu-inset-sm rounded-2xl p-4">
              <p className="text-xs font-bold text-slate-500">Commutation (Factor {factor})</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-1">{fmtRs(commutationLumpSum)}</p>
              <p className="text-[11px] text-slate-500">Restored after 15 years</p>
            </div>
            <div className="neu-inset-sm rounded-2xl p-4">
              <p className="text-xs font-bold text-emerald-700">
                {`Gratuity / DCRG (Cap ${paySystem === 'ugc' ? '₹25L' : '₹16L'})`}
              </p>
              <p className="text-2xl font-extrabold text-emerald-950 mt-1">{fmtRs(dcrgPayable)}</p>
              <p className="text-[11px] text-slate-500">Raw: {fmtRs(dcrgRaw)}</p>
            </div>
            <div className="neu-inset-sm rounded-2xl p-4">
              <p className="text-xs font-bold text-amber-700">Final EL Encashment ({safeElDays}d)</p>
              <p className="text-2xl font-extrabold text-amber-950 mt-1">{fmtRs(elEncashment)}</p>
              <p className="text-[11px] text-slate-500">Max 300 days (EL + HPL)</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-300/60">
            <div className="neu-inset-sm rounded-2xl p-4 space-y-1">
              <p className="text-xs font-bold text-emerald-700">
                {lang === 'te' ? 'సాధారణ కుటుంబ పెన్షన్ (30% + DR)' : 'Ordinary Family Pension (30% + DR)'}
              </p>
              <p className="text-xl font-extrabold text-slate-900">{fmtRs(ordFamilyWithDr)}/mo</p>
              <p className="text-[11px] text-slate-500">
                Basic: {fmtRs(ordFamilyBasic)} + DR ({drPct}%): {fmtRs(ordFamilyWithDr - ordFamilyBasic)}
              </p>
            </div>
            <div className="neu-inset-sm rounded-2xl p-4 space-y-1">
              <p className="text-xs font-bold text-sky-700">
                {lang === 'te' ? 'మెరుగైన కుటుంబ పెన్షన్ (50% + DR • 7 ఏళ్లు)' : 'Enhanced Family Pension (50% + DR • 7 Yrs)'}
              </p>
              <p className="text-xl font-extrabold text-slate-900">{fmtRs(enhFamilyWithDr)}/mo</p>
              <p className="text-[11px] text-slate-500">
                Basic: {fmtRs(enhFamilyBasic)} + DR ({drPct}%): {fmtRs(enhFamilyWithDr - enhFamilyBasic)} (min ₹9,500 basic)
              </p>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            {lang === 'te'
              ? 'గమనిక: NEHS కింద ఆసుపత్రి గది అర్హత (Semi-Private / Private) బేసిక్ పెన్షన్ మీద కాకుండా రిటైర్ అయిన పోస్టు పే గ్రేడ్ ఆధారంగా నిర్ధారిస్తారు.'
              : 'NEHS Hospital Room Note: Ward eligibility (Semi-Private vs Private) is based on the Pay Grade of the post retired from, not basic pension drawn. Single-cut exemption applies if drawing both service & family pension or if spouse already contributes.'}
          </p>
        </div>
      )}

      {/* === 4. INCOME TAX & ALL REQUIRED SECTIONS === */}
      {tab === 'tax' && (
        <div className="space-y-5">
          <IncomeTaxMasterCenter />

          <section className="neu-raised rounded-3xl p-5 sm:p-6 space-y-3">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {lang === 'te'
                ? 'ప్రభుత్వ ఉద్యోగులకు అవసరమైన అన్ని ఆదాయపు పన్ను సెక్షన్లు'
                : 'Required Income Tax Sections for TG Govt Employees'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {TG_REQUIRED_IT_SECTIONS.map((s) => (
                <div key={s.sec} className="neu-inset-sm rounded-2xl p-3.5 text-xs sm:text-sm space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                    <span className="text-slate-900">
                      {s.sec} — {lang === 'te' ? s.titleTe : s.titleEn}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        s.regime === 'Both'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {s.regime}
                    </span>
                  </div>
                  <p className="text-[11px] font-extrabold text-emerald-700">{s.limitEn}</p>
                  <p className="text-xs text-slate-600">{lang === 'te' ? s.noteTe : s.noteEn}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* === 5. OTHER OFFICE TOOLS === */}
      {tab === 'office' && <OfficeUtilitiesHub />}
    </div>
  );
}

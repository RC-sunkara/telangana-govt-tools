'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownUp,
  Calculator,
  Download,
  FileText,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import {
  calcNehsMonthly,
  getTgProfessionTaxMonthly,
  stepMasterScale,
  TG_DA_SLABS,
  TG_HRA_SLABS,
  TG_MASTER_SCALE_STAGES,
} from '@/data/tgPayScaleData';
import { useLanguage } from '@/context/LanguageContext';

type Scheme = 'CPS' | 'GPF';
type Tab = 'fixation' | 'arrears' | 'diagnose';
type Slip = { label: string; items: Array<{ name: string; amount: number }> };
type Symptom = 'net' | 'da' | 'nehs' | 'arrears' | 'pt';

const symptomCopy: Record<
  Symptom,
  { title: string; causeEn: string; causeTe: string; ownerEn: string; ownerTe: string }
> = {
  net: {
    title: 'Net pay dropped',
    causeEn: 'A new recovery, TDS, CPS/GPF contribution, NEHS deduction, or a change in allowances can reduce take-home pay. Compare the deduction lines first.',
    causeTe: 'కొత్త రికవరీ, TDS, CPS/GPF వాటా, NEHS కట్ లేదా అలవెన్సుల మార్పు చేతికి వచ్చే జీతాన్ని తగ్గించవచ్చు. ముందుగా కట్‌ల వివరాలు పోల్చండి.',
    ownerEn: 'DDO / STO',
    ownerTe: 'DDO / STO',
  },
  da: {
    title: 'DA / Hike missing',
    causeEn: 'The DA effective date may not yet be applied in the pay bill, or the revised basic/DA order may be pending in the service record.',
    causeTe: 'DA అమలు తేదీ పే బిల్లులో వర్తించకపోవచ్చు లేదా సర్వీస్ రికార్డులో సవరించిన బేసిక్/DA నమోదు పెండింగ్‌లో ఉండవచ్చు.',
    ownerEn: 'DDO',
    ownerTe: 'DDO',
  },
  nehs: {
    title: 'Double NEHS cut',
    causeEn: 'Check whether both an automatic 1.5% deduction and a manual recovery were entered. The stated NEHS rule is a single monthly cut; verify the Form-47.',
    causeTe: 'ఆటోమేటిక్ 1.5% కట్‌తో పాటు మాన్యువల్ రికవరీ కూడా నమోదైందో చూడండి. NEHS నిబంధన ప్రకారం నెలకు ఒక్క కట్ మాత్రమే; Form-47 తనిఖీ చేయండి.',
    ownerEn: 'DDO / STO',
    ownerTe: 'DDO / STO',
  },
  arrears: {
    title: 'Arrears lower than expected',
    causeEn: 'Check eligible months, effective date, rounded DA for each month, CPS recovery, and any tax/recovery adjustment included in the bill.',
    causeTe: 'అర్హమైన నెలలు, అమలు తేదీ, ప్రతి నెల DA రౌండింగ్, CPS రికవరీ మరియు బిల్లులోని పన్ను/రికవరీ సర్దుబాట్లు పరిశీలించండి.',
    ownerEn: 'DDO',
    ownerTe: 'DDO',
  },
  pt: {
    title: 'PT jumped',
    causeEn: 'Profession Tax follows monthly gross-pay bands. A crossing above ₹15,000 or ₹20,000 can move the deduction to the next band.',
    causeTe: 'ప్రొఫెషన్ టాక్స్ నెలవారీ స్థూల జీతం స్లాబ్‌లపై ఆధారపడి ఉంటుంది. ₹15,000 లేదా ₹20,000 దాటితే తదుపరి స్లాబ్ వర్తించవచ్చు.',
    ownerEn: 'STO / DDO',
    ownerTe: 'STO / DDO',
  },
};

const money = (value: number) =>
  `₹${Math.round(value).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;

function parseCsv(text: string): Array<[string, string]> {
  const rows: Array<[string, string]> = [];
  let fields: string[] = [];
  let field = '';
  let quoted = false;
  const source = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field.length === 0) {
      quoted = true;
    } else if (char === ',') {
      fields.push(field);
      field = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && source[i + 1] === '\n') i += 1;
      fields.push(field);
      if (fields.some((value) => value.trim() !== '')) {
        if (fields.length !== 2) throw new Error('Each non-empty CSV row must have exactly two columns.');
        rows.push([fields[0].trim(), fields[1].trim()]);
      }
      fields = [];
      field = '';
    } else {
      field += char;
    }
  }

  if (quoted) throw new Error('CSV contains an unclosed quoted field.');
  fields.push(field);
  if (fields.some((value) => value.trim() !== '')) {
    if (fields.length !== 2) throw new Error('Each non-empty CSV row must have exactly two columns.');
    rows.push([fields[0].trim(), fields[1].trim()]);
  }
  return rows;
}

function parseSalarySlip(text: string, label: string): Slip {
  const rows = parseCsv(text);
  const items = rows.flatMap(([name, raw]) => {
    const amountText = raw.replace(/[₹,\s]/g, '');
    if (!name || !/^-?\d+(?:\.\d+)?$/.test(amountText)) return [];
    return [{ name, amount: Number(amountText) }];
  });
  const hasBasic = items.some((item) => item.name.toLowerCase() === 'basic pay');
  const hasNet = items.some((item) => item.name.toLowerCase() === 'net take-home pay');
  if (!hasBasic || !hasNet) {
    throw new Error('This does not look like a Salary Calculator CSV (Basic Pay and Net Take-Home Pay are required).');
  }
  return { label, items };
}

function csvEscape(value: string | number) {
  const text = String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export default function PayFixationAndArrearsStudio() {
  const { lang } = useLanguage();
  const te = lang === 'te';
  const [tab, setTab] = useState<Tab>('fixation');
  const [basic, setBasic] = useState(45960);
  const [promotedMin, setPromotedMin] = useState(54220);
  const [monthsToDni, setMonthsToDni] = useState(4);
  const [scheme, setScheme] = useState<Scheme>('CPS');
  const [oldDa, setOldDa] = useState(33.67);
  const [newDa, setNewDa] = useState(40.04);
  const [months, setMonths] = useState(6);
  const [hraPct, setHraPct] = useState(17);
  const [installmentCount, setInstallmentCount] = useState(2);
  const [customSplit, setCustomSplit] = useState([25, 25, 25, 25]);
  const [splitMode, setSplitMode] = useState<'equal' | 'custom'>('equal');
  const [selectedSymptom, setSelectedSymptom] = useState<Symptom>('net');
  const [beforeSlip, setBeforeSlip] = useState<Slip | null>(null);
  const [afterSlip, setAfterSlip] = useState<Slip | null>(null);
  const [csvError, setCsvError] = useState('');

  const optionA = Math.max(promotedMin, stepMasterScale(stepMasterScale(basic, 1), 0));
  const nextStage = TG_MASTER_SCALE_STAGES.find((stage) => stage > basic) ?? basic;
  const provisionalB = Math.max(promotedMin, nextStage);
  const lowerPlusTwo = stepMasterScale(basic, 2);
  const fixedPayB = Math.max(promotedMin, stepMasterScale(lowerPlusTwo, 0));
  const optionATotal = optionA * 12;
  const optionBTotal = provisionalB * monthsToDni + fixedPayB * (12 - monthsToDni);
  const optionADelta = optionATotal - optionBTotal;

  const oldDaAmount = Math.round((basic * oldDa) / 100);
  const newDaAmount = Math.round((basic * newDa) / 100);
  const daDiff = newDaAmount - oldDaAmount;
  const cpsDelta = scheme === 'CPS' ? Math.round((daDiff * 10) / 100) : 0;
  const netPerMonth = daDiff - cpsDelta;
  const arrearGross = daDiff * months;
  const arrearCps = cpsDelta * months;
  const arrearNet = netPerMonth * months;
  const customTotal = customSplit.slice(0, installmentCount).reduce((sum, value) => sum + value, 0);
  const validCustomSplit =
    splitMode === 'equal' || customTotal === 100;
  const installmentPercents = useMemo(() => {
    if (splitMode === 'equal') return Array.from({ length: installmentCount }, () => 100 / installmentCount);
    return customSplit.slice(0, installmentCount);
  }, [customSplit, installmentCount, splitMode]);
  const installmentAmounts = useMemo(() => {
    const roundedPriorTotal = installmentPercents
      .slice(0, -1)
      .reduce((sum, percent) => sum + Math.round((arrearNet * percent) / 100), 0);
    return installmentPercents.map((percent, index) =>
      index === installmentPercents.length - 1
        ? arrearNet - roundedPriorTotal
        : Math.round((arrearNet * percent) / 100)
    );
  }, [arrearNet, installmentPercents]);

  const monthRows = useMemo(
    () =>
      Array.from({ length: months }, (_, index) => ({
        month: index + 1,
        old: oldDaAmount,
        next: newDaAmount,
        diff: daDiff,
        cps: cpsDelta,
        net: netPerMonth,
      })),
    [cpsDelta, daDiff, months, netPerMonth, newDaAmount, oldDaAmount]
  );
  const symptom = symptomCopy[selectedSymptom];
  const expectedNehs = calcNehsMonthly(basic);
  const illustrativePt = getTgProfessionTaxMonthly(basic + newDaAmount);

  const chooseCsv = async (side: 'before' | 'after', file?: File) => {
    setCsvError('');
    if (!file) return;
    if (file.size > 100 * 1024) {
      setCsvError(te ? 'CSV ఫైల్ 100 KB కంటే చిన్నదిగా ఉండాలి.' : 'CSV file must be 100 KB or smaller.');
      return;
    }
    try {
      const parsed = parseSalarySlip(await file.text(), side === 'before' ? 'Before' : 'After');
      if (side === 'before') setBeforeSlip(parsed);
      else setAfterSlip(parsed);
    } catch (error) {
      setCsvError(error instanceof Error ? error.message : 'Invalid CSV file.');
      if (side === 'before') setBeforeSlip(null);
      else setAfterSlip(null);
    }
  };

  const downloadArrearCsv = () => {
    const rows: Array<Array<string | number>> = [
      ['Name', '________'],
      ['ID', '________'],
      ['Month', 'Old DA (₹)', 'New DA (₹)', 'Monthly DA Diff (₹)', scheme === 'CPS' ? 'CPS 10% Delta (₹)' : 'GPF Credit Note', 'Cash / Net (₹)'],
      ...monthRows.map((row) => [
        row.month,
        row.old,
        row.next,
        row.diff,
        scheme === 'CPS' ? row.cps : 'GPF contribution/recovery depends on subscription',
        row.net,
      ]),
      ['Total', oldDaAmount * months, newDaAmount * months, arrearGross, scheme === 'CPS' ? arrearCps : 'GPF note only', arrearNet],
    ];
    const csv = rows.map((row) => row.map(csvEscape).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'TG_DA_Arrear_Ledger.csv';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  };

  const tabItems: Array<{ id: Tab; title: string; short: string }> = [
    { id: 'fixation', title: te ? 'FR 22-B పదోన్నతి ఫిక్సేషన్' : 'FR 22-B Promotion Fixation', short: te ? 'ఫిక్సేషన్' : 'Fixation' },
    { id: 'arrears', title: te ? 'వ్యక్తిగత DA బకాయి లెడ్జర్' : 'Personal DA Arrear Ledger', short: te ? 'DA బకాయిలు' : 'DA Arrears' },
    { id: 'diagnose', title: te ? 'జీతం ఎందుకు మారింది? + CSV పోలిక' : 'Why Did My Salary Change? + CSV Diff', short: te ? 'జీతం పోలిక' : 'Salary Check' },
  ];

  return (
    <section className="space-y-5">
      <div className="neu-raised rounded-3xl p-4 sm:p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {te ? 'పే ఫిక్సేషన్ & బకాయిల స్టూడియో' : 'Pay Fixation & Arrears Studio'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {te ? 'తాత్కాలిక లెక్కలు మాత్రమే — వివరాలు ఈ బ్రౌజర్‌లోనే ఉంటాయి.' : 'Transient estimates only — calculations stay in this browser session.'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={te ? 'స్టూడియో విభాగాలు' : 'Studio sections'}>
          {tabItems.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`neu-btn rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold ${
                tab === item.id ? 'neu-btn-emerald text-white' : 'text-slate-700'
              }`}
            >
              <span className="sm:hidden">{item.short}</span>
              <span className="hidden sm:inline">{item.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
        <div className="flex items-start gap-2">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-bold">
            {te
              ? 'అంచనా మాత్రమే — అధికారిక IFMIS Form-47 / Service Register / Finance G.O.s తో తప్పనిసరిగా ధృవీకరించండి.'
              : 'Estimate only — verify with official IFMIS Form-47 / Service Register / Finance G.O.s.'}
          </p>
        </div>
      </div>

      {tab === 'fixation' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">{te ? 'FR 22-B పదోన్నతి ఫిక్సేషన్' : 'FR 22-B Promotion Fixation'}</h3>
            <p className="text-xs sm:text-sm text-slate-600">
              {te ? 'ప్రమోషన్ తేదీ లేదా తదుపరి DNI తేదీ ఎంపికను పోల్చండి.' : 'Compare fixation on promotion date with fixation on the next DNI.'}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-1 text-xs font-bold text-slate-700">
              {te ? 'ప్రస్తుత బేసిక్ పే' : 'Current Basic Pay'}
              <select value={basic} onChange={(event) => setBasic(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                {TG_MASTER_SCALE_STAGES.map((stage) => <option key={stage} value={stage}>{money(stage)}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">
              {te ? 'ప్రమోట్ స్కేల్ కనిష్ఠం' : 'Promoted Scale Minimum'}
              <select value={promotedMin} onChange={(event) => setPromotedMin(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                {TG_MASTER_SCALE_STAGES.map((stage) => <option key={stage} value={stage}>{money(stage)}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">
              {te ? 'తదుపరి DNI వరకు నెలలు (0–11)' : 'Months until next DNI (0–11)'}
              <select value={monthsToDni} onChange={(event) => setMonthsToDni(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                {Array.from({ length: 12 }, (_, value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">
              {te ? 'పథకం' : 'Scheme'}
              <select value={scheme} onChange={(event) => setScheme(event.target.value as Scheme)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                <option value="CPS">CPS</option><option value="GPF">GPF</option>
              </select>
            </label>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="neu-inset rounded-2xl p-4 space-y-3">
              <h4 className="font-extrabold text-slate-900">{te ? 'ఎంపిక A — పదోన్నతి తేదీన ఫిక్స్' : 'Option A — Fix on Promotion Date'}</h4>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
                <li>Notional = next lower stage = <strong>{money(stepMasterScale(basic, 1))}</strong></li>
                <li>Promoted-scale stage at or above notional = <strong>{money(stepMasterScale(stepMasterScale(basic, 1), 0))}</strong></li>
                <li>Fixed pay = max(promoted minimum, stage above) = <strong>{money(optionA)}</strong></li>
              </ol>
              <p className="text-xs text-slate-500">{te ? '12 నెలల మొత్తం:' : '12-month total:'} <strong>{money(optionATotal)}</strong></p>
            </article>
            <article className="neu-inset rounded-2xl p-4 space-y-3">
              <h4 className="font-extrabold text-slate-900">{te ? 'ఎంపిక B — DNI తేదీన ఫిక్స్' : 'Option B — Fix on DNI Date'}</h4>
              <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
                <li>Provisional next promoted stage, for {monthsToDni} months = <strong>{money(provisionalB)}</strong></li>
                <li>Lower basic + two increments = <strong>{money(lowerPlusTwo)}</strong></li>
                <li>On DNI, fixed pay = max(promoted minimum, stage at/above) = <strong>{money(fixedPayB)}</strong> for {12 - monthsToDni} months</li>
              </ol>
              <p className="text-xs text-slate-500">{te ? '12 నెలల మొత్తం:' : '12-month total:'} <strong>{money(optionBTotal)}</strong></p>
            </article>
          </div>
          <div className={`rounded-2xl p-4 ${optionADelta === 0 ? 'bg-slate-100 text-slate-900' : 'bg-emerald-50 text-emerald-950'}`}>
            <p className="text-sm font-extrabold">
              {optionADelta === 0
                ? (te ? 'రెండు ఎంపికల 12 నెలల మొత్తం సమానం.' : 'Both options have the same 12-month cumulative pay.')
                : optionADelta > 0
                  ? (te ? `ఎంపిక A ప్రయోజనకరం — ${money(optionADelta)} ఎక్కువ.` : `Option A is more beneficial by ${money(optionADelta)} over 12 months.`)
                  : (te ? `ఎంపిక B ప్రయోజనకరం — ${money(Math.abs(optionADelta))} ఎక్కువ.` : `Option B is more beneficial by ${money(Math.abs(optionADelta))} over 12 months.`)}
            </p>
            <p className="mt-1 text-xs">
              {te
                ? 'FR 22-B కింద ప్రమోషన్ తేదీ నుండి 30 రోజుల్లో లిఖిత ఎంపికను సమర్పించాల్సి ఉంటుంది. G.O.Ms.No.145 ప్రకారం అత్యంత ప్రయోజనకరమైన ఎంపికను డిఫాల్ట్‌గా పరిశీలించండి.'
                : 'FR 22-B: submit the written option within 30 days of promotion. Under G.O.Ms.No.145, use the most-beneficial option as the default for review.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <p className="text-xs text-slate-600">{te ? 'ముద్రణ సారాంశం: పేర్లు / IDలు ఖాళీగా ఉంచబడ్డాయి.' : 'Printable summary: personal name / ID fields are intentionally blank.'}</p>
            <button type="button" onClick={() => window.print()} className="neu-btn neu-btn-slate inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white">
              <Printer className="h-4 w-4" aria-hidden="true" />{te ? 'ఖాళీ సారాంశం ముద్రించండి' : 'Print Blank Summary'}
            </button>
          </div>
          <div className="hidden text-sm print:block">
            <h2>FR 22-B Promotion Fixation — Estimate</h2>
            <p>Name: ________ &nbsp; ID: ________</p>
            <p>Current Basic: {money(basic)} | Promoted Minimum: {money(promotedMin)} | Scheme: {scheme}</p>
            <p>Option A: {money(optionA)} × 12 = {money(optionATotal)}</p>
            <p>Option B: {money(provisionalB)} × {monthsToDni} + {money(fixedPayB)} × {12 - monthsToDni} = {money(optionBTotal)}</p>
            <p>Estimate only — verify with official IFMIS Form-47 / Service Register / Finance G.O.s.</p>
          </div>
        </div>
      )}

      {tab === 'arrears' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">{te ? 'వ్యక్తిగత DA బకాయి లెడ్జర్' : 'Personal DA Arrear Ledger'}</h3>
            <p className="text-xs sm:text-sm text-slate-600">{te ? 'అంచనా లెడ్జర్ — వ్యక్తిగత వివరాలు అడగదు లేదా నిల్వ చేయదు.' : 'Estimate ledger — no personal details are requested or stored.'}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'బేసిక్ పే' : 'Basic Pay'}
              <select value={basic} onChange={(event) => setBasic(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                {TG_MASTER_SCALE_STAGES.map((stage) => <option key={stage} value={stage}>{money(stage)}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'పాత DA %' : 'Old DA %'}
              <select value={oldDa} onChange={(event) => setOldDa(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                {TG_DA_SLABS.map((slab) => <option key={slab.ratePercent} value={slab.ratePercent}>{slab.label}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'కొత్త DA %' : 'New DA %'}
              <select value={newDa} onChange={(event) => setNewDa(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                {TG_DA_SLABS.map((slab) => <option key={slab.ratePercent} value={slab.ratePercent}>{slab.label}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'నెలల సంఖ్య (1–36)' : 'Number of Months (1–36)'}
              <input type="number" min={1} max={36} value={months} onChange={(event) => setMonths(Math.max(1, Math.min(36, Number(event.target.value) || 1)))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm" />
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'HRA % (సమాచారం మాత్రమే)' : 'HRA % (info only)'}
              <select value={hraPct} onChange={(event) => setHraPct(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                {TG_HRA_SLABS.map((slab) => <option key={slab.pct} value={slab.pct}>{te ? slab.labelTe : slab.labelEn}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'పథకం' : 'Scheme'}
              <select value={scheme} onChange={(event) => setScheme(event.target.value as Scheme)} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm"><option value="CPS">CPS</option><option value="GPF">GPF</option></select>
            </label>
          </div>
          <div className="neu-inset-sm rounded-2xl p-3 text-xs text-slate-600">
            {te ? `HRA ${hraPct}% — DA లెక్కలో చేర్చలేదు (సమాచారం మాత్రమే).` : `HRA ${hraPct}% is shown for reference only and is not included in this DA calculation.`}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'ఇన్‌స్టాల్‌మెంట్ విభజన' : 'Installment Split'}
              <select value={splitMode === 'custom' ? 'custom' : String(installmentCount)} onChange={(event) => event.target.value === 'custom' ? setSplitMode('custom') : (setSplitMode('equal'), setInstallmentCount(Number(event.target.value)))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">
                <option value="1">1 equal installment</option><option value="2">2 equal installments</option><option value="3">3 equal installments</option><option value="4">4 equal installments</option><option value="custom">Custom percentages</option>
              </select>
            </label>
            {splitMode === 'custom' && (
              <div className="space-y-2">
                <label className="space-y-1 text-xs font-bold text-slate-700">{te ? 'కస్టమ్ విడతల సంఖ్య' : 'Custom installment count'}
                  <select value={installmentCount} onChange={(event) => setInstallmentCount(Number(event.target.value))} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm">{[1, 2, 3, 4].map((count) => <option key={count} value={count}>{count}</option>)}</select>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {customSplit.slice(0, installmentCount).map((percent, index) => (
                    <label key={index} className="text-xs font-bold text-slate-700">{te ? `విడత ${index + 1} %` : `Installment ${index + 1} %`}
                      <input type="number" min={0} max={100} value={percent} onChange={(event) => setCustomSplit((current) => current.map((value, i) => i === index ? Math.max(0, Math.min(100, Number(event.target.value) || 0)) : value))} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm" />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
          {!validCustomSplit && <p className="text-sm font-bold text-rose-700">{te ? `విభజన మొత్తం 100% కావాలి (ప్రస్తుతం ${customTotal}%).` : `Installment percentages must total 100% (currently ${customTotal}%).`}</p>}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="neu-inset-sm rounded-2xl p-3"><p className="text-xs text-slate-500">{te ? 'నెలవారీ DA తేడా' : 'Monthly DA difference'}</p><p className="text-lg font-extrabold text-slate-900">{money(daDiff)}</p></div>
            <div className="neu-inset-sm rounded-2xl p-3"><p className="text-xs text-slate-500">{te ? 'మొత్తం DA బకాయి' : 'Total DA arrears'}</p><p className="text-lg font-extrabold text-slate-900">{money(arrearGross)}</p></div>
            <div className="neu-inset-sm rounded-2xl p-3"><p className="text-xs text-slate-500">{te ? 'మొత్తం అంచనా నెట్' : 'Estimated total net'}</p><p className="text-lg font-extrabold text-emerald-800">{money(arrearNet)}</p></div>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[690px] text-left text-xs">
              <thead className="bg-slate-100 text-slate-700"><tr><th className="p-3">{te ? 'నెల' : 'Month'}</th><th className="p-3">{te ? 'పాత DA' : 'Old DA'}</th><th className="p-3">{te ? 'కొత్త DA' : 'New DA'}</th><th className="p-3">{te ? 'తేడా' : 'DA Diff'}</th><th className="p-3">{scheme === 'CPS' ? 'CPS 10% Δ' : 'GPF note'}</th><th className="p-3">{te ? 'నెట్ / నగదు' : 'Cash / Net'}</th></tr></thead>
              <tbody>{monthRows.map((row) => <tr key={row.month} className="border-t border-slate-100"><td className="p-3">{te ? `నెల ${row.month}` : `Month ${row.month}`}</td><td className="p-3">{money(row.old)}</td><td className="p-3">{money(row.next)}</td><td className="p-3">{money(row.diff)}</td><td className="p-3">{scheme === 'CPS' ? money(row.cps) : (te ? 'సబ్‌స్క్రిప్షన్‌ను బట్టి' : 'Depends on subscription')}</td><td className="p-3 font-bold">{money(row.net)}</td></tr>)}</tbody>
            </table>
          </div>
          {scheme === 'GPF' && <p className="text-xs text-slate-600">{te ? 'GPF క్రెడిట్ గమనిక: సభ్యత్వం/సబ్‌స్క్రిప్షన్ ఆధారంగా GPF జమ లేదా రికవరీ మారవచ్చు; ఈ లెక్కలో ఆటోమేటిక్‌గా తీసివేయలేదు.' : 'GPF credit note: GPF credit/recovery depends on subscription; it is not automatically deducted here.'}</p>}
          <div className="neu-inset rounded-2xl p-4">
            <h4 className="font-extrabold text-slate-900">{te ? 'ఇన్‌స్టాల్‌మెంట్ సారాంశం' : 'Installment Summary'}</h4>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {installmentAmounts.map((amount, index) => <p key={index} className="text-sm text-slate-700">{te ? `విడత ${index + 1}` : `Installment ${index + 1}`} ({installmentPercents[index]}%): <strong>{money(amount)}</strong></p>)}
            </div>
          </div>
          <button type="button" disabled={!validCustomSplit} onClick={downloadArrearCsv} className="neu-btn neu-btn-emerald inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">
            <Download className="h-4 w-4" aria-hidden="true" />{te ? 'CSV డౌన్‌లోడ్' : 'Download Arrear CSV'}
          </button>
        </div>
      )}

      {tab === 'diagnose' && (
        <div className="neu-raised rounded-3xl p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">{te ? 'జీతం ఎందుకు మారింది?' : 'Why Did My Salary Change?'}</h3>
            <p className="text-xs sm:text-sm text-slate-600">{te ? 'సాధారణ కారణాలు లేదా రెండు Salary Calculator CSVలను బ్రౌజర్‌లోనే పోల్చండి.' : 'Review common causes or compare two Salary Calculator CSV files in browser memory.'}</p>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-slate-800">{te ? 'లక్షణాన్ని ఎంచుకోండి' : 'Choose a symptom'}</h4>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(symptomCopy) as Symptom[]).map((key) => (
                <button key={key} type="button" onClick={() => setSelectedSymptom(key)} className={`neu-btn rounded-xl px-3 py-2 text-xs font-bold ${selectedSymptom === key ? 'neu-btn-emerald text-white' : 'text-slate-700'}`}>
                  {te ? ({
                    net: 'నెట్ పే తగ్గింది', da: 'DA / పెంపు లేదు', nehs: 'రెండు NEHS కట్‌లు', arrears: 'బకాయిలు తక్కువ', pt: 'PT పెరిగింది',
                  } as const)[key] : symptomCopy[key].title}
                </button>
              ))}
            </div>
            <article className="neu-inset rounded-2xl p-4 space-y-2">
              <p className="text-sm text-slate-700">{te ? symptom.causeTe : symptom.causeEn}</p>
              <p className="text-xs font-bold text-slate-600">{te ? 'సరిచేసేవారు:' : 'Who can fix it:'} {te ? symptom.ownerTe : symptom.ownerEn}</p>
              {selectedSymptom === 'nehs' && <p className="text-xs text-slate-600">{te ? `ఎంచుకున్న బేసిక్‌పై 1.5% సూచనాత్మక నెలవారీ NEHS: ${money(expectedNehs)}.` : `Illustrative single monthly NEHS at selected basic (1.5%): ${money(expectedNehs)}.`}</p>}
              {selectedSymptom === 'pt' && <p className="text-xs text-slate-600">{te ? `బేసిక్ + కొత్త DA ఆధారంగా సూచనాత్మక PT స్లాబ్: ${money(illustrativePt)}.` : `Illustrative PT band using basic + new DA: ${money(illustrativePt)}.`}</p>}
            </article>
          </div>
          <div className="border-t border-slate-200 pt-4 space-y-3">
            <div className="flex items-start gap-2">
              <ArrowDownUp className="mt-0.5 h-5 w-5 text-emerald-700" aria-hidden="true" />
              <div>
                <h4 className="font-extrabold text-slate-900">{te ? 'రెండు CSV పే స్లిప్‌ల పోలిక' : 'Two-CSV Salary Slip Diff Viewer'}</h4>
                <p className="text-xs text-slate-600">{te ? 'గరిష్ఠం 100 KB. file.text() ద్వారా స్థానికంగా మాత్రమే చదువుతుంది; అప్లోడ్ కాదు.' : 'Maximum 100 KB. Read locally with file.text(); files are never uploaded.'}</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="neu-inset-sm rounded-2xl p-3 text-xs font-bold text-slate-700">{te ? 'ముందు CSV' : 'Before CSV'}
                <input type="file" accept=".csv,text/csv" onChange={(event) => void chooseCsv('before', event.target.files?.[0])} className="mt-2 block w-full text-xs" />
                <span className="mt-1 block font-normal text-slate-500">{beforeSlip ? (te ? 'ఫైల్ సిద్ధంగా ఉంది' : 'File ready') : (te ? 'Salary Calculator CSV ఎంచుకోండి' : 'Choose Salary Calculator CSV')}</span>
              </label>
              <label className="neu-inset-sm rounded-2xl p-3 text-xs font-bold text-slate-700">{te ? 'తర్వాత CSV' : 'After CSV'}
                <input type="file" accept=".csv,text/csv" onChange={(event) => void chooseCsv('after', event.target.files?.[0])} className="mt-2 block w-full text-xs" />
                <span className="mt-1 block font-normal text-slate-500">{afterSlip ? (te ? 'ఫైల్ సిద్ధంగా ఉంది' : 'File ready') : (te ? 'Salary Calculator CSV ఎంచుకోండి' : 'Choose Salary Calculator CSV')}</span>
              </label>
            </div>
            {csvError && <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm font-bold text-rose-800">{te ? `CSV లోపం: ${csvError}` : `CSV error: ${csvError}`}</p>}
            {beforeSlip && afterSlip && (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700"><tr><th className="p-3">{te ? 'పే లైన్ ఐటమ్' : 'Line item'}</th><th className="p-3">{te ? 'ముందు' : 'Before'}</th><th className="p-3">{te ? 'తర్వాత' : 'After'}</th><th className="p-3">{te ? 'తేడా ₹' : 'Delta ₹'}</th></tr></thead>
                  <tbody>
                    {Array.from(new Set([...beforeSlip.items.map((item) => item.name), ...afterSlip.items.map((item) => item.name)])).map((name) => {
                      const before = beforeSlip.items.find((item) => item.name === name)?.amount ?? 0;
                      const after = afterSlip.items.find((item) => item.name === name)?.amount ?? 0;
                      return <tr key={name} className="border-t border-slate-100"><td className="p-3 font-medium">{name}</td><td className="p-3">{money(before)}</td><td className="p-3">{money(after)}</td><td className={`p-3 font-bold ${after - before >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>{after - before > 0 ? '+' : ''}{money(after - before)}</td></tr>;
                    })}
                  </tbody>
                </table>
              </div>
            )}
            <p className="inline-flex items-center gap-1.5 text-xs text-slate-500"><ShieldCheck className="h-4 w-4" aria-hidden="true" />{te ? 'CSVలు RAMలో మాత్రమే; ఈ స్టూడియోలో నిల్వ చేయబడవు.' : 'CSV contents stay in transient browser memory and are not stored by this studio.'}</p>
          </div>
        </div>
      )}
      <p className="sr-only"><FileText aria-hidden="true" />{te ? 'తాత్కాలిక లెక్కింపు' : 'Transient calculations only'}</p>
    </section>
  );
}

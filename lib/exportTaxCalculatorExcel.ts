import * as XLSX from 'xlsx';

export interface TaxExcelInput {
  employeeName: string;
  employeeId: string;
  financialYear: string;
  basicPayMonthly: number;
  daPercent: number;
  hraMonthly: number;
  otherAllowancesMonthly: number;
  hraExemptionAnnual?: number;
  sec80C: number;
  sec80D: number;
  cpsEmployeeAnnual: number;
  cpsGovtAnnual: number;
  professionTaxAnnual: number;
}

function safeExcelText(value: string): string {
  const s = String(value ?? '');
  return /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
}

export function exportTaxCalculatorExcel(input: TaxExcelInput): void {
  const wb = XLSX.utils.book_new();
  const hraExempt = Math.max(0, Math.min(Math.round(input.hraExemptionAnnual ?? 0), input.hraMonthly * 12));
  const safeName = safeExcelText(input.employeeName || 'TG Employee');
  const safeIdCell = safeExcelText(input.employeeId || 'ANONYMOUS');

  // Sheet 1: Salary & Allowances Breakdown (formula-linked; includes Employer 14% CPS per Form-16 Part B)
  const salaryRows = [
    ['TG Employee Services Hub — Income Tax Workbook', '', `FY ${input.financialYear}`],
    ['Name (Optional)', safeName, 'Ref / ID', safeIdCell],
    [],
    ['Component', 'Monthly (Rs.)', 'Annual (Rs.)'],
    ['Basic Pay', input.basicPayMonthly, { f: 'B5*12' }],
    ['Dearness Allowance (DA %)', input.daPercent, { f: 'ROUND(B5*B6/100,0)*12' }],
    ['House Rent Allowance (HRA)', input.hraMonthly, { f: 'B7*12' }],
    ['Other Allowances (CCA / IR / etc.)', input.otherAllowancesMonthly, { f: 'B8*12' }],
    ['Employer 14% CPS Share (Form-16)', Math.round(input.cpsGovtAnnual / 12), input.cpsGovtAnnual],
    ['Gross Annual Salary (incl. 14% CPS)', '', { f: 'SUM(C5:C9)' }],
  ];
  const wsSalary = XLSX.utils.aoa_to_sheet(salaryRows);
  wsSalary['!cols'] = [{ wch: 36 }, { wch: 18 }, { wch: 18 }];
  XLSX.utils.book_append_sheet(wb, wsSalary, 'Salary_Breakdown');

  // Sheet 2: Old vs New Regime Comparison (FY 2025-26 & FY 2026-27)
  const compareRows = [
    [`Regime Comparison (FY ${input.financialYear})`, 'Old Regime (Rs.)', 'New Regime (Rs.)'],
    ['Gross Annual Salary (incl. 14% CPS)', { f: 'Salary_Breakdown!C10' }, { f: 'Salary_Breakdown!C10' }],
    ['Standard Deduction u/s 16(ia)', 50000, 75000],
    ['Profession Tax u/s 16(iii)', Math.max(0, input.professionTaxAnnual), 0],
    ['HRA Exemption u/s 10(13A)', hraExempt, 0],
    ['Sec 80C (GPF/TSGLI/GIS/LIC/PPF)', Math.min(Math.max(0, input.sec80C), 150000), 0],
    ['Sec 80D (EHS / Health Insurance)', Math.max(0, input.sec80D), 0],
    ['Sec 80CCD(1B) NPS/CPS (Self)', Math.min(Math.max(0, input.cpsEmployeeAnnual), 50000), 0],
    ['Sec 80CCD(2) Employer 14% CPS', input.cpsGovtAnnual, input.cpsGovtAnnual],
    ['Total Deductions', { f: 'SUM(B3:B9)' }, { f: 'SUM(C3:C9)' }],
    ['Net Taxable Income', { f: 'MAX(0,B2-B10)' }, { f: 'MAX(0,C2-C10)' }],
  ];
  const wsCompare = XLSX.utils.aoa_to_sheet(compareRows);
  wsCompare['!cols'] = [{ wch: 36 }, { wch: 20 }, { wch: 20 }];
  XLSX.utils.book_append_sheet(wb, wsCompare, 'Regime_Comparison');

  // Sheet 3: Accurate Tax Summary (incl. Old >10L 30% & New 12L Rebate + Marginal Relief)
  const summaryRows = [
    [`Tax Computation Summary (FY ${input.financialYear})`, 'Old Regime', 'New Regime'],
    ['Net Taxable Income', { f: 'Regime_Comparison!B11' }, { f: 'Regime_Comparison!C11' }],
    [
      'Tax After 87A Rebate & Marginal Relief',
      {
        f: 'IF(B2<=500000,0,IF(B2<=1000000,ROUND(12500+(B2-500000)*0.2,0),ROUND(112500+(B2-1000000)*0.3,0)))',
      },
      {
        f: 'IF(C2<=1200000,0,MIN(ROUND(MAX(0,C2-400000)*0.05+MAX(0,C2-800000)*0.05+MAX(0,C2-1200000)*0.05+MAX(0,C2-1600000)*0.05+MAX(0,C2-2000000)*0.05+MAX(0,C2-2400000)*0.05,0),C2-1200000))',
      },
    ],
    ['Health & Education Cess (4%)', { f: 'ROUND(B3*0.04,0)' }, { f: 'ROUND(C3*0.04,0)' }],
    ['Total Annual Tax Payable', { f: 'B3+B4' }, { f: 'C3+C4' }],
    ['Estimated Monthly TDS (÷ 12)', { f: 'ROUND(B5/12,0)' }, { f: 'ROUND(C5/12,0)' }],
    ['Recommended Regime', { f: 'IF(B5<C5,"OLD REGIME","NEW REGIME")' }, ''],
    ['Annual Savings', { f: 'ABS(B5-C5)' }, ''],
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  wsSummary['!cols'] = [{ wch: 38 }, { wch: 18 }, { wch: 18 }];
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Tax_Summary');

  const safeId = (input.employeeId || 'TG').replace(/[^a-zA-Z0-9_-]/g, '_');
  XLSX.writeFile(wb, `TG_Income_Tax_${input.financialYear}_${safeId}.xlsx`);
}

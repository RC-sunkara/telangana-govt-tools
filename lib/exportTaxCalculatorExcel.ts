import * as XLSX from 'xlsx';

export interface TaxExcelInput {
  employeeName: string;
  employeeId: string;
  financialYear: string;
  basicPayMonthly: number;
  daPercent: number;
  hraMonthly: number;
  otherAllowancesMonthly: number;
  sec80C: number;
  sec80D: number;
  cpsEmployeeAnnual: number;
  cpsGovtAnnual: number;
  professionTaxAnnual: number;
}

export function exportTaxCalculatorExcel(input: TaxExcelInput): void {
  const wb = XLSX.utils.book_new();

  // Sheet 1: Salary & Allowances Breakdown (formula-linked)
  const salaryRows = [
    ['TG Govt Employee Income Tax Workbook', '', input.financialYear],
    ['Employee Name', input.employeeName || 'TG Employee', 'Employee ID', input.employeeId || '—'],
    [],
    ['Component', 'Monthly (Rs.)', 'Annual (Rs.)'],
    ['Basic Pay', input.basicPayMonthly, { f: 'B5*12' }],
    ['Dearness Allowance (DA %)', input.daPercent, { f: '(B5*B6/100)*12' }],
    ['HRA', input.hraMonthly, { f: 'B7*12' }],
    ['Other Allowances', input.otherAllowancesMonthly, { f: 'B8*12' }],
    ['Gross Annual Salary', '', { f: 'SUM(C5:C8)' }],
  ];
  const wsSalary = XLSX.utils.aoa_to_sheet(salaryRows);
  XLSX.utils.book_append_sheet(wb, wsSalary, 'Salary_Breakdown');

  // Sheet 2: Old vs New Regime Comparison (formula-linked to Salary_Breakdown!C9)
  const compareRows = [
    ['Regime Comparison (FY ' + input.financialYear + ')', 'Old Regime (Rs.)', 'New Regime (Rs.)'],
    ['Gross Annual Salary', { f: 'Salary_Breakdown!C9' }, { f: 'Salary_Breakdown!C9' }],
    ['Standard Deduction u/s 16(ia)', 50000, 75000],
    ['Profession Tax u/s 16(iii)', input.professionTaxAnnual, 0],
    ['Sec 80C (GPF/TSGLI/LIC/PPF)', Math.min(input.sec80C, 150000), 0],
    ['Sec 80D (EHS / Health)', input.sec80D, 0],
    ['Sec 80CCD(1B) NPS/CPS', Math.min(input.cpsEmployeeAnnual, 50000), 0],
    ['Sec 80CCD(2) Employer 14% CPS', input.cpsGovtAnnual, input.cpsGovtAnnual],
    ['Total Deductions', { f: 'SUM(B3:B8)' }, { f: 'SUM(C3:C8)' }],
    ['Net Taxable Income', { f: 'MAX(0,B2-B9)' }, { f: 'MAX(0,C2-C9)' }],
  ];
  const wsCompare = XLSX.utils.aoa_to_sheet(compareRows);
  XLSX.utils.book_append_sheet(wb, wsCompare, 'Regime_Comparison');

  // Sheet 3: Tax Slab Summary
  const summaryRows = [
    ['Tax Computation Summary', 'Old Regime', 'New Regime'],
    ['Net Taxable Income', { f: 'Regime_Comparison!B10' }, { f: 'Regime_Comparison!C10' }],
    [
      'Estimated Tax (Before Cess)',
      { f: 'IF(B2<=500000,0,ROUND((B2-500000)*0.2+12500,0))' },
      { f: 'IF(C2<=700000,0,ROUND(MAX(0,C2-300000)*0.05+MAX(0,C2-700000)*0.05+MAX(0,C2-1000000)*0.05+MAX(0,C2-1200000)*0.05+MAX(0,C2-1500000)*0.1,0))' },
    ],
    ['Health & Education Cess (4%)', { f: 'ROUND(B3*0.04,0)' }, { f: 'ROUND(C3*0.04,0)' }],
    ['Total Tax Payable', { f: 'B3+B4' }, { f: 'C3+C4' }],
    ['Recommended Regime', { f: 'IF(B5<C5,"OLD REGIME","NEW REGIME")' }, ''],
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Tax_Summary');

  const safeId = (input.employeeId || 'TG').replace(/[^a-zA-Z0-9_-]/g, '_');
  XLSX.writeFile(wb, `TG_Income_Tax_Workbook_${safeId}.xlsx`);
}

import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType, AlignmentType } from 'docx';
import { TGAccountType, TGArrearSummary } from './telanganaPayEngine';

export async function generateArrearDocxBlob(
  employeeInfo: { name: string; designation: string; office: string; employeeId: string },
  accountType: TGAccountType,
  summary: TGArrearSummary
): Promise<Blob> {
  const creditColHeader =
    accountType === 'GPF'
      ? 'GPF Credit (₹)'
      : accountType === 'CPS'
        ? '10% PRAN (₹)'
        : 'Credit (₹)';

  const headerRow = new TableRow({
    children: [
      'Month',
      'Basic Pay (₹)',
      'Drawn DA %',
      'Due DA %',
      'DA Diff (₹)',
      'HRA Diff (₹)',
      'Gross (₹)',
      creditColHeader,
      'Cash Payable (₹)',
    ].map(
      (headerText) =>
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: headerText, bold: true, size: 18 })] })],
        })
    ),
  });

  const dataRows = summary.rows.map(
    (row) =>
      new TableRow({
        children: [
          row.monthLabel,
          row.basicPay.toLocaleString('en-IN'),
          `${row.drawnDAPercent}%`,
          `${row.dueDAPercent}%`,
          row.daDifference.toLocaleString('en-IN'),
          row.hraDifference.toLocaleString('en-IN'),
          row.grossArrear.toLocaleString('en-IN'),
          row.gpfOrPranCredit.toLocaleString('en-IN'),
          row.cashPayable.toLocaleString('en-IN'),
        ].map(
          (val) =>
            new TableCell({
              children: [new Paragraph({ children: [new TextRun({ text: val, size: 18 })] })],
            })
        ),
      })
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // Standard ISO A4
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }, // 1 inch margins
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'TELANGANA RPS 2020 — STATEMENT OF DA / DR ARREARS',
                bold: true,
                size: 26,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `Disbursement Mode: ${accountType === 'GPF' ? 'GPF Account Credit' : accountType === 'CPS' ? 'CPS (10% PRAN + 90% Cash)' : 'Pensioner DR (100% Cash)'}`,
                italics: true,
                size: 20,
              }),
            ],
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Name & Designation: ${employeeInfo.name || '[Employee Name]'}, ${employeeInfo.designation || '[Designation]'}`,
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Office / Department: ${employeeInfo.office || '[Office Name]'} (Employee ID / Treasury ID: ${employeeInfo.employeeId || '[ID No.]'})`,
                size: 22,
              }),
            ],
          }),
          new Paragraph({ text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [headerRow, ...dataRows],
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Total Gross Arrears: ₹${summary.totalGrossArrear.toLocaleString('en-IN')} | ${creditColHeader.replace(' (₹)', '')}: ₹${summary.totalGPFOrPranCredit.toLocaleString('en-IN')} | Net Cash Payable: ₹${summary.totalCashPayable.toLocaleString('en-IN')}`,
                bold: true,
                size: 22,
              }),
            ],
          }),
        ],
      },
    ],
  });

  return await Packer.toBlob(doc);
}

import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType, AlignmentType } from 'docx';
import { TGSurrenderLeaveResult } from './telanganaPayEngine';

export async function generateSurrenderLeaveDocxBlob(
  employeeInfo: { name: string; designation: string; office: string; employeeId: string; blockYear: string },
  res: TGSurrenderLeaveResult
): Promise<Blob> {
  const rowsData: [string, string][] = [
    ['1. Basic Pay (Telangana RPS 2020)', `₹${res.basicPay.toLocaleString('en-IN')}`],
    ['2. Dearness Allowance (DA)', `₹${res.daAmount.toLocaleString('en-IN')}`],
    ['3. House Rent Allowance (HRA)', `₹${res.hraAmount.toLocaleString('en-IN')}`],
    ['4. Interim Relief (IR, if applicable)', `₹${res.irAmount.toLocaleString('en-IN')}`],
    ['5. Total Monthly Emoluments', `₹${res.monthlyEmoluments.toLocaleString('en-IN')}`],
    ['6. Days Surrendered / Month Divisor', `${res.daysSurrendered} Days ÷ ${res.divisorDays} Days`],
    ['GROSS SURRENDER LEAVE BILL AMOUNT', `₹${res.grossEncashmentAmount.toLocaleString('en-IN')}`],
  ];

  const tableRows = rowsData.map(([label, value], idx) => {
    const isTotal = idx === rowsData.length - 1;
    return new TableRow({
      children: [
        new TableCell({
          width: { size: 65, type: WidthType.PERCENTAGE },
          children: [new Paragraph({ children: [new TextRun({ text: label, bold: isTotal, size: 22 })] })],
        }),
        new TableCell({
          width: { size: 35, type: WidthType.PERCENTAGE },
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [new TextRun({ text: value, bold: true, size: 22 })],
            }),
          ],
        }),
      ],
    });
  });

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'STATEMENT OF SURRENDER OF EARNED LEAVE ENCASHMENT (TELANGANA)',
                bold: true,
                size: 26,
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
                text: `Office: ${employeeInfo.office || '[Office Name]'} | ID: ${employeeInfo.employeeId || '[ID No.]'} | Block Year: ${employeeInfo.blockYear || '2026-27'}`,
                size: 22,
              }),
            ],
          }),
          new Paragraph({ text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: tableRows,
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Note: Under Telangana Leave Rules, the Surrender Leave Encashment bill must be preferred at the Treasury within 90 days from the date of sanction order.',
                italics: true,
                size: 20,
              }),
            ],
          }),
        ],
      },
    ],
  });

  return await Packer.toBlob(doc);
}

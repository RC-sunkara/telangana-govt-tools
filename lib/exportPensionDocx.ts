import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType, AlignmentType } from 'docx';
import { TGPensionInput, TGPensionResult } from './telanganaPensionEngine';

export async function generatePensionDocxBlob(
  retireeInfo: { name: string; designation: string; office: string; retirementDate: string; ppoOrId: string },
  input: TGPensionInput,
  res: TGPensionResult
): Promise<Blob> {
  const rowsData: [string, string][] = [
    ['1. Last Drawn Basic Pay (RPS 2020)', `₹${input.lastDrawnBasic.toLocaleString('en-IN')}`],
    ['2. Dearness Relief (DR) Rate', `${input.drPercentAtRetirement}%`],
    ['3. Qualifying Six-Monthly Periods (Max 66)', `${res.qualifyingHalfYears} Half-Years`],
    ['4. Full Basic Pension (50%, Min ₹9,500)', `₹${res.fullBasicPension.toLocaleString('en-IN')} / month`],
    [`5. Commuted Pension (${input.commutationPercent}%)`, `₹${res.commutedMonthlyPortion.toLocaleString('en-IN')} / month`],
    ['6. Residual Basic Pension (for 15 Years)', `₹${res.residualBasicPension.toLocaleString('en-IN')} / month`],
    ['7. Dearness Relief (on Full Basic Pension)', `₹${res.dearnessReliefMonthly.toLocaleString('en-IN')} / month`],
    ['8. Net Monthly Pension In-Hand', `₹${res.netMonthlyPensionInHand.toLocaleString('en-IN')} / month`],
    [
      '9. Enhanced / Normal Family Pension',
      `₹${res.enhancedFamilyPension.toLocaleString('en-IN')} / ₹${res.normalFamilyPension.toLocaleString('en-IN')}`,
    ],
    [
      `10. Commutation Lump Sum (Factor: ${res.commutationFactor})`,
      `₹${res.commutationLumpSum.toLocaleString('en-IN')}`,
    ],
    ['11. Retirement Gratuity (DCRG, Max ₹16L)', `₹${res.payableGratuity.toLocaleString('en-IN')}`],
    [
      `12. Leave Encashment (${res.eligibleEL} EL + ${res.eligibleHPL} HPL)`,
      `₹${res.leaveEncashmentAmount.toLocaleString('en-IN')}`,
    ],
    ['TOTAL RETIREMENT LUMP-SUM CORPUS', `₹${res.totalRetirementCorpus.toLocaleString('en-IN')}`],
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
            size: { width: 11906, height: 16838 }, // ISO A4
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'TELANGANA RETIREMENT PENSION, COMMUTATION, GRATUITY & LEAVE ENCASHMENT',
                bold: true,
                size: 24,
              }),
            ],
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Name & Designation: ${retireeInfo.name || '[Name]'}, ${retireeInfo.designation || '[Designation]'}`,
                size: 22,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Office: ${retireeInfo.office || '[Office]'} | Date of Retirement: ${retireeInfo.retirementDate || '[DD-MM-YYYY]'} | ID: ${retireeInfo.ppoOrId || '[ID/PPO]'}`,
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
                text: 'Note: Under Telangana Revised Pension Rules, 1980 (RPS 2020), Retirement Age is 61 (Factor 8.093 at Age Next Birthday 62), DCRG ceiling is ₹16,00,000, commuted portion restores after 15 years, and Additional Quantum of Pension starts at age 75.',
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

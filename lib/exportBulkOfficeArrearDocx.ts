import { Document, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from 'docx';

export interface BulkEmployeeRow {
  empId: string;
  name: string;
  designation: string;
  basicPay: number;
  oldDaPct: number;
  newDaPct: number;
  months: number;
  scheme: 'GPF' | 'CPS';
}

export async function exportBulkOfficeArrearDocx(
  officeName: string,
  ddoCode: string,
  rows: BulkEmployeeRow[]
): Promise<void> {
  const headerCells = ['Emp ID', 'Name & Desig', 'Basic', 'Diff DA%', 'Months', 'Gross Arrear', 'Scheme Net'].map(
    (label) =>
      new TableCell({
        children: [new Paragraph({ children: [new TextRun({ text: label, bold: true, size: 18 })] })],
      })
  );

  let grandTotal = 0;
  const dataRows = rows.map((r) => {
    const diffPct = Math.max(0, r.newDaPct - r.oldDaPct);
    const gross = Math.round((r.basicPay * diffPct) / 100) * r.months;
    const net = r.scheme === 'CPS' ? Math.round(gross * 0.9) : gross;
    grandTotal += gross;

    return new TableRow({
      children: [
        r.empId,
        `${r.name} (${r.designation})`,
        `₹${r.basicPay.toLocaleString('en-IN')}`,
        `${diffPct.toFixed(2)}%`,
        String(r.months),
        `₹${gross.toLocaleString('en-IN')}`,
        `${r.scheme}: ₹${net.toLocaleString('en-IN')}`,
      ].map(
        (val) =>
          new TableCell({
            children: [new Paragraph({ children: [new TextRun({ text: val, size: 18 })] })],
          })
      ),
    });
  });

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: `DDO BULK DA ARREAR STATEMENT — ${officeName || 'TG GOVT OFFICE'} (DDO: ${ddoCode || '—'})`,
                bold: true,
                size: 24,
              }),
            ],
          }),
          new Paragraph({ text: '' }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [new TableRow({ children: headerCells }), ...dataRows],
          }),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Total Gross Office Arrear Claim: ₹${grandTotal.toLocaleString('en-IN')}`,
                bold: true,
                size: 22,
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `DDO_Bulk_Arrear_Roll_${ddoCode || 'TG'}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}

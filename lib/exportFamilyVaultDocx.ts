import { Document, Packer, Paragraph, TextRun } from 'docx';

export interface FamilyVaultInput {
  employeeName: string;
  employeeId: string;
  department: string;
  gpfOrPranNumber: string;
  tsgliPolicyNo: string;
  ehsCardNo: string;
  nomineeName: string;
  nomineeRelation: string;
  bankAccountInfo: string;
  emergencyNotes: string;
}

export async function exportFamilyVaultDocx(input: FamilyVaultInput): Promise<void> {
  const fields: Array<[string, string]> = [
    ['Employee / Pensioner Name', input.employeeName || '—'],
    ['Employee ID / PPO No.', input.employeeId || '—'],
    ['Department / Office', input.department || '—'],
    ['GPF / CPS PRAN Number', input.gpfOrPranNumber || '—'],
    ['TSGLI Policy Number', input.tsgliPolicyNo || '—'],
    ['EHS Health Card Number', input.ehsCardNo || '—'],
    ['Primary Nominee', `${input.nomineeName || '—'} (${input.nomineeRelation || '—'})`],
    ['Salary / Pension Bank & Branch', input.bankAccountInfo || '—'],
    ['Important Instructions / Passbook Location', input.emergencyNotes || '—'],
  ];

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: 'TELANGANA GOVT EMPLOYEE — FAMILY PROTECTION VAULT',
                bold: true,
                size: 26,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: 'Confidential Service & Nomination Reference for Family Members',
                italics: true,
                size: 20,
              }),
            ],
          }),
          new Paragraph({ text: '' }),
          ...fields.map(
            ([label, value]) =>
              new Paragraph({
                spacing: { after: 140 },
                children: [
                  new TextRun({ text: `${label}: `, bold: true, size: 22 }),
                  new TextRun({ text: value, size: 22 }),
                ],
              })
          ),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `TG_Family_Protection_Vault_${input.employeeId || 'Record'}.docx`;
  a.click();
  URL.revokeObjectURL(url);
}

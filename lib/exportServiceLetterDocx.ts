import { Document, Packer, Paragraph, TextRun, AlignmentType } from 'docx';
import { EmployeeMeta, ServiceLetterTemplate } from '@/data/serviceLetterTemplates';

export function resolveLetterSubject(
  template: ServiceLetterTemplate,
  dynamicData: Record<string, string>
): string {
  let resolvedSubject = template.subjectLine;
  Object.entries(dynamicData).forEach(([key, val]) => {
    const token = `[${key.replace(/([A-Z])/g, '_$1').toUpperCase()}]`;
    resolvedSubject = resolvedSubject.replaceAll(token, () => val || token);
  });
  return resolvedSubject;
}

export async function generateServiceLetterDocxBlob(
  template: ServiceLetterTemplate,
  emp: EmployeeMeta,
  dynamicData: Record<string, string>
): Promise<Blob> {
  const resolvedSubject = resolveLetterSubject(template, dynamicData);
  const bodyParagraphs = template.buildBodyParagraphs(dynamicData, emp);

  const children: Paragraph[] = [
    // Right-aligned Place & Date
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `Place: ${emp.place || '________________'}`, size: 24 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { after: 240 },
      children: [new TextRun({ text: `Date: ${emp.date || '________________'}`, size: 24 })],
    }),
    // FROM BLOCK
    new Paragraph({
      children: [new TextRun({ text: 'From:', bold: true, size: 24 })],
    }),
    new Paragraph({
      indent: { left: 360 },
      children: [new TextRun({ text: emp.name || '[Employee Name]', size: 24 })],
    }),
    new Paragraph({
      indent: { left: 360 },
      children: [new TextRun({ text: emp.designation || '[Designation]', size: 24 })],
    }),
    new Paragraph({
      indent: { left: 360 },
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: `${emp.office || '[Office / Institution Name]'} (ID: ${emp.employeeId || '________'})`,
          size: 24,
        }),
      ],
    }),
    // TO BLOCK
    new Paragraph({
      children: [new TextRun({ text: 'To:', bold: true, size: 24 })],
    }),
    new Paragraph({
      indent: { left: 360 },
      children: [new TextRun({ text: emp.headOfOfficeTitle || 'The Head of Office / Principal,', size: 24 })],
    }),
    new Paragraph({
      indent: { left: 360 },
      spacing: { after: 200 },
      children: [new TextRun({ text: `${emp.office || '[Office / Institution Name]'}.`, size: 24 })],
    }),
  ];

  // Optional Through Proper Channel
  if (emp.throughProperChannel?.trim()) {
    children.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: 'Through Proper Channel: ', bold: true, size: 24 }),
          new TextRun({ text: emp.throughProperChannel, size: 24 }),
        ],
      })
    );
  }

  // Salutation, Subject, Reference
  children.push(
    new Paragraph({
      spacing: { after: 160 },
      children: [new TextRun({ text: 'Sir / Madam,', size: 24 })],
    }),
    new Paragraph({
      indent: { left: 360 },
      spacing: { after: 120 },
      children: [
        new TextRun({ text: 'Sub: ', bold: true, size: 24 }),
        new TextRun({ text: resolvedSubject, bold: true, size: 24 }),
      ],
    }),
    new Paragraph({
      indent: { left: 360 },
      spacing: { after: 240 },
      children: [
        new TextRun({ text: 'Ref: ', bold: true, size: 24 }),
        new TextRun({ text: template.referenceDefault, size: 24 }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [new TextRun({ text: '***', bold: true, size: 24 })],
    })
  );

  // Body Paragraphs
  bodyParagraphs.forEach((paraText) => {
    children.push(
      new Paragraph({
        alignment: AlignmentType.JUSTIFIED,
        indent: { firstLine: 480 },
        spacing: { line: 276, after: 180 },
        children: [new TextRun({ text: paraText, size: 24 })],
      })
    );
  });

  // Closing & Signature
  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 240 },
      children: [new TextRun({ text: 'Thanking you,', size: 24 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { after: 480 },
      children: [new TextRun({ text: 'Yours faithfully,', size: 24 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ text: `(${emp.name || 'Signature of Employee'})`, bold: true, size: 24 })],
    }),
    new Paragraph({
      alignment: AlignmentType.RIGHT,
      spacing: { after: 240 },
      children: [new TextRun({ text: emp.designation || '[Designation]', size: 24 })],
    })
  );

  // Enclosures
  if (template.enclosures.length > 0) {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: 'Enclosures:', bold: true, underline: {}, size: 22 })],
      })
    );
    template.enclosures.forEach((enc, i) => {
      children.push(
        new Paragraph({
          indent: { left: 360 },
          children: [new TextRun({ text: `${i + 1}. ${enc}`, size: 22 })],
        })
      );
    });
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 }, // Standard ISO A4 in twips
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }, // 1 inch margins
          },
        },
        children,
      },
    ],
  });

  return await Packer.toBlob(doc);
}

import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from 'docx';
import { PGDCA_MODULES } from '@/data/pgdcaCourseData';
import type { Language } from '@/context/LanguageContext';

export async function downloadPgdcaHandbookDocx(lang: Language) {
  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: 'PGDCA & TGPSC PC-162 SELF-TRAINING HANDBOOK',
          bold: true,
          size: 30,
          color: '047857',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text:
            lang === 'te'
              ? 'తెలంగాణ (TG) ప్రభుత్వ ఉద్యోగుల కోసం ఉచిత 6-మాడ్యూల్ కంప్యూటర్ కోర్సు పుస్తకం'
              : 'Free 6-Module Office Automation Course for Telangana (TG) Govt Employees',
          size: 22,
          color: '334155',
        }),
      ],
    }),
    new Paragraph({
      border: { bottom: { color: 'CBD5E1', space: 4, style: BorderStyle.SINGLE, size: 6 } },
      spacing: { after: 160 },
    }),
  ];

  for (const mod of PGDCA_MODULES) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 160, after: 60 },
        children: [
          new TextRun({
            text: `Module ${mod.number}: ${lang === 'te' ? mod.titleTe : mod.titleEn} (~${mod.durationHrs} hrs)`,
            bold: true,
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: lang === 'te' ? mod.summaryTe : mod.summaryEn, italics: true })],
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { after: 40 },
        children: [new TextRun({ text: lang === 'te' ? 'పాఠ్యాంశాలు:' : 'Lessons:' })],
      }),
      ...(lang === 'te' ? mod.lessonsTe : mod.lessonsEn).map(
        (l) =>
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 30 },
            children: [new TextRun({ text: l, size: 20 })],
          })
      ),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 80, after: 40 },
        children: [new TextRun({ text: lang === 'te' ? 'ప్రాక్టికల్ ల్యాబ్:' : 'Lab Exercise:' })],
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: lang === 'te' ? mod.labTaskTe : mod.labTaskEn, size: 20 })],
      }),
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 60, after: 30 },
        children: [new TextRun({ text: lang === 'te' ? 'ముఖ్య షార్ట్‌కట్స్:' : 'Key Shortcuts:' })],
      }),
      ...mod.shortcuts.map(
        (sc) =>
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 20 },
            children: [
              new TextRun({ text: `${sc.keys}: `, bold: true, size: 19 }),
              new TextRun({ text: lang === 'te' ? sc.actionTe : sc.actionEn, size: 19 }),
            ],
          })
      )
    );
  }

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'TG_PGDCA_PC162_Self_Training_Handbook.docx';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

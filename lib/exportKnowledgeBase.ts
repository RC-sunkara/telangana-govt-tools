import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
} from 'docx';
import * as XLSX from 'xlsx';
import {
  TG_EMPLOYEE_BOOKS,
  TGPSC_DEPARTMENTAL_TESTS,
  type TgEmployeeBook,
  type TgpscDeptTest,
} from '@/data/tgKnowledgeBaseData';
import type { Language } from '@/context/LanguageContext';

function triggerDownload(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function makeDivider() {
  return new Paragraph({
    border: {
      bottom: { color: 'CBD5E1', space: 4, style: BorderStyle.SINGLE, size: 6 },
    },
    spacing: { after: 140 },
  });
}

function makeFooterNote(lang: Language) {
  return new Paragraph({
    spacing: { before: 240 },
    children: [
      new TextRun({
        text:
          lang === 'te'
            ? 'గమనిక: ఇది నేర్చుకోవడానికి, రివిజన్ కోసం తయారుచేసిన సంక్షిప్త స్టడీ గైడ్ మాత్రమే. "With Books" పరీక్షలకు ఎల్లప్పుడూ అధికారిక బేర్ యాక్ట్‌లు మాత్రమే తీసుకెళ్లండి. అధికారిక సైట్లు: tgpsc.gov.in | treasury.telangana.gov.in | finance.telangana.gov.in'
            : 'Note: Compiled quick-study guide for learning & revision. For "With Books" exam halls, always carry official unedited bare acts/manuals. Official portals: tgpsc.gov.in | treasury.telangana.gov.in | finance.telangana.gov.in',
        italics: true,
        size: 18,
        color: '475569',
      }),
    ],
  });
}

export async function downloadBookStudyGuideDocx(book: TgEmployeeBook, lang: Language) {
  const title = lang === 'te' ? book.titleTe : book.titleEn;
  const summary = lang === 'te' ? book.summaryTe : book.summaryEn;
  const chapters = lang === 'te' ? book.keyChaptersTe : book.keyChaptersEn;
  const tip = lang === 'te' ? book.examTipsTe : book.examTipsEn;

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'TG GOVT EMPLOYEES KNOWLEDGE BASE — QUICK STUDY HANDBOOK',
                bold: true,
                size: 20,
                color: '047857',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 120, after: 80 },
            children: [new TextRun({ text: `${book.code}: ${title}`, bold: true })],
          }),
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({ text: 'Citation / Edition: ', bold: true }),
              new TextRun({ text: book.citation }),
            ],
          }),
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({ text: 'Used in TGPSC Tests: ', bold: true }),
              new TextRun({ text: book.usedInTests.join(', ') }),
            ],
          }),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({ text: 'Official Source Portal: ', bold: true }),
              new TextRun({ text: book.officialSourceText }),
            ],
          }),
          makeDivider(),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            spacing: { after: 80 },
            children: [new TextRun({ text: lang === 'te' ? 'సంక్షిప్త వివరణ' : 'Overview' })],
          }),
          new Paragraph({ spacing: { after: 140 }, children: [new TextRun({ text: summary })] }),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            spacing: { after: 80 },
            children: [
              new TextRun({
                text:
                  lang === 'te'
                    ? 'ముఖ్యమైన చాప్టర్లు / రూల్స్'
                    : 'Key Rules, Sections & Chapters',
              }),
            ],
          }),
          ...chapters.map(
            (line) =>
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 60 },
                children: [new TextRun({ text: line })],
              })
          ),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            spacing: { before: 160, after: 80 },
            children: [
              new TextRun({
                text: lang === 'te' ? 'పరీక్ష & ఆఫీస్ చిట్కా' : 'Exam & Desk Tip',
              }),
            ],
          }),
          new Paragraph({ children: [new TextRun({ text: tip, bold: true, color: '0F172A' })] }),
          makeFooterNote(lang),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `TG_${book.id}_Study_Guide.docx`);
}

export async function downloadDeptTestSyllabusDocx(test: TgpscDeptTest, lang: Language) {
  const name = lang === 'te' ? test.nameTe : test.nameEn;
  const books = lang === 'te' ? test.allowedBooksTe : test.allowedBooksEn;
  const focus = lang === 'te' ? test.keyFocusTe : test.keyFocusEn;
  const applicable = lang === 'te' ? test.applicableToTe : test.applicableToEn;

  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'TGPSC DEPARTMENTAL TEST — SYLLABUS & ALLOWED BOOKS SHEET',
                bold: true,
                size: 20,
                color: '047857',
              }),
            ],
          }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            spacing: { before: 120, after: 80 },
            children: [new TextRun({ text: name, bold: true })],
          }),
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({ text: 'Paper Code(s): ', bold: true }),
              new TextRun({ text: test.paperCodes }),
            ],
          }),
          new Paragraph({
            spacing: { after: 60 },
            children: [
              new TextRun({ text: 'Exam Mode: ', bold: true }),
              new TextRun({
                text: `${test.withBooks ? 'WITH BOOKS' : 'WITHOUT BOOKS'} — ${test.pattern}`,
              }),
            ],
          }),
          new Paragraph({
            spacing: { after: 120 },
            children: [
              new TextRun({ text: 'Applicable To: ', bold: true }),
              new TextRun({ text: applicable }),
            ],
          }),
          makeDivider(),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: lang === 'te' ? 'ప్రధాన ఉద్దేశం' : 'Exam Focus',
              }),
            ],
          }),
          new Paragraph({ spacing: { after: 140 }, children: [new TextRun({ text: focus })] }),
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: test.withBooks
                  ? lang === 'te'
                    ? 'అనుమతించే పుస్తకాలు (Bare Acts Only)'
                    : 'Allowed Reference Books (Bare Acts Only)'
                  : lang === 'te'
                  ? 'సిలబస్ వివరాలు (పుస్తకాలు అనుమతించరు)'
                  : 'Syllabus Scope (No Books Allowed)',
              }),
            ],
          }),
          ...books.map(
            (b) =>
              new Paragraph({
                bullet: { level: 0 },
                spacing: { after: 60 },
                children: [new TextRun({ text: b })],
              })
          ),
          new Paragraph({
            spacing: { before: 160 },
            children: [
              new TextRun({
                text: 'Exam Hall Rule: ',
                bold: true,
                color: 'B45309',
              }),
              new TextRun({
                text: 'Only unedited bare Acts, Codes, and official Manuals are allowed in WITH BOOKS papers. Handwritten notes, solved guides, or loose commentaries are strictly barred.',
              }),
            ],
          }),
          makeFooterNote(lang),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `TGPSC_${test.id}_Syllabus.docx`);
}

export async function downloadCompleteHandbookDocx(lang: Language) {
  const children: Paragraph[] = [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: 'TELANGANA (TG) GOVT EMPLOYEES',
          bold: true,
          size: 32,
          color: '0F172A',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: 'Complete Service Books & TGPSC Departmental Tests Master Handbook',
          bold: true,
          size: 24,
          color: '047857',
        }),
      ],
    }),
    makeDivider(),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 100, after: 100 },
      children: [
        new TextRun({
          text:
            lang === 'te'
              ? 'భాగం 1: 16 ముఖ్య ప్రభుత్వ సర్వీస్ పుస్తకాలు & రూల్స్'
              : 'Part 1: 16 Essential TG Service Books, Codes & Manuals',
        }),
      ],
    }),
  ];

  for (const book of TG_EMPLOYEE_BOOKS) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 140, after: 40 },
        children: [
          new TextRun({
            text: `${book.code} — ${lang === 'te' ? book.titleTe : book.titleEn}`,
            bold: true,
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 40 },
        children: [
          new TextRun({ text: `${book.citation} | Tests: ${book.usedInTests.join(', ')}`, italics: true, color: '475569' }),
        ],
      }),
      new Paragraph({
        spacing: { after: 60 },
        children: [new TextRun({ text: lang === 'te' ? book.summaryTe : book.summaryEn })],
      })
    );
    const points = lang === 'te' ? book.keyChaptersTe : book.keyChaptersEn;
    for (const pt of points) {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 30 },
          children: [new TextRun({ text: pt, size: 20 })],
        })
      );
    }
  }

  children.push(
    makeDivider(),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 120, after: 100 },
      children: [
        new TextRun({
          text:
            lang === 'te'
              ? 'భాగం 2: TGPSC డిపార్ట్‌మెంటల్ టెస్టుల జాబితా (PC-001 – PC-162)'
              : 'Part 2: TGPSC Departmental Tests Directory (PC-001 – PC-162)',
        }),
      ],
    })
  );

  for (const test of TGPSC_DEPARTMENTAL_TESTS) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 120, after: 30 },
        children: [
          new TextRun({
            text: `${lang === 'te' ? test.nameTe : test.nameEn} (${test.paperCodes})`,
            bold: true,
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 30 },
        children: [
          new TextRun({
            text: `${test.withBooks ? 'WITH BOOKS' : 'WITHOUT BOOKS'} | ${test.pattern} | ${lang === 'te' ? test.applicableToTe : test.applicableToEn}`,
            italics: true,
            color: '047857',
          }),
        ],
      }),
      new Paragraph({
        spacing: { after: 40 },
        children: [new TextRun({ text: (lang === 'te' ? test.allowedBooksTe : test.allowedBooksEn).join(' • '), size: 20 })],
      })
    );
  }

  children.push(makeFooterNote(lang));

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, 'TG_Govt_Employees_Complete_Knowledge_Handbook.docx');
}

export function downloadFullKnowledgeBaseExcel(lang: Language) {
  const wb = XLSX.utils.book_new();

  const booksSheetData = TG_EMPLOYEE_BOOKS.map((b) => ({
    Code: b.code,
    Category: b.category,
    Title: lang === 'te' ? b.titleTe : b.titleEn,
    Citation: b.citation,
    'Used In Tests': b.usedInTests.join(', '),
    Summary: lang === 'te' ? b.summaryTe : b.summaryEn,
    'Official Source Portal': b.officialSourceText,
    'Exam Tip': lang === 'te' ? b.examTipsTe : b.examTipsEn,
  }));
  const booksSheet = XLSX.utils.json_to_sheet(booksSheetData);
  booksSheet['!cols'] = [
    { wch: 10 },
    { wch: 18 },
    { wch: 40 },
    { wch: 32 },
    { wch: 24 },
    { wch: 52 },
    { wch: 32 },
    { wch: 40 },
  ];
  XLSX.utils.book_append_sheet(wb, booksSheet, 'TG Service Books');

  const testsSheetData = TGPSC_DEPARTMENTAL_TESTS.map((t) => ({
    'Paper Codes': t.paperCodes,
    'Test Name': lang === 'te' ? t.nameTe : t.nameEn,
    Mode: t.withBooks ? 'WITH BOOKS' : 'WITHOUT BOOKS',
    Pattern: t.pattern,
    'Applicable To': lang === 'te' ? t.applicableToTe : t.applicableToEn,
    'Allowed Books / Syllabus': (lang === 'te' ? t.allowedBooksTe : t.allowedBooksEn).join('; '),
    'Key Focus': lang === 'te' ? t.keyFocusTe : t.keyFocusEn,
  }));
  const testsSheet = XLSX.utils.json_to_sheet(testsSheetData);
  testsSheet['!cols'] = [
    { wch: 22 },
    { wch: 42 },
    { wch: 16 },
    { wch: 28 },
    { wch: 30 },
    { wch: 60 },
    { wch: 45 },
  ];
  XLSX.utils.book_append_sheet(wb, testsSheet, 'TGPSC Dept Tests');

  const wbout = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([wbout], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  triggerDownload(blob, 'TG_Govt_Books_and_TGPSC_Tests_Catalog.xlsx');
}

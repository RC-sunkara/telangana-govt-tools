export interface PgdcaShortcut {
  keys: string;
  actionEn: string;
  actionTe: string;
}

export interface PgdcaModule {
  id: string;
  number: string;
  durationHrs: number;
  imagePath: string;
  imageCaptionEn: string;
  imageCaptionTe: string;
  titleEn: string;
  titleTe: string;
  summaryEn: string;
  summaryTe: string;
  lessonsEn: string[];
  lessonsTe: string[];
  labTaskEn: string;
  labTaskTe: string;
  shortcuts: PgdcaShortcut[];
  quiz: {
    questionEn: string;
    questionTe: string;
    optionsEn: string[];
    optionsTe: string[];
    correctIndex: number;
    explanationEn: string;
    explanationTe: string;
  };
}

export const PGDCA_MODULES: PgdcaModule[] = [
  {
    id: 'm1-fundamentals',
    number: '01',
    durationHrs: 4,
    imagePath: '/images/pgdca/m1-fundamentals.jpg',
    imageCaptionEn: 'Visual Guide: Hardware Core (CPU/RAM/SSD), Folder Tree & Unicode Safe Text',
    imageCaptionTe: 'బొమ్మ వివరణ: CPU/RAM/SSD, ఫోల్డర్ క్రమం & తెలుగు యూనికోడ్ ఫైళ్ల భద్రత',
    titleEn: 'Computer Fundamentals, Windows & File Hygiene',
    titleTe: 'కంప్యూటర్ బేసిక్స్, Windows & ఫైళ్ల భద్రత',
    summaryEn:
      'Hardware vs software, RAM/Storage, organizing office folders by year/subject, safe USB & PDF handling for PC-162 basics.',
    summaryTe:
      'హార్డ్‌వేర్, సాఫ్ట్‌వేర్, RAM/స్టోరేజ్, సంవత్సరం/సబ్జెక్ట్ వారీగా ఆఫీస్ ఫోల్డర్ల నిర్వహణ & పెన్‌డ్రైవ్/PDF భద్రతా నియమాలు.',
    lessonsEn: [
      'CPU, RAM (temporary work memory) vs. SSD/HDD (permanent storage)',
      'Clean office folder structure: Year → Section → FileNo_Subject.pdf',
      'Difference between DOCX (editable draft), XLSX (formulas), and PDF (final locked copy)',
      'Backup rule: 2 copies (office PC + approved offline drive) to avoid data loss',
      'Unicode vs legacy fonts: always prefer Noto Sans Telugu / Gautami for Telugu govt docs',
    ],
    lessonsTe: [
      'CPU, RAM (తాత్కాలిక మెమొరీ) మరియు SSD/HDD (శాశ్వత స్టోరేజ్) మధ్య తేడా',
      'ఫోల్డర్ క్రమం: సంవత్సరం → సెక్షన్ → FileNo_Subject.pdf',
      'DOCX (ఎడిట్ చేసే ఫైల్), XLSX (ఫార్ములా షీట్), PDF (చివరి ఫైనల్ కాపీ) తేడాలు',
      'డేటా పోకుండా 2 కాపీలు బ్యాకప్ ఉంచుకోండి',
      'తెలుగు టైపింగ్‌కు ఎప్పుడూ యూనికోడ్ (Noto Sans Telugu / Gautami) వాడండి',
    ],
    labTaskEn:
      'Create a folder named "TG_Office_2026" with subfolders "Salary_Bills", "GOs", "Letters", and "Reports", and save one sample file using YYYY-MM-DD naming.',
    labTaskTe:
      '"TG_Office_2026" ఫోల్డర్ క్రియేట్ చేసి, అందులో "Salary_Bills", "GOs", "Letters", "Reports" సబ్-ఫోల్డర్లు తయారు చేయండి.',
    shortcuts: [
      { keys: 'Win + E', actionEn: 'Open File Explorer', actionTe: 'ఫైల్ ఎక్స్‌ప్లోరర్ తెరవండి' },
      { keys: 'Win + Shift + S', actionEn: 'Take partial screenshot', actionTe: 'స్క్రీన్‌షాట్ తీసుకోండి' },
      { keys: 'Ctrl + Shift + N', actionEn: 'Create new folder', actionTe: 'కొత్త ఫోల్డర్' },
      { keys: 'Win + L', actionEn: 'Lock PC when leaving desk', actionTe: 'సీటు నుండి లేచేటప్పుడు PC లాక్' },
    ],
    quiz: {
      questionEn: 'Which file format is best for sharing a final signed circular so its layout never shifts on another computer?',
      questionTe: 'వేరే కంప్యూటర్‌లో ఫార్మాట్ మారకుండా తుది సర్క్యులర్ పంపడానికి ఏ ఫైల్ ఫార్మాట్ బెస్ట్?',
      optionsEn: ['.docx', '.xlsx', '.pdf', '.txt'],
      optionsTe: ['.docx', '.xlsx', '.pdf', '.txt'],
      correctIndex: 2,
      explanationEn: 'PDF locks fonts, tables, margins, and signatures so the page looks identical on every device.',
      explanationTe: 'PDF వల్ల ఫాంట్లు, టేబుల్స్, మార్జిన్లు ఏ డివైస్‌లోనైనా ఒకేలా కనిపిస్తాయి.',
    },
  },
  {
    id: 'm2-word',
    number: '02',
    durationHrs: 6,
    imagePath: '/images/pgdca/m2-word.jpg',
    imageCaptionEn: 'Visual Guide: Standard A4 Govt Letter Layout & Excel-to-Word Mail Merge',
    imageCaptionTe: 'బొమ్మ వివరణ: A4 ప్రభుత్వ లెటర్ ఫార్మాట్ & Excel నుండి Mail Merge విధానం',
    titleEn: 'MS Word & Official Govt Drafting',
    titleTe: 'MS Word & అధికారిక లెటర్ డ్రాఫ్టింగ్',
    summaryEn:
      'ISO A4 page setup, official margins, tables, headers/footers, page numbers, Track Changes, and Mail Merge for bulk notices.',
    summaryTe:
      'A4 పేజీ సెటప్, 1-ఇంచ్ మార్జిన్లు, టేబుల్స్, పేజీ నంబర్లు, హెడర్/ఫూటర్ & ఒకేసారి ఎక్కువ నోటీసులకు Mail Merge.',
    lessonsEn: [
      'Always set Layout → Size → A4 and Margins → Normal (1 inch) before typing',
      'Use Heading Styles (H1/H2) instead of manual bolding for automatic Table of Contents',
      'Tables: Repeat Header Rows for multi-page annexures & employee lists',
      'Mail Merge: connect one Excel list to Word to print 50 personalized memos in seconds',
      'Keep line spacing at 1.15–1.5 and Font size 11–12pt (Times/Calibri/Noto Sans Telugu)',
    ],
    lessonsTe: [
      'టైప్ చేసే ముందే Layout → Size → A4 & 1-ఇంచ్ మార్జిన్ సెట్ చేయండి',
      'అనుబంధ పట్టికలు (Annexures) పేజీలు దాటితే Repeat Header Row ఆన్ చేయండి',
      'Mail Merge తో Excel లిస్టు నుండి ఒకేసారి 50 మందికి మెమోలు తయారు చేయొచ్చు',
      'స్పష్టమైన ప్రింట్ కోసం లైన్ స్పేసింగ్ 1.15–1.5, ఫాంట్ 11–12pt పెట్టండి',
      'ఫైనల్ సేవ్ చేసేటప్పుడు Word తో పాటు PDF గా కూడా ఎక్స్‌పోర్ట్ చేయండి',
    ],
    labTaskEn:
      'Format a 1-page A4 Sanction Proceeding with right-aligned Place/Date, From/To table, Sub/Ref lines, bold order number, and footer page numbers ("Page X of Y").',
    labTaskTe:
      'కుడివైపు తేదీ/స్థలం, From/To, Sub/Ref & కింద పేజీ నంబర్లతో 1 పేజీ A4 శాంక్షన్ ప్రొసీడింగ్ తయారు చేయండి.',
    shortcuts: [
      { keys: 'Ctrl + E / J', actionEn: 'Center / Justify paragraph', actionTe: 'మధ్యలో / సమానంగా సర్దుబాటు' },
      { keys: 'Ctrl + Enter', actionEn: 'Insert clean page break', actionTe: 'కొత్త పేజీ బ్రేక్' },
      { keys: 'Ctrl + H', actionEn: 'Find and Replace text', actionTe: 'పదాన్ని వెతికి మార్చడం' },
      { keys: 'Ctrl + P', actionEn: 'Print preview & print', actionTe: 'ప్రింట్ ప్రివ్యూ' },
    ],
    quiz: {
      questionEn: 'Which MS Word feature generates 100 individual increment notices from one Excel employee list automatically?',
      questionTe: 'ఒకే Excel లిస్టు నుండి 100 మందికి వేర్వేరు ఇంక్రిమెంట్ నోటీసులు చేసే MS Word ఫీచర్ ఏది?',
      optionsEn: ['Track Changes', 'Mail Merge', 'WordArt', 'Drop Cap'],
      optionsTe: ['Track Changes', 'Mail Merge', 'WordArt', 'Drop Cap'],
      correctIndex: 1,
      explanationEn: 'Mail Merge links a Word template to an Excel data source to produce personalized letters/memos in one click.',
      explanationTe: 'Mail Merge ద్వారా Word టెంప్లేట్‌ను Excel షీట్‌కు కలిపి వందల లెటర్లు ఒక్కసారిగా ప్రింట్ చేయొచ్చు.',
    },
  },
  {
    id: 'm3-excel',
    number: '03',
    durationHrs: 8,
    imagePath: '/images/pgdca/m3-excel.jpg',
    imageCaptionEn: 'Visual Guide: SUM/IF/VLOOKUP Formulas, Filters, Charts & Landscape A4 Print',
    imageCaptionTe: 'బొమ్మ వివరణ: SUM/IF/VLOOKUP ఫార్ములాలు, ఫిల్టర్లు, చార్ట్ & ప్రింట్ సెటప్',
    titleEn: 'MS Excel Formulas for Accounts & DDOs',
    titleTe: 'MS Excel ఫార్ములాలు (అకౌంట్స్ & DDOల కోసం)',
    summaryEn:
      'Essential spreadsheet skills for Salary/DA Arrear sheets, IF conditions, VLOOKUP/XLOOKUP, conditional formatting, Pivot Tables & clean A4 printing.',
    summaryTe:
      'జీతం/DA బకాయి షీట్ల కోసం SUM, IF, VLOOKUP, కండిషనల్ ఫార్మాటింగ్, Pivot టేబుల్స్ & ఒక్క పేజీలో నీట్‌గా ప్రింట్ తీయడం.',
    lessonsEn: [
      'Core formulas: =SUM(), =AVERAGE(), =ROUND(), =COUNT(), =COUNTA()',
      'Smart logic: =IF(EL>=286,"Alert","OK") for leave threshold checks',
      'Lookups: =VLOOKUP(ID, Table, Col, FALSE) to match employee names/IFSC across sheets',
      'Freeze Panes + AutoFilter so header rows stay visible while scrolling big rolls',
      'Print Setup: Landscape + Fit All Columns on One Page to avoid split tables',
    ],
    lessonsTe: [
      'ముఖ్య ఫార్ములాలు: =SUM(), =AVERAGE(), =ROUND(), =COUNT()',
      'స్మార్ట్ చెక్: =IF(EL>=286,"Alert","OK") తో లీవ్ అలర్ట్ కనిపిస్తుంది',
      'VLOOKUP ద్వారా రెండు షీట్ల మధ్య పేర్లు, IFSC కోడ్‌లను సులువుగా మ్యాచ్ చేయొచ్చు',
      'Freeze Panes & Filter పెడితే పెద్ద లిస్టుల్లో హెడ్డింగ్ ఎప్పుడూ కనిపిస్తుంది',
      'ప్రింట్ చేసేటప్పుడు Landscape + "Fit All Columns on One Page" పెట్టండి',
    ],
    labTaskEn:
      'Build a 5-row sample DA Arrear Sheet with columns: Basic Pay, Old DA %, New DA %, Monthly Diff (=ROUND(Basic*(New-Old)/100,0)), Months, Total Arrear, and Grand Total (=SUM).',
    labTaskTe:
      '5 రోస్‌తో DA బకాయి షీట్ (Basic, Old DA%, New DA%, Diff, Months, Total, SUM) ఫార్ములాలతో తయారు చేయండి.',
    shortcuts: [
      { keys: 'Alt + =', actionEn: 'AutoSum selected numbers', actionTe: 'ఆటోమేటిక్ మొత్తం (AutoSum)' },
      { keys: 'Ctrl + Shift + L', actionEn: 'Toggle AutoFilter arrows', actionTe: 'ఫిల్టర్ ఆన్ / ఆఫ్' },
      { keys: 'F4', actionEn: 'Lock cell ref ($A$1) in formula', actionTe: 'సెల్ అడ్రస్ లాక్ ($A$1)' },
      { keys: 'Ctrl + ;', actionEn: 'Insert today’s date', actionTe: 'ఈరోజు తేదీ వేయండి' },
    ],
    quiz: {
      questionEn: 'Which Excel formula checks if an employee’s EL balance in cell B2 is at least 286 days?',
      questionTe: 'B2 సెల్‌లో ఉన్న EL బ్యాలెన్స్ 286 లేదా అంతకంటే ఎక్కువ ఉందో చూడటానికి సరైన Excel ఫార్ములా ఏది?',
      optionsEn: [
        '=SUM(B2,286)',
        '=IF(B2>=286,"Alert","OK")',
        '=COUNT(B2)',
        '=AVERAGE(B2:286)',
      ],
      optionsTe: [
        '=SUM(B2,286)',
        '=IF(B2>=286,"Alert","OK")',
        '=COUNT(B2)',
        '=AVERAGE(B2:286)',
      ],
      correctIndex: 1,
      explanationEn: 'The IF function tests the condition B2>=286 and prints "Alert" when true or "OK" when false.',
      explanationTe: 'IF ఫార్ములా కండిషన్ చెక్ చేసి "Alert" లేదా "OK" చూపిస్తుంది.',
    },
  },
  {
    id: 'm4-ppt',
    number: '04',
    durationHrs: 4,
    imagePath: '/images/pgdca/m4-ppt.svg',
    imageCaptionEn: 'Visual Guide: Slide Master, 6×6 Rule, SmartArt Flow & Presenter View (Alt+F5)',
    imageCaptionTe: 'బొమ్మ వివరణ: Slide Master, 6×6 రూల్, ఫ్లోచార్ట్ & ప్రెజెంటర్ వ్యూ',
    titleEn: 'MS PowerPoint & Official Review Decks',
    titleTe: 'MS PowerPoint & మీటింగ్ ప్రెజెంటేషన్‌లు',
    summaryEn:
      'Build clean department review slides, District Collectorate briefings, SmartArt process diagrams & readable charts.',
    summaryTe:
      'కలెక్టర్ రివ్యూలు, డిపార్ట్‌మెంట్ మీటింగ్‌ల కోసం క్లీన్ స్లైడ్లు, ఫ్లో-డయాగ్రమ్‌లు & సులువుగా అర్థమయ్యే చార్టులు.',
    lessonsEn: [
      'Follow the 6×6 Rule: concise bullets, big fonts (24pt+ body, 32pt+ title)',
      'Use Slide Master once to keep header logo, colors & footer consistent across all slides',
      'Turn boring bullet lists into SmartArt workflows or clean Bar/Column charts',
      'Use Presenter View (Alt+F5) so speaker notes appear only on your laptop screen',
    ],
    lessonsTe: [
      'ప్రతి స్లైడ్‌లో తక్కువ మాటలు, పెద్ద ఫాంట్ (24pt+) పెట్టండి — దూరం నుండి బాగా కనిపిస్తుంది',
      'Slide Master తో అన్ని స్లైడ్లలో ఒకే లోగో, ఫాంట్ & కలర్స్ ఉంచండి',
      'పట్టికల కంటే SmartArt ఫ్లోచార్ట్ లేదా బార్ చార్ట్ వేస్తే అధికారులు వెంటనే అర్థం చేసుకుంటారు',
      'Alt+F5 వాడితే ప్రెజెంటర్ నోట్స్ మీ స్క్రీన్‌పై మాత్రమే కనిపిస్తాయి',
    ],
    labTaskEn:
      'Create a 5-slide District Review deck: Title → Monthly Progress Table → Chart → Key Bottlenecks → Action Plan with deadlines.',
    labTaskTe:
      '5 స్లైడ్‌లతో ఒక రివ్యూ డెక్: టైటిల్ → ప్రోగ్రెస్ టేబుల్ → చార్ట్ → సమస్యలు → యాక్షన్ ప్లాన్.',
    shortcuts: [
      { keys: 'Ctrl + M', actionEn: 'Insert new slide', actionTe: 'కొత్త స్లైడ్' },
      { keys: 'F5 / Shift + F5', actionEn: 'Start slideshow (all / current)', actionTe: 'స్లైడ్‌షో ప్రారంభం' },
      { keys: 'Ctrl + D', actionEn: 'Duplicate selected object/slide', actionTe: 'డూప్లికేట్ చేయండి' },
      { keys: 'B / W (in show)', actionEn: 'Pause with black / white screen', actionTe: 'స్క్రీన్ తాత్కాలికంగా ఆపండి' },
    ],
    quiz: {
      questionEn: 'Which PowerPoint feature keeps fonts, logo position, and footer identical on every slide automatically?',
      questionTe: 'అన్ని స్లైడ్లలో ఒకే ఫాంట్, లోగో, ఫూటర్ ఆటోమేటిక్‌గా ఉండటానికి ఏ ఫీచర్ వాడాలి?',
      optionsEn: ['Animations', 'Slide Master', 'WordArt', 'Smart Lookup'],
      optionsTe: ['Animations', 'Slide Master', 'WordArt', 'Smart Lookup'],
      correctIndex: 1,
      explanationEn: 'Editing the Slide Master updates layout, typography, colors, and logo across the entire deck consistently.',
      explanationTe: 'Slide Master మార్చితే మొత్తం ప్రెజెంటేషన్‌లోని అన్ని స్లైడ్ల డిజైన్ ఒకేసారి అప్‌డేట్ అవుతుంది.',
    },
  },
  {
    id: 'm5-dbms',
    number: '05',
    durationHrs: 6,
    imagePath: '/images/pgdca/m5-dbms.jpg',
    imageCaptionEn: 'Visual Guide: Connected Employees & Bills Tables, Primary Key, SQL & e-Sign PDF',
    imageCaptionTe: 'బొమ్మ వివరణ: Employees & Bills టేబుల్స్, Primary Key, SQL & డిజిటల్ సంతకం',
    titleEn: 'DBMS Basics, SQL & E-Office Digital Skills',
    titleTe: 'DBMS, SQL బేసిక్స్ & e-Office స్కిల్స్',
    summaryEn:
      'PGDCA core concepts: Tables, Primary/Foreign Keys, basic SQL SELECT/WHERE queries, digital signatures (e-Sign) & PDF compression.',
    summaryTe:
      'టేబుల్స్, Primary/Foreign Keys, సాధారణ SQL క్వెరీలు (SELECT / WHERE), డిజిటల్ సంతకాలు (e-Sign) & PDF సైజ్ తగ్గించడం.',
    lessonsEn: [
      'Database hierarchy: Database → Table → Record (Row) → Field (Column)',
      'Primary Key uniquely identifies each record (e.g., EmpCode, BillID, WorkID)',
      'Basic SQL: SELECT Name, Dept FROM Staff WHERE Status = "Active";',
      'IFMIS & e-Office PDF rule: scan at 150–200 DPI grayscale to stay under upload limits',
      'Digital Signature (DSC / Aadhaar e-Sign): ensures authenticity & tamper-evidence',
    ],
    lessonsTe: [
      'డేటాబేస్ క్రమం: డేటాబేస్ → టేబుల్ → రో (రికార్డ్) → కాలమ్ (ఫీల్డ్)',
      'ప్రతి రికార్డుకు ప్రత్యేక ID = Primary Key (ఉదా: BillID, WorkID)',
      'సాధారణ SQL: SELECT Name, Dept FROM Staff WHERE Status = "Active";',
      'IFMIS అప్‌లోడ్ కోసం PDFలను 150–200 DPI బ్లాక్-అండ్-వైట్‌లో స్కాన్ చేస్తే సైజ్ తక్కువ ఉంటుంది',
      'డిజిటల్ సంతకం (e-Sign) డాక్యుమెంట్ నిజమైనదని, మార్పులు చేయలేదని నిర్ధారిస్తుంది',
    ],
    labTaskEn:
      'Design a simple 2-table schema on paper or Excel: "Employees" (EmpCode PK, Name, Cadre) linked to "Bills" (BillID PK, EmpCode FK, Month, Amount).',
    labTaskTe:
      'Excel/కాగితంపై 2 టేబుల్స్ ("Employees" మరియు "Bills") వేసి Primary Key / Foreign Key తో లింక్ చేయండి.',
    shortcuts: [
      { keys: 'Ctrl + K', actionEn: 'Insert/edit link or bookmark', actionTe: 'లింక్/బుక్‌మార్క్' },
      { keys: 'F2', actionEn: 'Rename selected file or edit cell', actionTe: 'పేరు మార్చండి / ఎడిట్' },
      { keys: 'Ctrl + Z / Y', actionEn: 'Undo / Redo action', actionTe: 'వెనక్కి / మళ్ళీ చేయండి' },
      { keys: 'Ctrl + S', actionEn: 'Save frequently (every 2 mins)', actionTe: 'తరచుగా సేవ్ చేయండి' },
    ],
    quiz: {
      questionEn: 'In a relational database, what guarantees that each employee record has a unique identifier with no duplicates?',
      questionTe: 'డేటాబేస్‌లో ప్రతి ఉద్యోగికి డూప్లికేట్ లేని ప్రత్యేక గుర్తింపు ఇచ్చే కీ ఏది?',
      optionsEn: ['Font Style', 'Primary Key', 'Header Row', 'Margin'],
      optionsTe: ['Font Style', 'Primary Key', 'Header Row', 'Margin'],
      correctIndex: 1,
      explanationEn: 'A Primary Key must be unique and NOT NULL for every row inside a database table.',
      explanationTe: 'Primary Key ఎప్పుడూ యూనిక్‌గా (ఒక్కటే) ఉండాలి, ఖాళీగా ఉండకూడదు.',
    },
  },
  {
    id: 'm6-cyber-pc162',
    number: '06',
    durationHrs: 4,
    imagePath: '/images/pgdca/m6-cyber.svg',
    imageCaptionEn: 'Visual Guide: .gov.in Safety Check, OTP Scam Alert, Strong Passwords & BCC Email',
    imageCaptionTe: 'బొమ్మ వివరణ: .gov.in తనిఖీ, OTP జాగ్రత్త, బలమైన పాస్‌వర్డ్ & BCC ఈమెయిల్',
    titleEn: 'Internet, Cyber Security & PC-162 Exam Prep',
    titleTe: 'ఇంటర్నెట్, సైబర్ భద్రత & PC-162 పరీక్ష గైడ్',
    summaryEn:
      'Safe govt email usage, spotting OTP/phishing scams, strong password habits, and a practical PC-162 Office Automation checklist.',
    summaryTe:
      'సురక్షిత ప్రభుత్వ ఈమెయిల్, OTP/ఫిషింగ్ మోసాలను గుర్తించడం, బలమైన పాస్‌వర్డ్‌లు & TGPSC PC-162 ప్రాక్టికల్ చెక్‌లిస్ట్.',
    lessonsEn: [
      'Never share IFMIS passwords, DSC PINs, or Aadhaar e-Sign OTPs over phone/WhatsApp',
      'Spot phishing: check exact domain ending in ".gov.in" or ".nic.in" before entering credentials',
      'Email etiquette: clear Subject, brief body, attach PDF, use BCC for bulk staff circulars',
      'Strong password tip: 12+ characters with Uppercase, lowercase, numbers & symbol',
      'PC-162 Practice: combine Word letter + Excel SUM/IF table + PPT 3-slide deck in 30 mins',
    ],
    lessonsTe: [
      'ఫోన్ లేదా WhatsApp లో IFMIS పాస్‌వర్డ్, DSC PIN లేదా OTP ఎవరికీ చెప్పకండి',
      'లాగిన్ అయ్యే ముందు వెబ్‌సైట్ చివర ".gov.in" లేదా ".nic.in" ఉందో లేదో చూడండి',
      'ఎక్కువ మందికి మెయిల్ పంపేటప్పుడు వ్యక్తిగత ఈమెయిళ్లు దాచడానికి BCC వాడండి',
      'బలమైన పాస్‌వర్డ్: కనీసం 12 అక్షరాలు, పెద్ద/చిన్న అక్షరాలు, అంకెలు, గుర్తులు కలపండి',
      'PC-162 ప్రాక్టీస్: 30 నిమిషాల్లో Word లెటర్ + Excel షీట్ + 3-స్లైడ్ PPT చేసి చూడండి',
    ],
    labTaskEn:
      'Complete a 30-min PC-162 simulation: (1) Draft an A4 Leave Memo in Word, (2) Compute totals with SUM/IF in Excel, (3) Present the summary in 3 clean PowerPoint slides.',
    labTaskTe:
      '30 నిమిషాల్లో PC-162 మాక్: (1) Word లో లెటర్, (2) Excel లో SUM/IF టేబుల్, (3) PPT లో 3 స్లైడ్‌లు తయారు చేయండి.',
    shortcuts: [
      { keys: 'Ctrl + Shift + T', actionEn: 'Reopen accidentally closed tab', actionTe: 'మూసిన ట్యాబ్ మళ్ళీ తెరవండి' },
      { keys: 'Ctrl + L', actionEn: 'Jump to browser address bar', actionTe: 'అడ్రస్ బార్‌కు వెళ్ళండి' },
      { keys: 'Ctrl + F', actionEn: 'Search word inside PDF/webpage', actionTe: 'PDF/పేజీలో పదం వెతకండి' },
      { keys: 'Ctrl + Shift + N', actionEn: 'Open private browsing window', actionTe: 'ప్రైవేట్ బ్రౌజింగ్ విండో' },
    ],
    quiz: {
      questionEn: 'When sending one circular email to 80 employees without exposing everyone’s email addresses to each other, which field should you use?',
      questionTe: '80 మంది ఉద్యోగులకు ఒకరి ఈమెయిల్ మరొకరికి కనిపించకుండా ఒకే మెయిల్ పంపడానికి ఏ ఫీల్డ్ వాడాలి?',
      optionsEn: ['To', 'CC', 'BCC', 'Subject'],
      optionsTe: ['To', 'CC', 'BCC', 'Subject'],
      correctIndex: 2,
      explanationEn: 'BCC (Blind Carbon Copy) hides recipient email addresses from other recipients for better privacy and security.',
      explanationTe: 'BCC వాడితే ఇతర ఉద్యోగుల ఈమెయిల్ అడ్రస్‌లు ఎవరికీ కనిపించవు — ఇది ప్రైవసీకి మంచిది.',
    },
  },
];

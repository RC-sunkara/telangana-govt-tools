export type VimeoCategory =
  | 'salary-arrears'
  | 'esign-bills'
  | 'pension-gpf'
  | 'works-wamis'
  | 'hr-service'
  | 'budget-recon';

export interface VimeoTutorialVideo {
  id: string;
  title: string;
  durationSec: number;
  durationLabel: string;
  category: VimeoCategory;
  tutorialSlug?: string;
  pdfIds?: string[];
  bookIds?: string[];
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

const RAW_VIMEO_VIDEOS: Omit<VimeoTutorialVideo, 'durationLabel'>[] = [
  // Core IFMIS & Salary / Arrears
  { id: '1243598318', title: 'IFMIS Overview', durationSec: 603, category: 'esign-bills', tutorialSlug: 'ifmis-create-bill-id-hoa-mapping', pdfIds: ['dta-manual', 'bills-guide'] },
  { id: '597749701', title: 'Salary Bill (Form-47)', durationSec: 229, category: 'salary-arrears', tutorialSlug: 'ifmis-monthly-salary-bill-form-47', pdfIds: ['bills-guide', 'prc-gpf'], bookIds: ['tg-treasury-code', 'rps-2020'] },
  { id: '1153466966', title: 'Bill Processing with E-Sign', durationSec: 249, category: 'esign-bills', tutorialSlug: 'ifmis-bill-processing-with-esign', pdfIds: ['bills-guide', 'dta-manual'], bookIds: ['tg-treasury-code'] },
  { id: '1147617972', title: 'Other Bills with Aadhaar Based e-Sign', durationSec: 243, category: 'esign-bills', tutorialSlug: 'ifmis-bill-processing-with-esign', pdfIds: ['bills-guide'] },
  { id: '588264044', title: 'IFMIS — Supplementary Salary Bill', durationSec: 334, category: 'salary-arrears', tutorialSlug: 'ifmis-supplementary-salary-bill', pdfIds: ['bills-guide', 'prc-gpf'], bookIds: ['tg-treasury-code'] },
  { id: '588264490', title: 'Increment Arrear Bills', durationSec: 411, category: 'salary-arrears', tutorialSlug: 'ifmis-increment-arrear-bill', pdfIds: ['prc-gpf', 'hra-amendment'], bookIds: ['fr-sr', 'rps-2020'] },
  { id: '588256031', title: 'Pay Fixation Arrear Bill', durationSec: 429, category: 'salary-arrears', tutorialSlug: 'ifmis-pay-fixation-promotion-arrears', pdfIds: ['mcr-fr', 'prc-gpf'], bookIds: ['fr-sr'] },
  { id: '588271202', title: 'Promotion Arrears', durationSec: 329, category: 'salary-arrears', tutorialSlug: 'ifmis-pay-fixation-promotion-arrears', pdfIds: ['mcr-service-2024', 'mcr-fr'], bookIds: ['fr-sr', 'tg-sub-service'] },
  { id: '588262040', title: 'Automatic Advance Scheme (AAS) Bill', durationSec: 362, category: 'salary-arrears', tutorialSlug: 'ifmis-aas-special-grade-arrear-bill', pdfIds: ['mcr-service-2024', 'prc-gpf'], bookIds: ['rps-2020'] },
  { id: '588268032', title: 'How to Submit Final EL Bill', durationSec: 307, category: 'salary-arrears', tutorialSlug: 'ifmis-final-el-encashment-bill', pdfIds: ['mcr-service-2024'], bookIds: ['tg-leave-rules'] },
  { id: '588257883', title: 'EL Encashment (DA Arrears)', durationSec: 350, category: 'salary-arrears', tutorialSlug: 'ifmis-final-el-encashment-bill', pdfIds: ['mcr-service-2024'], bookIds: ['tg-leave-rules'] },
  { id: '588267496', title: 'How to Submit Legal Heir Bill', durationSec: 483, category: 'salary-arrears', tutorialSlug: 'ifmis-legal-heir-bill', pdfIds: ['family-pension', 'pension-gist'], bookIds: ['tg-pension'] },
  { id: '588266777', title: 'Additional Charge Arrear Bill', durationSec: 353, category: 'salary-arrears', pdfIds: ['mcr-fr'], bookIds: ['fr-sr'] },
  { id: '588264755', title: 'Step-Up Arrear Bill', durationSec: 382, category: 'salary-arrears', pdfIds: ['mcr-fr', 'prc-gpf'], bookIds: ['fr-sr'] },
  { id: '588262159', title: 'Children Concession Reimbursement Form', durationSec: 293, category: 'esign-bills', pdfIds: ['bills-guide', 'new-ehs'], bookIds: ['tg-ta-medical'] },

  // E-Sanction & Contingent
  { id: '1240630123', title: 'E-Sanction Orders Tutorial', durationSec: 145, category: 'esign-bills', tutorialSlug: 'ifmis-esanction-contingent-bill', pdfIds: ['financial-code', 'mcr-fincode'], bookIds: ['tg-financial-code'] },
  { id: '1235809559', title: 'E-Sanctions — Contingent Bill', durationSec: 334, category: 'esign-bills', tutorialSlug: 'ifmis-esanction-contingent-bill', pdfIds: ['financial-code', 'mcr-ddo-fm'], bookIds: ['tg-financial-code'] },
  { id: '1235808875', title: 'E-Sanctions — Contingent Bill (Employee Related)', durationSec: 264, category: 'esign-bills', tutorialSlug: 'ifmis-esanction-contingent-bill', pdfIds: ['bills-guide', 'mcr-ta'], bookIds: ['tg-ta-medical'] },
  { id: '1094279853', title: 'Changes in Contingent Bill Submission', durationSec: 83, category: 'esign-bills', tutorialSlug: 'ifmis-esanction-contingent-bill', pdfIds: ['bills-guide'] },

  // Pension & GPF
  { id: '1242722592', title: 'E-Pension Tutorial', durationSec: 639, category: 'pension-gpf', tutorialSlug: 'ifmis-epension-proposal-guide', pdfIds: ['pension-qa', 'pension-gist', 'family-pension'], bookIds: ['tg-pension'] },
  { id: '588271378', title: 'Superannuation & Other Retirement Benefits', durationSec: 313, category: 'pension-gpf', tutorialSlug: 'ifmis-epension-proposal-guide', pdfIds: ['pension-qa', 'pension-gist'], bookIds: ['tg-pension'] },
  { id: '588260766', title: 'Anticipatory Pension for Retired Employees', durationSec: 346, category: 'pension-gpf', tutorialSlug: 'ifmis-epension-proposal-guide', pdfIds: ['pension-qa', 'family-pension'], bookIds: ['tg-pension'] },
  { id: '1242722591', title: 'E-GPF Tutorial', durationSec: 432, category: 'pension-gpf', tutorialSlug: 'ifmis-egpf-final-withdrawal', pdfIds: ['prc-gpf'], bookIds: ['local-rti-welfare'] },
  { id: '830091461', title: 'Class IV GPF Withdrawal', durationSec: 180, category: 'pension-gpf', tutorialSlug: 'ifmis-egpf-final-withdrawal', pdfIds: ['prc-gpf'], bookIds: ['local-rti-welfare'] },

  // Budget, Reconciliation & Workflow
  { id: '1197345192', title: 'Revised Budget Distribution Process (HOD)', durationSec: 414, category: 'budget-recon', pdfIds: ['budget-guide', 'mcr-budget'], bookIds: ['tg-budget-manual'] },
  { id: '1010901332', title: 'HOD Reconciliation Module', durationSec: 322, category: 'budget-recon', tutorialSlug: 'ifmis-reconciliation-module', pdfIds: ['budget-guide', 'mcr-ddo-fm', 'mcr-pay-accounts'], bookIds: ['tg-accounts-code', 'tg-budget-manual'] },
  { id: '1240630159', title: 'Workflow Configuration Tutorial', durationSec: 136, category: 'budget-recon', tutorialSlug: 'ifmis-workflow-maker-verifier-approver', pdfIds: ['mcr-om-2024', 'mcr-secretariat'], bookIds: ['dom-manual'] },
  { id: '1199982060', title: 'E-HRMS (HOD) — Office Master Tutorial', durationSec: 418, category: 'budget-recon', pdfIds: ['mcr-dept-codes', 'mcr-om-2024'] },
  { id: '592573738', title: 'PRC 2020 (RPS) Complete Tutorial', durationSec: 996, category: 'budget-recon', pdfIds: ['prc-gpf', 'hra-amendment'], bookIds: ['rps-2020'] },

  // HR / Service Register / Conduct / APR / ACR / Transfers
  { id: '1235808140', title: 'Apply Leave (e-HR / ESR)', durationSec: 81, category: 'hr-service', tutorialSlug: 'ifmis-esr-46-sections-overview', pdfIds: ['mcr-service-2024'], bookIds: ['tg-leave-rules'] },
  { id: '1235805797', title: 'APR (Annual Property Return) Tutorial', durationSec: 131, category: 'hr-service', pdfIds: ['annual-property', 'mcr-conduct'], bookIds: ['tg-conduct'] },
  { id: '1235732907', title: 'ACR Tutorial', durationSec: 66, category: 'hr-service', pdfIds: ['mcr-service-2024', 'mcr-cca'], bookIds: ['tg-cca'] },
  { id: '1235809142', title: 'Transfer Tutorial', durationSec: 180, category: 'hr-service', pdfIds: ['mcr-service-2024', 'mcr-ta'], bookIds: ['tg-sub-service', 'tg-ta-medical'] },
  { id: '1240630056', title: 'Additional Charge Tutorial', durationSec: 88, category: 'hr-service', pdfIds: ['mcr-fr'], bookIds: ['fr-sr'] },
  { id: '1235726721', title: 'Pay Fixation Tutorial (e-HR)', durationSec: 167, category: 'hr-service', pdfIds: ['mcr-fr', 'prc-gpf'], bookIds: ['fr-sr'] },
  { id: '1235722794', title: 'e-HR Promotion Video', durationSec: 58, category: 'hr-service', pdfIds: ['mcr-sub-service'], bookIds: ['tg-sub-service'] },
  { id: '1235082582', title: 'Automatic Advancement Scheme (e-HR)', durationSec: 99, category: 'hr-service', pdfIds: ['prc-gpf'], bookIds: ['rps-2020'] },
  { id: '1235082579', title: 'Retirement Processing (e-HR)', durationSec: 165, category: 'hr-service', pdfIds: ['pension-qa'], bookIds: ['tg-pension'] },
  { id: '1235082571', title: 'Demotion Entry (e-HR)', durationSec: 125, category: 'hr-service', pdfIds: ['mcr-cca'], bookIds: ['tg-cca'] },
  { id: '1235082545', title: 'Termination Entry (e-HR)', durationSec: 97, category: 'hr-service', pdfIds: ['mcr-cca'], bookIds: ['tg-cca'] },
  { id: '1235082353', title: 'Foreign Service Entry (e-HR)', durationSec: 129, category: 'hr-service', pdfIds: ['mcr-fr'], bookIds: ['fr-sr'] },
  { id: '1235082352', title: 'Deputation Entry (e-HR)', durationSec: 135, category: 'hr-service', pdfIds: ['mcr-fr'], bookIds: ['fr-sr'] },
  { id: '1235082351', title: 'Increment Entry (e-HR)', durationSec: 117, category: 'hr-service', pdfIds: ['mcr-fr'], bookIds: ['fr-sr'] },
  { id: '1235082350', title: 'Suspension Entry (e-HR)', durationSec: 101, category: 'hr-service', pdfIds: ['mcr-cca', 'mcr-fr'], bookIds: ['tg-cca', 'fr-sr'] },
  { id: '588226597', title: 'FR 22-B Request & Increment', durationSec: 120, category: 'hr-service', pdfIds: ['mcr-fr'], bookIds: ['fr-sr'] },
  { id: '588227428', title: 'Request Cadre Strength for DDO', durationSec: 104, category: 'hr-service', pdfIds: ['mcr-ddo-fm'] },
  { id: '588227974', title: 'Add New Agency (Bills)', durationSec: 132, category: 'esign-bills', tutorialSlug: 'ifmis-legal-heir-bill', pdfIds: ['bills-guide'] },
  { id: '588224298', title: 'How to Submit Promotions', durationSec: 106, category: 'hr-service', pdfIds: ['mcr-sub-service'], bookIds: ['tg-sub-service'] },

  // Works / DWA / WAMIS
  { id: '779176057', title: 'How to Submit Work Bill (DWA)', durationSec: 409, category: 'works-wamis', tutorialSlug: 'ifmis-works-bill-submission', pdfIds: ['tds-gst', 'mcr-pr-eng'], bookIds: ['tg-financial-code'] },
  { id: '1236455249', title: 'WAAMIS E-MBook Mobile App Tutorial', durationSec: 161, category: 'works-wamis', tutorialSlug: 'ifmis-works-bill-submission', pdfIds: ['mcr-pr-eng'] },
  { id: '1235787718', title: 'WAMIS E-MB Abstract Tutorial', durationSec: 105, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
  { id: '1235785106', title: 'WAMIS Work ID Creation', durationSec: 73, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
  { id: '1224369408', title: 'WAMIS Agreement Creation Tutorial', durationSec: 170, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
  { id: '1234766530', title: 'WAMIS Form 60A Tutorial', durationSec: 146, category: 'works-wamis', tutorialSlug: 'ifmis-works-bill-submission', pdfIds: ['mcr-pr-eng'] },
  { id: '1234766528', title: 'WAMIS Form 60C Tutorial', durationSec: 141, category: 'works-wamis', tutorialSlug: 'ifmis-works-bill-submission', pdfIds: ['mcr-pr-eng'] },
  { id: '1223318637', title: 'Admin Sanction Tutorial', durationSec: 235, category: 'works-wamis', pdfIds: ['financial-code', 'mcr-pr-eng'] },
  { id: '1223318636', title: 'Technical Sanction Tutorial', durationSec: 206, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
  { id: '1238264498', title: 'Technical Sanction to E-Tender Mapping', durationSec: 56, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
  { id: '1234909644', title: 'WAMIS Revised Technical Sanction', durationSec: 163, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
  { id: '1234909643', title: 'WAMIS Revised Admin Sanction', durationSec: 186, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
  { id: '600084790', title: 'DWA Work ID Mapping', durationSec: 251, category: 'works-wamis', pdfIds: ['tds-gst', 'mcr-pr-eng'] },
  { id: '1234766529', title: 'WAMIS Extension of Time Tutorial', durationSec: 123, category: 'works-wamis', pdfIds: ['mcr-pr-eng'] },
];

export const VIMEO_VIDEOS: VimeoTutorialVideo[] = RAW_VIMEO_VIDEOS.map((v) => ({
  ...v,
  durationLabel: fmt(v.durationSec),
}));

export const VIMEO_CATEGORIES: { id: VimeoCategory | 'all'; labelEn: string; labelTe: string }[] = [
  { id: 'all', labelEn: `All Videos (${VIMEO_VIDEOS.length})`, labelTe: `అన్ని వీడియోలు (${VIMEO_VIDEOS.length})` },
  { id: 'salary-arrears', labelEn: 'Salary & Arrears', labelTe: 'జీతం & బకాయిలు' },
  { id: 'esign-bills', labelEn: 'e-Sign & Contingent', labelTe: 'e-Sign & బిల్లులు' },
  { id: 'pension-gpf', labelEn: 'Pension & GPF', labelTe: 'పెన్షన్ & GPF' },
  { id: 'works-wamis', labelEn: 'Works / WAMIS', labelTe: 'వర్క్స్ / WAMIS' },
  { id: 'hr-service', labelEn: 'e-HR & Service', labelTe: 'e-HR & సర్వీస్' },
  { id: 'budget-recon', labelEn: 'Budget & Recon', labelTe: 'బడ్జెట్ & రీకన్' },
];

export function getVideosForPdf(pdfId: string): VimeoTutorialVideo[] {
  return VIMEO_VIDEOS.filter((v) => v.pdfIds?.includes(pdfId));
}

export function getVideosForBook(bookId: string): VimeoTutorialVideo[] {
  return VIMEO_VIDEOS.filter((v) => v.bookIds?.includes(bookId));
}

export function getVideoForTutorial(slug: string): VimeoTutorialVideo | undefined {
  return VIMEO_VIDEOS.find((v) => v.tutorialSlug === slug);
}

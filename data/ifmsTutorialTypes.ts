export type TutorialCategory =
  | 'foundations'
  | 'salary-arrears'
  | 'retirement-heir'
  | 'works-sanctions';

export interface BilingualText {
  en: string;
  te: string;
}

export interface SlideMockField {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface SlideFlowNode {
  labelEn: string;
  labelTe: string;
  role?: string;
  tone?: 'slate' | 'emerald' | 'amber' | 'sky' | 'purple';
}

export interface TutorialSlide {
  id: string;
  kind: 'overview' | 'steps' | 'screen' | 'alerts' | 'checklist';
  title: BilingualText;
  subtitle?: BilingualText;
  navPath?: string;
  bullets?: BilingualText[];
  tip?: BilingualText;
  warning?: BilingualText;
  flow?: SlideFlowNode[];
  mockScreen?: {
    windowTitle: string;
    sidebarActive: string;
    sidebarItems: string[];
    fields: SlideMockField[];
    ctaButton?: string;
    statusBadge?: { text: string; tone: 'emerald' | 'amber' | 'sky' | 'purple' };
  };
  checklist?: BilingualText[];
  speakerNotes?: BilingualText;
}

export interface IfmsTutorial {
  slug: string;
  number: string;
  category: TutorialCategory;
  title: BilingualText;
  summary: BilingualText;
  formCode: string;
  role: string;
  durationMin: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  sourceVideo: string;
  tags: string[];
  slides: TutorialSlide[];
}

export const TUTORIAL_CATEGORIES: {
  id: TutorialCategory | 'all';
  labelEn: string;
  labelTe: string;
}[] = [
  { id: 'all', labelEn: 'All Presentations', labelTe: 'అన్ని ప్రెజెంటేషన్‌లు' },
  { id: 'foundations', labelEn: 'Setup & e-Sign', labelTe: 'సెటప్ & e-Sign' },
  { id: 'salary-arrears', labelEn: 'Salary & Arrears', labelTe: 'జీతం & బకాయిలు' },
  { id: 'retirement-heir', labelEn: 'EL, Legal Heir & Pension', labelTe: 'EL, లీగల్ హెయిర్ & పెన్షన్' },
  { id: 'works-sanctions', labelEn: 'Works, Sanctions & Recon', labelTe: 'వర్క్స్, శాంక్షన్ & రీకన్' },
];

export interface TypingLevel {
  level: 1 | 2 | 3 | 4;
  title: string;
  titleTE: string;
  subtitle: string;
  subtitleTE: string;
  targetWpm: number;
  passage: string;
}

export const TYPING_ACADEMY_LEVELS: TypingLevel[] = [
  {
    level: 1,
    title: 'Level 1: Office Circular Basics',
    titleTE: 'లెవల్ 1: ఆఫీస్ సర్క్యులర్ సాధన',
    subtitle: 'Secretariat & Collectorate warm-up',
    subtitleTE: 'సెక్రటేరియట్ & కలెక్టరేట్ వార్మ్-అప్',
    targetWpm: 25,
    passage:
      'Government of Telangana Finance Department hereby accords sanction for release of Dearness Allowance arrears to all regular employees and pensioners in the Revised Pay Scales 2020 with immediate effect.',
  },
  {
    level: 2,
    title: 'Level 2: Note-File & Memo Drafting',
    titleTE: 'లెవల్ 2: నోట్-ఫైల్ & మెమో టైపింగ్',
    subtitle: 'DOM administrative phrasing',
    subtitleTE: 'DOM ఆఫీస్ పదాలు & వాక్యాలు',
    targetWpm: 35,
    passage:
      'Submitted for kind perusal and orders. The individual has submitted an application requesting encashment of fifteen days Earned Leave for the current block period. Service Register entries have been verified and found correct.',
  },
  {
    level: 3,
    title: 'Level 3: Treasury & IFMIS Audit',
    titleTE: 'లెవల్ 3: ట్రెజరీ & IFMIS అంకెలు',
    subtitle: 'Numbers, G.O. codes & punctuation',
    subtitleTE: 'GO నంబర్లు, తేదీలు & ₹ చిహ్నాలు',
    targetWpm: 45,
    passage:
      'Vide G.O.Ms.No.51 dated 11-06-2021, the minimum Basic Pay in RPS 2020 is fixed at Rs.19,000 and maximum DCRG ceiling at Rs.16,00,000. All DDOs shall upload Form-47 arrear bills on IFMIS before the 25th.',
  },
  {
    level: 4,
    title: 'Level 4: Senior Assistant Speed Master',
    titleTE: 'లెవల్ 4: సీనియర్ అసిస్టెంట్ స్పీడ్ టెస్ట్',
    subtitle: 'High-speed Secretariat dispatch',
    subtitleTE: 'ఫాస్ట్ సెక్రటేరియట్ డిస్పాచ్',
    targetWpm: 55,
    passage:
      'Under Rule 17 of Telangana Leave Rules read with Fundamental Rule 22-B, the Drawing and Disbursing Officer is directed to scrutinize the Service Register, verify the 286-day Earned Leave threshold, and submit compliance.',
  },
];

export function computeStarRating(wpm: number, accuracy: number): number {
  if (accuracy < 80 || wpm < 15) return 1;
  if (wpm >= 55 && accuracy >= 96) return 5;
  if (wpm >= 45 && accuracy >= 93) return 4;
  if (wpm >= 32 && accuracy >= 88) return 3;
  return 2;
}

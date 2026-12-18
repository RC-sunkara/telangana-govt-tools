export interface TypingLevel {
  level: 1 | 2 | 3 | 4;
  title: string;
  subtitle: string;
  targetWpm: number;
  passage: string;
}

export const TYPING_ACADEMY_LEVELS: TypingLevel[] = [
  {
    level: 1,
    title: 'Level 1: Office Circular Basics',
    subtitle: 'Secretariat & Collectorate warm-up',
    targetWpm: 25,
    passage:
      'Government of Telangana Finance Department hereby accords sanction for release of Dearness Allowance arrears to all regular employees and pensioners in the Revised Pay Scales 2020 with immediate effect.',
  },
  {
    level: 2,
    title: 'Level 2: Note-File & Memo Drafting',
    subtitle: 'DOM administrative phrasing',
    targetWpm: 35,
    passage:
      'Submitted for kind perusal and orders. The individual has submitted an application requesting encashment of fifteen days Earned Leave for the current block period. Service Register entries have been verified and found correct.',
  },
  {
    level: 3,
    title: 'Level 3: Treasury & IFMIS Audit',
    subtitle: 'Numbers, G.O. codes & punctuation',
    targetWpm: 45,
    passage:
      'Vide G.O.Ms.No.51 dated 11-06-2021, the minimum Basic Pay in RPS 2020 is fixed at Rs.19,000 and maximum DCRG ceiling at Rs.16,00,000. All DDOs shall upload Form-47 arrear bills on IFMIS before the 25th.',
  },
  {
    level: 4,
    title: 'Level 4: Senior Assistant Speed Master',
    subtitle: 'High-speed Secretariat dispatch',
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

export const SAMPLE_LEADERBOARD = [
  { rank: 1, name: 'Srinivas Rao K. (SA, Secretariat)', wpm: 62, accuracy: 98, stars: 5 },
  { rank: 2, name: 'Padmavathi D. (Supdt, Karimnagar)', wpm: 54, accuracy: 97, stars: 4 },
  { rank: 3, name: 'Venkatesh G. (JA, Warangal)', wpm: 46, accuracy: 95, stars: 4 },
];

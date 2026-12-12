export interface GovNewsItem {
  id: string;
  badge: 'TG FINANCE G.O.' | 'DA / DR 40.04%' | 'PENSIONERS' | 'LEAVE / BILLS';
  headline: string;
  ctaLabel: string;
  targetUrl: string;
}

export const GOV_NEWS_TICKER_ITEMS: GovNewsItem[] = [
  {
    id: 'tg-da-40-04',
    badge: 'DA / DR 40.04%',
    headline:
      'Telangana DA & DR revised to 37.31% (w.e.f. 01.01.2024) and 40.04% (w.e.f. 01.07.2024) via G.O.Ms.No.128 & 130.',
    ctaLabel: 'Calculate Your DA Arrears →',
    targetUrl: '/calculators/telangana-da-arrears-calculator-rps-2020',
  },
  {
    id: 'tg-pension-gratuity',
    badge: 'PENSIONERS',
    headline:
      'Telangana Retirement Age 61 (Factor 8.093) & ₹16 Lakh DCRG Gratuity Ceiling active under RPS 2020.',
    ctaLabel: 'Check Pension & Commutation →',
    targetUrl: '/calculators/telangana-pension-commutation-gratuity-calculator',
  },
  {
    id: 'tg-surrender-leave',
    badge: 'LEAVE / BILLS',
    headline:
      'Surrender of Earned Leave (15/30 days): Remember to submit bills at Treasury within 90 days of sanction order.',
    ctaLabel: 'Calculate Surrender Leave Bill →',
    targetUrl: '/calculators/telangana-surrender-leave-encashment-calculator',
  },
  {
    id: 'tg-aas-fixation',
    badge: 'TG FINANCE G.O.',
    headline:
      'Completed 6, 12, 18, or 24 years? Compare Promotion / AAS fixation on Date of Order vs. Date of Next Increment.',
    ctaLabel: 'Simulate Pay Fixation →',
    targetUrl: '/calculators/telangana-pay-fixation-calculator-promotion-aas',
  },
];

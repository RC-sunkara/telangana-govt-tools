import tgRules from '../data/telanganaRules.json';

export interface TGPensionInput {
  lastDrawnBasic: number;
  drPercentAtRetirement: number; // e.g., 40.04 under RPS 2020
  qualifyingServiceYears: number;
  qualifyingServiceMonths: number;
  ageNextBirthday: number; // 62 for superannuation at age 61
  commutationPercent: number; // max 40%
  elBalanceDays: number; // max 300
  hplBalanceDays: number;
}

export interface TGPensionResult {
  fullBasicPension: number;
  commutedMonthlyPortion: number;
  commutationFactor: number;
  commutationLumpSum: number;
  residualBasicPension: number;
  dearnessReliefMonthly: number;
  netMonthlyPensionInHand: number;
  enhancedFamilyPension: number;
  normalFamilyPension: number;
  qualifyingHalfYears: number;
  calculatedGratuity: number;
  payableGratuity: number;
  eligibleEL: number;
  eligibleHPL: number;
  leaveEncashmentAmount: number;
  totalRetirementCorpus: number;
}

export function calculateTelanganaRetirementBenefits(input: TGPensionInput): TGPensionResult {
  const { meta, commutationFactorsByAgeNextBirthday } = tgRules;

  // 1. Basic Pension = 50% of Last Drawn Basic (subject to min ₹9,500 under RPS 2020)
  const totalMonths = input.qualifyingServiceYears * 12 + input.qualifyingServiceMonths;
  const rawPension = totalMonths >= 120 ? Math.round(input.lastDrawnBasic * 0.5) : 0;
  const fullBasicPension = rawPension > 0 ? Math.max(rawPension, meta.minServicePensionINR) : 0;

  // 2. Commutation (Max 40%, restored after 15 years)
  const commutePct = Math.min(Math.max(input.commutationPercent, 0), meta.maxCommutationPercent);
  const commutedMonthlyPortion = Math.floor((fullBasicPension * commutePct) / 100);

  const factorKey = String(input.ageNextBirthday) as keyof typeof commutationFactorsByAgeNextBirthday;
  const commutationFactor = commutationFactorsByAgeNextBirthday[factorKey] ?? 8.093; // Default age 62 (retiring at 61)

  const commutationLumpSum = Math.ceil(commutedMonthlyPortion * 12 * commutationFactor);
  const residualBasicPension = fullBasicPension - commutedMonthlyPortion;
  const dearnessReliefMonthly = Math.round(fullBasicPension * (input.drPercentAtRetirement / 100));
  const netMonthlyPensionInHand = residualBasicPension + dearnessReliefMonthly;

  // Family Pension (50% Enhanced, 30% Normal, min ₹9,500)
  const enhancedFamilyPension = fullBasicPension;
  const normalFamilyPension = Math.max(Math.round(input.lastDrawnBasic * 0.3), meta.minServicePensionINR);

  // 3. Retirement Gratuity (DCRG): (Basic + DA) * Half-Years / 4, capped at ₹16,00,000
  const halfYears = Math.min(Math.floor(totalMonths / 6) + (totalMonths % 6 >= 3 ? 1 : 0), 66);
  const daOnLastBasic = Math.round(input.lastDrawnBasic * (input.drPercentAtRetirement / 100));
  const calculatedGratuity = Math.round(((input.lastDrawnBasic + daOnLastBasic) * halfYears) / 4);
  const payableGratuity = Math.min(calculatedGratuity, meta.gratuityCeilingINR);

  // 4. Leave Encashment (Telangana Leave Rules: max 300 days EL + HPL shortfall)
  const eligibleEL = Math.min(Math.max(input.elBalanceDays, 0), meta.maxRetirementELDays);
  const eligibleHPL = Math.min(Math.max(input.hplBalanceDays, 0), meta.maxRetirementELDays - eligibleEL);

  const elCash = Math.round(((input.lastDrawnBasic + daOnLastBasic) / 30) * eligibleEL);
  const hplCash = Math.round(((input.lastDrawnBasic / 2 + daOnLastBasic / 2) / 30) * eligibleHPL);
  const leaveEncashmentAmount = elCash + hplCash;

  const totalRetirementCorpus = commutationLumpSum + payableGratuity + leaveEncashmentAmount;

  return {
    fullBasicPension,
    commutedMonthlyPortion,
    commutationFactor,
    commutationLumpSum,
    residualBasicPension,
    dearnessReliefMonthly,
    netMonthlyPensionInHand,
    enhancedFamilyPension,
    normalFamilyPension,
    qualifyingHalfYears: halfYears,
    calculatedGratuity,
    payableGratuity,
    eligibleEL,
    eligibleHPL,
    leaveEncashmentAmount,
    totalRetirementCorpus,
  };
}

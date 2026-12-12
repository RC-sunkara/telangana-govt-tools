import tgRules from '../data/telanganaRules.json';

export type TGAccountType = 'GPF' | 'CPS' | 'PENSIONER_DR';

export interface TGMonthlyArrearRow {
  monthLabel: string;
  basicPay: number;
  drawnDAPercent: number;
  dueDAPercent: number;
  daDifference: number;
  hraDifference: number;
  grossArrear: number;
  gpfOrPranCredit: number; // 100% to GPF for GPF staff; 10% of DA diff to PRAN for CPS staff
  cashPayable: number; // 0 for GPF staff; 90% for CPS; 100% for Pensioners
}

export interface TGArrearSummary {
  rows: TGMonthlyArrearRow[];
  totalGrossArrear: number;
  totalGPFOrPranCredit: number;
  totalCashPayable: number;
}

export interface TGFixationResult {
  optionAPromotionDate: {
    immediateBasic: number;
    basicAfterNextIncrement: number;
    cumulative24MonthBasic: number;
  };
  optionBDNI: {
    interimBasicUntilDNI: number;
    fixedBasicOnDNI: number;
    cumulative24MonthBasic: number;
  };
  recommendedOption: 'OPTION_A_PROMOTION_DATE' | 'OPTION_B_DNI';
  netBasicGainOver24Months: number;
}

export interface TGSurrenderLeaveInput {
  basicPay: number;
  daPercent: number;
  hraPercent: number;
  irPercent: number;
  daysSurrendered: 15 | 30;
  divisorDays?: number; // Default 30 (or 28/29/31 for specific surrender month)
}

export interface TGSurrenderLeaveResult {
  basicPay: number;
  daAmount: number;
  hraAmount: number;
  irAmount: number;
  monthlyEmoluments: number;
  daysSurrendered: number;
  divisorDays: number;
  grossEncashmentAmount: number;
}

/**
 * Steps forward by N stages on the 80-stage Telangana RPS 2020 Master Scale.
 */
export function stepTelanganaStage(currentBasic: number, stagesToAdd: number): number {
  const stages = tgRules.masterScaleStages;
  const idx = stages.findIndex((s) => s >= currentBasic);
  if (idx === -1) return stages[stages.length - 1];
  const nextIdx = Math.min(idx + stagesToAdd, stages.length - 1);
  return stages[nextIdx];
}

/**
 * Finds the exact stage in the Telangana Master Scale strictly greater than targetPay.
 */
export function findNextHigherTelanganaStage(targetPay: number): number {
  const stages = tgRules.masterScaleStages;
  const found = stages.find((s) => s > targetPay);
  return found ?? stages[stages.length - 1];
}

/**
 * MODULE 1: Telangana DA / DR Arrears Calculator (G.O.Ms.No.128 & 130)
 */
export function calculateTelanganaDAArrears(params: {
  initialBasicPay: number;
  incrementMonth: number; // 1 to 12 (Telangana increments fall on 1st of the anniversary month)
  startYear: number;
  startMonth: number; // 1 to 12
  numberOfMonths: number;
  drawnDAPercent: number;
  dueDAPercent: number;
  drawnHRAPercent: number;
  dueHRAPercent: number;
  accountType: TGAccountType;
}): TGArrearSummary {
  const rows: TGMonthlyArrearRow[] = [];
  let currentBasic = params.initialBasicPay;
  let totalGross = 0;
  let totalCredit = 0;
  let totalCash = 0;

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let i = 0; i < params.numberOfMonths; i++) {
    const absMonth = params.startMonth - 1 + i;
    const year = params.startYear + Math.floor(absMonth / 12);
    const mIdx = absMonth % 12; // 0 = Jan ... 11 = Dec

    // Apply Telangana Annual Grade Increment on the 1st of employee's increment month
    if (i > 0 && mIdx + 1 === params.incrementMonth) {
      currentBasic = stepTelanganaStage(currentBasic, 1);
    }

    const daDiff = Math.round(currentBasic * ((params.dueDAPercent - params.drawnDAPercent) / 100));
    const hraDiff =
      params.accountType === 'PENSIONER_DR'
        ? 0
        : Math.round(currentBasic * ((params.dueHRAPercent - params.drawnHRAPercent) / 100));
    const grossArrear = daDiff + hraDiff;

    let gpfOrPranCredit = 0;
    let cashPayable = 0;

    if (params.accountType === 'GPF') {
      // Under Telangana G.O.Ms.No.128 & 130, GPF subscribers' DA arrears credit to GPF account
      gpfOrPranCredit = grossArrear;
      cashPayable = 0;
    } else if (params.accountType === 'CPS') {
      // 10% Employee CPS contribution to PRAN; 90% payable in cash/instalments
      gpfOrPranCredit = Math.round(daDiff * 0.1);
      cashPayable = grossArrear - gpfOrPranCredit;
    } else {
      // Pensioner DR arrears: 100% cash/instalments, zero HRA, zero GPF/CPS
      gpfOrPranCredit = 0;
      cashPayable = grossArrear;
    }

    totalGross += grossArrear;
    totalCredit += gpfOrPranCredit;
    totalCash += cashPayable;

    rows.push({
      monthLabel: `${monthNames[mIdx]} ${year}`,
      basicPay: currentBasic,
      drawnDAPercent: params.drawnDAPercent,
      dueDAPercent: params.dueDAPercent,
      daDifference: daDiff,
      hraDifference: hraDiff,
      grossArrear,
      gpfOrPranCredit,
      cashPayable,
    });
  }

  return {
    rows,
    totalGrossArrear: totalGross,
    totalGPFOrPranCredit: totalCredit,
    totalCashPayable: totalCash,
  };
}

/**
 * MODULE 2: Telangana Promotion / AAS Pay Fixation Simulator (Telangana FR 22(a)(i) vs FR 31(2))
 */
export function compareTelanganaPromotionFixation(params: {
  currentBasicPay: number;
  promotedScaleMin: number;
  promotionMonth: number; // 1-12
  promotionYear: number;
  regularIncrementMonth: number; // 1-12
}): TGFixationResult {
  // OPTION A: Fixation on Date of Promotion (FR 22(a)(i))
  // Add 1 notional increment in lower scale, then place at next higher stage in promoted scale
  const notionalA = stepTelanganaStage(params.currentBasicPay, 1);
  const fixedA = Math.max(params.promotedScaleMin, findNextHigherTelanganaStage(notionalA));

  let basicA = fixedA;
  let sumA = 0;
  for (let i = 0; i < 24; i++) {
    if (i === 12) {
      basicA = stepTelanganaStage(basicA, 1);
    }
    sumA += basicA;
  }

  // OPTION B: Fixation on Date of Next Increment (DNI)
  // Interim pay from promotion date until regular increment month: next stage >= currentBasic (or promotedScaleMin)
  const interimB = Math.max(params.promotedScaleMin, findNextHigherTelanganaStage(params.currentBasicPay));
  let basicB = interimB;
  let hasReFixed = false;
  let sumB = 0;

  for (let i = 0; i < 24; i++) {
    const mIdx = (params.promotionMonth - 1 + i) % 12;
    if (!hasReFixed && i > 0 && mIdx + 1 === params.regularIncrementMonth) {
      // Grant 2 stages in lower scale (1 regular + 1 promotional) then fix in higher scale
      const twoStagesLower = stepTelanganaStage(params.currentBasicPay, 2);
      basicB = Math.max(params.promotedScaleMin, findNextHigherTelanganaStage(twoStagesLower));
      hasReFixed = true;
    } else if (hasReFixed && mIdx + 1 === params.regularIncrementMonth) {
      basicB = stepTelanganaStage(basicB, 1);
    }
    sumB += basicB;
  }

  const diff = sumB - sumA;

  return {
    optionAPromotionDate: {
      immediateBasic: fixedA,
      basicAfterNextIncrement: stepTelanganaStage(fixedA, 1),
      cumulative24MonthBasic: sumA,
    },
    optionBDNI: {
      interimBasicUntilDNI: interimB,
      fixedBasicOnDNI: hasReFixed ? basicB : interimB,
      cumulative24MonthBasic: sumB,
    },
    recommendedOption: diff > 0 ? 'OPTION_B_DNI' : 'OPTION_A_PROMOTION_DATE',
    netBasicGainOver24Months: Math.abs(diff),
  };
}

/**
 * MODULE 3: Telangana Surrender of Earned Leave (15 / 30 Days) Encashment Calculator
 */
export function calculateTelanganaSurrenderLeave(
  input: TGSurrenderLeaveInput
): TGSurrenderLeaveResult {
  const divisor = input.divisorDays && input.divisorDays > 0 ? input.divisorDays : 30;
  const daAmount = Math.round(input.basicPay * (input.daPercent / 100));
  const hraAmount = Math.round(input.basicPay * (input.hraPercent / 100));
  const irAmount = Math.round(input.basicPay * (input.irPercent / 100));
  const monthlyEmoluments = input.basicPay + daAmount + hraAmount + irAmount;
  const grossEncashmentAmount = Math.round((monthlyEmoluments / divisor) * input.daysSurrendered);

  return {
    basicPay: input.basicPay,
    daAmount,
    hraAmount,
    irAmount,
    monthlyEmoluments,
    daysSurrendered: input.daysSurrendered,
    divisorDays: divisor,
    grossEncashmentAmount,
  };
}

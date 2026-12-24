export type AlertSeverity = 'CRITICAL' | 'WARNING' | 'INFO';

export interface ServiceAlert {
  id: string;
  severity: AlertSeverity;
  title: string;
  detail: string;
}

export interface ServiceRadarInput {
  elBalanceDays: number;
  dobIso?: string;
  joiningDateIso?: string;
  nextIncrementMonth?: string;
  probationDeclared?: boolean;
  referenceYear?: number;
  referenceMonth?: number;
}

export function generateServiceAlerts(input: ServiceRadarInput): ServiceAlert[] {
  const alerts: ServiceAlert[] = [];
  const refYear = input.referenceYear ?? 2026;
  const refMonth = input.referenceMonth ?? 12;

  if (input.elBalanceDays >= 286) {
    alerts.push({
      id: 'el-286',
      severity: 'CRITICAL',
      title: `286-Day EL Lapsing Risk (${input.elBalanceDays} days at credit)`,
      detail:
        'Your Earned Leave is at or above 286 days. Surrender 15 days immediately before the next half-yearly 15-day credit so days above 300 do not lapse.',
    });
  } else if (input.elBalanceDays >= 270) {
    alerts.push({
      id: 'el-270',
      severity: 'WARNING',
      title: `EL Approaching 286-Day Threshold (${input.elBalanceDays} days)`,
      detail: 'Plan an EL surrender or leave availment within the next cycle.',
    });
  }

  if (input.probationDeclared === false && input.joiningDateIso) {
    const joined = new Date(input.joiningDateIso);
    const twoYearsLater = new Date(joined.getFullYear() + 2, joined.getMonth(), joined.getDate());
    const refDate = new Date(refYear, refMonth - 1, 1);
    if (refDate >= twoYearsLater) {
      alerts.push({
        id: 'probation-due',
        severity: 'WARNING',
        title: 'Probation Declaration Overdue (2+ Years Service)',
        detail: 'Submit probation declaration proposal to your appointing authority to unlock regular increments and AAS counting.',
      });
    }
  }

  if (input.nextIncrementMonth) {
    alerts.push({
      id: 'increment-reminder',
      severity: 'INFO',
      title: `Annual Increment Due: ${input.nextIncrementMonth}`,
      detail: 'Verify Service Register entry and IFMIS increment sanction order in advance.',
    });
  }

  if (input.dobIso) {
    const [y, m, d] = input.dobIso.split('-').map(Number);
    const age = refYear - y;
    if (age >= 75) {
      alerts.push({
        id: 'pensioner-75',
        severity: 'CRITICAL',
        title: '75+ Years Additional Quantum of Pension Eligible',
        detail: 'Ensure STO / Pension Payment Order reflects additional age-based quantum of pension and annual life certificate (Jeevan Pramaan).',
      });
    } else if (age === 60 || (age === 61 && m >= refMonth && d > 0)) {
      alerts.push({
        id: 'pension-papers',
        severity: 'WARNING',
        title: 'Superannuation (Age 61) Pension Papers Due',
        detail: 'Initiate pension proposals 6 months prior to retirement date along with Family Vault nomination check.',
      });
    }
  }

  return alerts;
}

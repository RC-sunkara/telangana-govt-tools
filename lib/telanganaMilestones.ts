export interface CareerMilestones {
  aas6YearDate: string;
  aas12YearDate: string;
  aas18YearDate: string;
  aas24YearDate: string;
  superannuationDate: string;
  remainingServiceText: string;
  nextMilestoneLabel: string;
  nextMilestoneDate: string;
}

function formatDateDDMMYYYY(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function addYearsSafe(isoDateStr: string, yearsToAdd: number): Date {
  const [y, m, d] = isoDateStr.split('-').map(Number);
  return new Date(y + yearsToAdd, m - 1, d);
}

export function calculateTelanganaRetirementDate(dobIso: string): Date {
  const [y, m, d] = dobIso.split('-').map(Number);
  const yearAt61 = y + 61;
  if (d === 1) {
    return new Date(yearAt61, m - 1, 0);
  }
  return new Date(yearAt61, m, 0);
}

export function computeTelanganaCareerMilestones(
  joiningDateIso?: string,
  dobIso?: string,
  referenceYear = 2026,
  referenceMonth = 12
): CareerMilestones | null {
  if (!joiningDateIso) return null;

  const d6 = addYearsSafe(joiningDateIso, 6);
  const d12 = addYearsSafe(joiningDateIso, 12);
  const d18 = addYearsSafe(joiningDateIso, 18);
  const d24 = addYearsSafe(joiningDateIso, 24);

  let superannuationStr = 'Enter DOB to calculate (Age 61)';
  let remainingServiceText = '';

  if (dobIso) {
    const retDate = calculateTelanganaRetirementDate(dobIso);
    superannuationStr = formatDateDDMMYYYY(retDate);

    const today = new Date(referenceYear, referenceMonth - 1, 1);
    if (retDate > today) {
      const totalMonths =
        (retDate.getFullYear() - today.getFullYear()) * 12 +
        (retDate.getMonth() - today.getMonth());
      remainingServiceText = `${Math.floor(totalMonths / 12)} Yrs, ${totalMonths % 12} Mos remaining`;
    } else {
      remainingServiceText = 'Retired / Superannuated';
    }
  }

  const now = new Date(referenceYear, referenceMonth - 1, 1);
  const upcomingList = [
    { label: '6 Yrs (Special Grade)', date: d6 },
    { label: '12 Yrs (SPP-IA)', date: d12 },
    { label: '18 Yrs (SPP-IB)', date: d18 },
    { label: '24 Yrs (SPP-II)', date: d24 },
  ];
  const nextMilestone = upcomingList.find((item) => item.date >= now);

  return {
    aas6YearDate: formatDateDDMMYYYY(d6),
    aas12YearDate: formatDateDDMMYYYY(d12),
    aas18YearDate: formatDateDDMMYYYY(d18),
    aas24YearDate: formatDateDDMMYYYY(d24),
    superannuationDate: superannuationStr,
    remainingServiceText,
    nextMilestoneLabel: nextMilestone ? nextMilestone.label : 'All 24-Yr AAS Milestones Completed',
    nextMilestoneDate: nextMilestone ? formatDateDDMMYYYY(nextMilestone.date) : '—',
  };
}

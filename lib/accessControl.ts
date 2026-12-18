export const BILLING_CONFIG = {
  IS_THREE_YEAR_FREE_PROMO: true,
  promoLabel: '100% Free for 3 Years (Valid till Dec 2029)',
  promoLabelTE: '3 సంవత్సరాల పాటు పూర్తిగా ఉచితం (డిసెంబర్ 2029 వరకు)',
};

export interface UserAccessStatus {
  hasProAccess: boolean;
  reason: 'GLOBAL_3_YEAR_FREE' | 'ACTIVE_FOUNDING_PASS' | 'PAID_PRO' | 'PAYMENT_REQUIRED';
  daysRemaining?: number;
}

export function checkUserProAccess(freeAccessUntil?: string | null, planTier?: string): UserAccessStatus {
  if (BILLING_CONFIG.IS_THREE_YEAR_FREE_PROMO) {
    return { hasProAccess: true, reason: 'GLOBAL_3_YEAR_FREE' };
  }
  if (planTier === 'PAID_PRO') {
    return { hasProAccess: true, reason: 'PAID_PRO' };
  }
  if (freeAccessUntil) {
    const expiry = new Date(freeAccessUntil).getTime();
    const now = Date.now();
    if (expiry > now) {
      return {
        hasProAccess: true,
        reason: 'ACTIVE_FOUNDING_PASS',
        daysRemaining: Math.ceil((expiry - now) / (1000 * 60 * 60 * 24)),
      };
    }
  }
  return { hasProAccess: false, reason: 'PAYMENT_REQUIRED' };
}

/**
 * TG Govt IFMIS Bill Tutorials Portal — Access Control
 *
 * Strictly anonymous, zero-login, zero-payment-gateway configuration.
 * All tutorials, checklists, quizzes, and templates are 100% free
 * under Founding Free AdSense-Only Mode until December 31, 2029.
 */

export const ACCESS_MODE = 'FOUNDING_FREE_3YR' as const;
export const FREE_UNTIL_ISO = '2029-12-31T23:59:59+05:30';
export const REQUIRE_AUTH = false;
export const COLLECT_PERSONAL_DATA = false;

export function isFreeAccessActive(): boolean {
  return ACCESS_MODE === 'FOUNDING_FREE_3YR';
}

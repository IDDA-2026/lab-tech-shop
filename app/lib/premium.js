const STORAGE_KEY = "techcart-premium";
export const PREMIUM_CHANGE_EVENT = "techcart-premium-change";

/**
 * @typedef {'monthly' | 'lifetime'} PremiumPlan
 * @typedef {{ premium: true, plan: PremiumPlan }} PremiumStatus
 */

/** @returns {string | null} Stable primitive for useSyncExternalStore snapshots. */
export function getPremiumSnapshot() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(STORAGE_KEY);
}

/** @param {string | null} raw */
export function parsePremiumStatus(raw) {
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    if (parsed?.premium === true && (parsed.plan === "monthly" || parsed.plan === "lifetime")) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

/** @returns {PremiumStatus | null} */
export function getPremiumStatus() {
  return parsePremiumStatus(getPremiumSnapshot());
}

/** @param {PremiumPlan} plan */
export function setPremiumStatus(plan) {
  /** @type {PremiumStatus} */
  const status = { premium: true, plan };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(status));
  window.dispatchEvent(new CustomEvent(PREMIUM_CHANGE_EVENT));
}

export function isPremium() {
  return getPremiumStatus() !== null;
}

export function clearPremiumStatus() {
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(PREMIUM_CHANGE_EVENT));
}

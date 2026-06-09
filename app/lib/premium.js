const STORAGE_KEY = "techcart-premium";
export const PREMIUM_CHANGE_EVENT = "techcart-premium-change";

/**
 * @typedef {'monthly' | 'lifetime'} PremiumPlan
 * @typedef {{ premium: true, plan: PremiumPlan }} PremiumStatus
 */

/** @returns {PremiumStatus | null} */
export function getPremiumStatus() {
  if (typeof window === "undefined") return null;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (parsed?.premium === true && (parsed.plan === "monthly" || parsed.plan === "lifetime")) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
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

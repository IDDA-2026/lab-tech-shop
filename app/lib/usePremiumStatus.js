"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  getPremiumSnapshot,
  parsePremiumStatus,
  PREMIUM_CHANGE_EVENT,
} from "./premium";

function subscribeToPremium(callback) {
  window.addEventListener(PREMIUM_CHANGE_EVENT, callback);
  return () => window.removeEventListener(PREMIUM_CHANGE_EVENT, callback);
}

function getPremiumServerSnapshot() {
  return null;
}

export function usePremiumStatus() {
  const raw = useSyncExternalStore(
    subscribeToPremium,
    getPremiumSnapshot,
    getPremiumServerSnapshot
  );

  return useMemo(() => parsePremiumStatus(raw), [raw]);
}

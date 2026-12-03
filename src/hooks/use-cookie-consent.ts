import { useSyncExternalStore } from "react";
import {
  getConsentSnapshot,
  getServerConsentSnapshot,
  subscribeToConsent,
} from "@/lib/cookie-consent";

export function useCookieConsent() {
  return useSyncExternalStore(subscribeToConsent, getConsentSnapshot, getServerConsentSnapshot);
}

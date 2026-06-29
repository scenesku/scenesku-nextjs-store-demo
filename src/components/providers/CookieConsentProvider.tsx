"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";

type ConsentState = "undecided" | "accepted" | "rejected";

interface CookieConsentContextValue {
  consent: ConsentState;
  accept: () => void;
  reject: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextValue>({
  consent: "undecided",
  accept: () => {},
  reject: () => {},
});

export function useCookieConsent() {
  return useContext(CookieConsentContext);
}

const STORAGE_KEY = "scenesku-cookie-consent";

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const [consent, setConsent] = useState<ConsentState>(() => {
    if (typeof window === "undefined") return "undecided";
    const stored = localStorage.getItem(STORAGE_KEY) as ConsentState | null;
    return stored === "accepted" || stored === "rejected" ? stored : "undecided";
  });

  const accept = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "accepted");
    setConsent("accepted");
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", {
        analytics_storage: "granted",
      });
    }
  }, []);

  const reject = useCallback(() => {
    localStorage.setItem(STORAGE_KEY, "rejected");
    setConsent("rejected");
  }, []);

  return (
    <CookieConsentContext value={{ consent, accept, reject }}>
      {children}
    </CookieConsentContext>
  );
}

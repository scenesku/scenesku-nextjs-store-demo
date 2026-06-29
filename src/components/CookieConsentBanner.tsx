"use client";

import { trackConsentDecision } from "@/lib/analytics";
import { useCookieConsent } from "./providers/CookieConsentProvider";

export function CookieConsentBanner() {
  const { consent, accept, reject } = useCookieConsent();

  if (consent !== "undecided") return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-100 border-t border-line"
      style={{ background: "var(--headerBg)", backdropFilter: "blur(12px)" }}
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="mx-auto max-w-280 px-4.5 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <p className="text-sm text-muted m-0">
          We use analytics cookies to understand how visitors use this site. You can opt out at any time.
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => { reject(); trackConsentDecision("rejected"); }}
            className="btn py-2! px-3! text-sm!"
          >
            Reject
          </button>
          <button
            onClick={() => { accept(); trackConsentDecision("accepted"); }}
            className="btn btn-primary py-2! px-3! text-sm!"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

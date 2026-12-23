"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";
import Button from "./Button";

/**
 * Consent gate for third-party tracking.
 *
 * - On first visit: shows a cookie banner. No third-party scripts load
 *   until the visitor accepts.
 * - On accept: writes `veritas-cookie-consent = "accepted"` to localStorage.
 *   Nothing is mounted yet — the GA4 and Meta Pixel scripts this used to load
 *   were removed.
 * - On decline: writes `veritas-cookie-consent = "declined"`. No scripts load,
 *   no events fire, no third-party requests are made.
 * - On return visits: reads localStorage, so the banner only reappears if
 *   storage is empty.
 *
 * Vercel Analytics / Speed Insights are intentionally NOT gated here — they
 * remain in the root layout because they are first-party and privacy-friendly.
 */
type ConsentState = "loading" | "accepted" | "declined" | "unset";

const CONSENT_KEY = "veritas-cookie-consent";

export default function ConsentProvider() {
  const [state, setState] = useState<ConsentState>("loading");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CONSENT_KEY);
      if (stored === "accepted" || stored === "declined") {
        setState(stored);
      } else {
        setState("unset");
      }
    } catch {
      // localStorage unavailable (private mode, disabled storage, etc.)
      setState("unset");
    }
  }, []);

  const setConsent = (choice: "accepted" | "declined") => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore write failures — banner just reappears next visit.
    }
    setState(choice);
  };

  return (
    <>
      {state === "unset" && (
        <div
          className="fixed bottom-0 inset-x-0 z-[60] px-4 pb-4 sm:pb-6 animate-fade-in"
          role="dialog"
          aria-live="polite"
          aria-label="Cookie consent"
        >
          <div className="max-w-5xl mx-auto bg-primary-dark text-white rounded-2xl shadow-2xl border border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-start gap-3 flex-1">
              <Cookie className="h-6 w-6 text-secondary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-white/80 leading-relaxed">
                We use cookies to improve your experience and understand
                website traffic. By clicking &quot;Accept&quot;, you agree to
                our use of cookies.{" "}
                <Link
                  href="/privacy-policy"
                  className="text-secondary underline hover:text-secondary-light transition-colors"
                >
                  Privacy Policy
                </Link>
              </p>
            </div>
            <div className="flex gap-2 sm:flex-shrink-0">
              <button
                type="button"
                onClick={() => setConsent("declined")}
                className="inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 px-3 py-2 text-sm min-h-[36px] border-2 border-white/40 text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40 cursor-pointer"
              >
                Decline
              </button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConsent("accepted")}
              >
                Accept
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

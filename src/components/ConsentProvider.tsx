"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { Cookie } from "lucide-react";
import Button from "./Button";

/**
 * Consent gate for third-party tracking (Google Tag Manager).
 *
 * - On first visit: shows a cookie banner. No third-party scripts load
 *   until the visitor accepts.
 * - On accept: writes `veritas-cookie-consent = "accepted"` to localStorage
 *   and mounts the Google Tag Manager snippet (via `next/script`). Which tags
 *   that loads — GA4, Meta Pixel, anything else — is decided in the Tag
 *   Manager container, not in this code.
 * - On decline: writes `veritas-cookie-consent = "declined"`. No scripts load,
 *   no events fire, no third-party requests are made.
 * - On return visits: reads localStorage and either mounts the snippet
 *   (accepted) or does nothing (declined). The banner only reappears if
 *   storage is empty.
 *
 * Only the <script> half of Google's install snippet is used, verbatim. Its
 * <noscript> half is left out: a visitor with JavaScript off never sees the
 * banner, so never consents, so nothing third-party may load for them anyway.
 *
 * Vercel Analytics / Speed Insights are intentionally NOT gated here — they
 * remain in the root layout because they are first-party and privacy-friendly.
 */
type ConsentState = "loading" | "accepted" | "declined" | "unset";

const CONSENT_KEY = "veritas-cookie-consent";

export default function ConsentProvider() {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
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
      {state === "accepted" && gtmId && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
        </Script>
      )}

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

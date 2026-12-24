"use client";

import { useEffect } from "react";

/** Counts one confirmed newsletter signup (funnel event "newsletter_signup"; no personal data). The Umami script may still be loading, so it is waited for. */
export function SignupTracker() {
  useEffect(() => {
    let tries = 0;
    const send = () => {
      if (sessionStorage.getItem("umami_newsletter_signup")) return true;
      if (!window.umami) return false;
      window.umami.track("newsletter_signup");
      sessionStorage.setItem("umami_newsletter_signup", "1");
      return true;
    };
    if (send()) return;
    const timer = window.setInterval(() => {
      if (send() || ++tries >= 20) window.clearInterval(timer);
    }, 250);
    return () => window.clearInterval(timer);
  }, []);
  return null;
}

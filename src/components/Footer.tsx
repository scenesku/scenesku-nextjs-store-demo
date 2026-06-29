"use client";

import Link from "next/link";
import { Logo } from "./ui/Logo";
import { useCookieConsent } from "./providers/CookieConsentProvider";

export function Footer() {
  const { consent } = useCookieConsent();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line mt-4.5 pt-6 pb-10 text-muted text-sm">
      <div className="mx-auto max-w-280 px-4.5">
        <div className="grid gap-3.5 grid-cols-1 sm:grid-cols-[1.4fr_1fr]">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5">
              <Logo size={32} />
              <div>
                <div className="font-extrabold text-text-primary">SceneSKU</div>
                <div className="text-xs">Multi-Category Store Demo</div>
              </div>
            </div>
            <div className="notice mt-3 text-xs">
              This is a demo store. No real purchases are processed. Images and product data are powered by the{" "}
              <a href="https://scenesku.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">SceneSKU API</a>.
              Built with Next.js App Router. Open-source on{" "}
              <a href="https://github.com/scenesku/scenesku-nextjs-store-demo" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-semibold">GitHub</a>.
            </div>
          </div>

          {/* Links */}
          <div>
            <b className="text-text-primary">Pages</b>
            <div className="hr" />
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/" className="text-muted hover:text-text-primary transition-colors">Home</Link>
              <Link href="/about" className="text-muted hover:text-text-primary transition-colors">About</Link>
              <a href="https://scenesku.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-accent hover:underline transition-colors">SceneSKU.com <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg></a>
              <Link href="/developer" className="text-muted hover:text-text-primary transition-colors">Developer Docs</Link>
              <Link href="/privacy" className="text-muted hover:text-text-primary transition-colors">Privacy</Link>
              <Link href="/terms" className="text-muted hover:text-text-primary transition-colors">Terms</Link>
            </div>
          </div>
        </div>

        <div className="hr" />

        <div className="flex justify-between gap-2.5 flex-wrap">
          <span>© {year} SceneSKU. All rights reserved.</span>
          <span className="text-muted">
            {consent === "accepted" ? "Analytics enabled" : "No tracking active"}
          </span>
        </div>
      </div>
    </footer>
  );
}

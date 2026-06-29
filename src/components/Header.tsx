"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useTheme, type ThemeMode } from "./providers/ThemeProvider";
import { useCart } from "./providers/CartProvider";
import { trackNavClick, trackThemeChange } from "@/lib/analytics";
import { Logo } from "./ui/Logo";

const THEME_ICON: Record<ThemeMode, string> = {
  auto: "◐",
  dark: "☾",
  light: "☀",
};

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "SceneSKU.com", href: "https://scenesku.com", external: true },
];

export function Header() {
  const { mode, cycle } = useTheme();
  const { count, openDrawer } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setMounted(true); }, []);

  return (
    <header className="site-header">
      <div className="mx-auto flex max-w-280 items-center justify-between px-4.5 py-3.5 gap-3">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <Logo size={36} />
          <div>
            <div className="font-extrabold text-text-primary tracking-tight text-base">
              SceneSKU
            </div>
            <div className="text-muted text-xs leading-tight">Multi-Category Store Demo</div>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:gap-2.5 shrink-0 md:flex" aria-label="Main">
          {NAV_ITEMS.map((item) =>
            item.external ? (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => trackNavClick(item.label, item.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold px-3.5 py-1.5 rounded-xl border transition-colors"
                style={{ borderColor: "var(--accent)", color: "var(--accent)", background: "color-mix(in srgb, var(--accent) 8%, transparent)" }}
              >
                {item.label}
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
              </Link>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => trackNavClick(item.label, item.href)}
                className="text-muted px-2.5 py-2 rounded-xl border border-transparent text-sm hover:text-text-primary hover:border-line hover:bg-[var(--btnBg)] transition-colors"
              >
                {item.label}
              </Link>
            )
          )}

          {/* Theme toggle */}
          <button
            onClick={() => {
              cycle();
              trackThemeChange(mode === "auto" ? "dark" : mode === "dark" ? "light" : "auto");
            }}
            aria-label={`Theme: ${mounted ? mode : "auto"}`}
            className="btn w-10 h-10 p-0! text-muted"
          >
            <span className="text-sm leading-none">{THEME_ICON[mounted ? mode : "auto"]}</span>
          </button>

          {/* Cart */}
          <button
            onClick={openDrawer}
            className="btn w-10 h-10 p-0! relative"
            aria-label={`Cart (${mounted ? count : 0} items)`}
          >
            <ShoppingCart size={16} />
            {mounted && count > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-accent text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="btn p-2.5! md:hidden!"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-line px-4.5 pb-4 pt-2 md:hidden" aria-label="Mobile">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => { trackNavClick(item.label, item.href); setMobileOpen(false); }}
              className="flex items-center gap-2 text-muted px-3 py-2.5 rounded-xl text-sm hover:text-text-primary hover:bg-[var(--btnBg)]"
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex items-center gap-2 mt-3">
            <button
              onClick={() => {
                cycle();
                trackThemeChange(mode === "auto" ? "dark" : mode === "dark" ? "light" : "auto");
              }}
              className="btn py-2.5! px-3!"
            >
              <span>{THEME_ICON[mode]}</span>
            </button>
            <button onClick={openDrawer} className="btn py-2.5! px-3! relative">
              <ShoppingCart size={16} />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}

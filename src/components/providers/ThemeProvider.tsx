"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type ThemeMode = "auto" | "dark" | "light";

interface ThemeContextValue {
  mode: ThemeMode;
  resolved: "dark" | "light";
  cycle: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  mode: "auto",
  resolved: "light",
  cycle: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

const STORAGE_KEY = "scenesku-theme";
const ORDER: ThemeMode[] = ["auto", "dark", "light"];

function applyClass(resolved: "dark" | "light") {
  const root = document.documentElement;
  if (resolved === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "auto";
    const stored = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    return stored && ORDER.includes(stored) ? stored : "auto";
  });
  const [systemPref, setSystemPref] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  // Listen for system preference changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => {
      setSystemPref(e.matches ? "dark" : "light");
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const resolved: "dark" | "light" =
    mode === "auto" ? systemPref : mode;

  // Apply dark class whenever resolved changes
  useEffect(() => {
    applyClass(resolved);
  }, [resolved]);

  const cycle = useCallback(() => {
    setMode((prev) => {
      const next = ORDER[(ORDER.indexOf(prev) + 1) % ORDER.length];
      localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  return (
    <ThemeContext value={{ mode, resolved, cycle }}>
      {children}
    </ThemeContext>
  );
}

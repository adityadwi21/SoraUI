import { useSyncExternalStore } from "react";
import type { Language } from "../registry/html";

const KEY = "sora-docs-code-language";
const listeners = new Set<() => void>();

function read(): Language {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "html" || saved === "blade") return saved;
  } catch {
    /* Storage is off: the choice lasts until the page closes */
  }
  return "react";
}

let current: Language = typeof window === "undefined" ? "react" : read();

function choose(language: Language) {
  current = language;
  try {
    localStorage.setItem(KEY, language);
  } catch {
    /* noop */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

/** One choice for every example, kept for the next visit. */
export function useCodeLanguage() {
  const language = useSyncExternalStore(
    subscribe,
    () => current,
    () => "react" as const,
  );
  return [language, choose] as const;
}

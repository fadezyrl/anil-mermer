"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Lang = "tr" | "en";

type LanguageContextValue = {
  lang: Lang;
  toggle: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const TITLES = {
  tr: "Anil Mermer | The Moonly Hair Palace, Nişantaşı",
  en: "Anil Mermer | The Moonly Hair Palace, Istanbul",
} as const;

const DESCRIPTIONS = {
  tr: "Nişantaşı’nda imza saç ve renk tasarımı. Yalnızca randevu ile.",
  en: "Signature hair and colour in Nişantaşı, Istanbul. By appointment only.",
} as const;

const LANG_EVENT = "anil-lang";

let memoryLang: Lang | null = null;

function readLang(): Lang {
  if (memoryLang) {
    return memoryLang;
  }
  try {
    memoryLang = localStorage.getItem("l") === "en" ? "en" : "tr";
  } catch {
    memoryLang = "tr";
  }
  return memoryLang;
}

function writeLang(next: Lang) {
  memoryLang = next;
  try {
    localStorage.setItem("l", next);
  } catch {
    // Keep the in-memory language if storage is unavailable.
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LANG_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LANG_EVENT, onStoreChange);
  };
}

function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang;
  document.title = TITLES[lang];
  const meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute("content", DESCRIPTIONS[lang]);
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, (): Lang => "tr");

  useEffect(() => {
    applyDocumentLang(lang);
  }, [lang]);

  const toggle = useCallback(() => {
    writeLang(readLang() === "tr" ? "en" : "tr");
  }, []);

  const value = useMemo(() => ({ lang, toggle }), [lang, toggle]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

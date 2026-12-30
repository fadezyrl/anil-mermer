"use client";

import type { ReactNode } from "react";
import { useLanguage } from "./LanguageProvider";

export function Copy({ tr, en }: { tr: ReactNode; en: ReactNode }) {
  const { lang } = useLanguage();
  return <>{lang === "tr" ? tr : en}</>;
}

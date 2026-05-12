"use client";
import type { ReactNode } from "react";
import { TranslationsProvider } from "./TranslationsContext";

export function I18nProvider({
  locale,
  children,
}: {
  locale: string;
  children: ReactNode;
}) {
  return (
    <TranslationsProvider initialLocale={locale}>{children}</TranslationsProvider>
  );
}

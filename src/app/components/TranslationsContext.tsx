"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Translations } from "@/i18n/en";
import { en } from "@/i18n/en";
import { fr } from "@/i18n/fr";
import { pa } from "@/i18n/pa";

const resources: Record<string, Translations> = { en, fr, pa };

type TFunction = (key: string, opts?: Record<string, unknown>) => string;

function interpolate(str: string, opts?: Record<string, unknown>): string {
  if (!opts) return str;
  return str.replace(/\{\{(\w+)\}\}/g, (_, k) => String(opts[k] ?? ""));
}

function resolve(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, k) => {
    if (acc && typeof acc === "object") return (acc as Record<string, unknown>)[k];
    return undefined;
  }, obj);
}

function buildT(locale: string): TFunction {
  const dict = resources[locale] ?? en;
  return (key, opts) => {
    const val = resolve(dict, key);
    if (opts?.returnObjects) return val as unknown as string;
    if (typeof val === "string") return interpolate(val, opts);
    return key;
  };
}

interface ContextValue {
  locale: string;
  setLocale: (l: string) => void;
  t: TFunction;
}

const Ctx = createContext<ContextValue>({
  locale: "en",
  setLocale: () => {},
  t: buildT("en"),
});

export function TranslationsProvider({
  initialLocale,
  children,
}: {
  initialLocale: string;
  children: ReactNode;
}) {
  const [locale, setLocaleState] = useState(initialLocale);
  const [t, setT] = useState<TFunction>(() => buildT(initialLocale));

  function setLocale(l: string) {
    setLocaleState(l);
    setT(() => buildT(l));
  }

  return <Ctx.Provider value={{ locale, setLocale, t }}>{children}</Ctx.Provider>;
}

export function useTranslations() {
  return useContext(Ctx);
}

export type Locale = "en" | "fr" | "pa";

const SUPPORTED: readonly Locale[] = ["en", "fr", "pa"] as const;

export function detectLocale(acceptLanguage?: string | null): Locale {
  if (!acceptLanguage) return "en";
  const preferred = acceptLanguage.split(",")[0].split("-")[0].trim().toLowerCase();
  return (SUPPORTED as readonly string[]).includes(preferred)
    ? (preferred as Locale)
    : "en";
}

export const LOCALES: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
];

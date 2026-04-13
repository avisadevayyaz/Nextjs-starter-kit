export type Locale = "en" | "ur" | "ja" | "ko" | "vi" | "zh" | "zh-TW";

export const VALID_LOCALES: readonly Locale[] = [
  "en",
  "ur",
  "ja",
  "ko",
  "vi",
  "zh",
  "zh-TW",
] as const;

export const DEFAULT_LOCALE: Locale = "en";

export function isValidLocale(
  value: string | null | undefined,
): value is Locale {
  return (
    value !== null &&
    value !== undefined &&
    VALID_LOCALES.includes(value as Locale)
  );
}

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "zh", label: "简体中文" },
  { code: "zh-TW", label: "繁體中文" },
  { code: "ko", label: "한국어" },
  { code: "ja", label: "日本語" },
  { code: "ur", label: "اردو" },
  { code: "vi", label: "Tiếng Việt" },
];

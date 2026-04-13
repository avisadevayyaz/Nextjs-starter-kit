"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
  useEffect,
} from "react";
import { DEFAULT_LOCALE, isValidLocale, Locale } from "./i18n-utils";
import { SpinnerLoader } from "@/components/ui/spinnerloader";
import type { AbstractIntlMessages } from "next-intl";
import { NextIntlClientProvider } from "next-intl";
import { getCookieKey } from "../config/brand";
import { getMessages } from "./get-messages";

function getStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;

  const stored = window.localStorage.getItem(getCookieKey("locale"));
  return isValidLocale(stored) ? stored : DEFAULT_LOCALE;
}

function setCookie(value: string) {
  if (typeof document === "undefined") return;
  document.cookie = `${getCookieKey("locale")}=${value}; path=/; max-age=${60 * 60 * 24 * 365}`;
}

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside I18nProvider");
  }
  return ctx;
}

type I18nProviderProps = {
  children: ReactNode;
  initialLocale?: Locale;
  initialMessages?: AbstractIntlMessages;
};

export function I18nProvider({
  children,
  initialLocale,
  initialMessages,
}: I18nProviderProps) {

  const [messages, setMessages] = useState<AbstractIntlMessages>(initialMessages || {});
  const [locale, setLocale] = useState<Locale>(initialLocale || DEFAULT_LOCALE);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {

    const storedLocale = getStoredLocale();
    if (storedLocale !== locale) {
      setLocale(storedLocale);
      setCookie(storedLocale);
      getMessages(storedLocale).then(setMessages);
    } else if (!initialMessages) {
      getMessages(locale).then(setMessages);
    } else {
      if (typeof document !== "undefined") {
        setCookie(locale);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.documentElement.dir = locale === "ur" ? "rtl" : "ltr";
    }
  }, [locale]);


  useEffect(() => {
    if (!mounted || typeof window === "undefined") return;
    window.localStorage.setItem(getCookieKey("locale"), locale);
    getMessages(locale).then(setMessages);
    setCookie(locale);
  }, [locale, mounted]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
    }),
    [locale],
  );

  if (!mounted) {
    const loadingMessage = (initialMessages as any)?.loadingpage || "LOADING...";
    // return <SpinnerLoader text={loadingMessage} />
  }

  return (
    <I18nContext.Provider value={value}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        {children}
      </NextIntlClientProvider>
    </I18nContext.Provider>
  );
}
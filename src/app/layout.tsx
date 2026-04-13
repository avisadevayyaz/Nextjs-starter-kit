import { ThemeScript } from "@/features/theme/components/theme-script";
import { brandConfig, getCookieKey } from "@/config/brand";
import { isValidLocale, Locale } from "@/i18n/i18n-utils";
import { I18nProvider } from "@/i18n/i18n-provider";
import { getMessages } from "@/i18n/get-messages";
import { Toaster } from "@/components/ui/sonner";
import { Inter } from "next/font/google";
import { Providers } from "@/providers";
import { cookies } from "next/headers";
import type { Metadata } from "next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: `${brandConfig.name} `,
  description: brandConfig.welcomeMessage,
  icons: {
    icon: "/images/logos/logo-cat.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const cookieStore = await cookies();
  const theme = cookieStore.get(`${brandConfig.storagePrefix}_theme`)?.value || "light";
  const themeScript = await ThemeScript();

  const localeCookie = cookieStore.get(getCookieKey("locale"))?.value;
  const initialLocale: Locale = isValidLocale(localeCookie) ? localeCookie : "en";

  const initialMessages = await getMessages(initialLocale);
  const directionL = initialLocale === "ur" ? "rtl" : "ltr";

  return (
    <html lang="en" dir={directionL} className={theme} suppressHydrationWarning >
      <head>{themeScript}</head>
      <body
        className={`${inter.className} font-sans antialiased`}
      >
        <I18nProvider initialLocale={initialLocale} initialMessages={initialMessages}>
          <Providers>
            {children}
            <Toaster  position="top-right" richColors/>
          </Providers>
        </I18nProvider>

      </body>
    </html>
  );
}

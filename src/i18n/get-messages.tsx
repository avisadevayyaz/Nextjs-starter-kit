
import type { AbstractIntlMessages } from "next-intl";
import { Locale } from "./i18n-utils";

export async function getMessages(
    locale: Locale
): Promise<AbstractIntlMessages> {
    switch (locale) {
        case "en":
            return (await import("./messages/en.json")).default as unknown as AbstractIntlMessages;
        case "ur":
            return (await import("./messages/ur.json")).default as unknown as AbstractIntlMessages;
        case "ja":
            return (await import("./messages/ja.json")).default as unknown as AbstractIntlMessages;
        case "ko":
            return (await import("./messages/ko.json")).default as unknown as AbstractIntlMessages;
        case "vi":
            return (await import("./messages/vi.json")).default as unknown as AbstractIntlMessages;
        case "zh":
            return (await import("./messages/zh.json")).default as unknown as AbstractIntlMessages;
        case "zh-TW":
            return (await import("./messages/zh_TW.json")).default as unknown as AbstractIntlMessages;
        default:
            return (await import("./messages/en.json")).default as unknown as AbstractIntlMessages;
    }
}
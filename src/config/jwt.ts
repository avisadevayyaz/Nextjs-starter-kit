import { getCookieKey, getStorageKey } from "@/config/brand";

export const JWT_KEYS = {
    ACCESS_TOKEN: "access_token",
    REFRESH_TOKEN: "refresh_token",
} as const;

export const clearJwtTokensFromStorage = (): void => {
    if (typeof window === "undefined") return;
    try {
        localStorage.removeItem(getStorageKey(JWT_KEYS.ACCESS_TOKEN));
        localStorage.removeItem(getStorageKey(JWT_KEYS.REFRESH_TOKEN));
        document.cookie = `${getCookieKey(JWT_KEYS.ACCESS_TOKEN)}=; path=/; max-age=0`;
        document.cookie = `${getCookieKey(JWT_KEYS.REFRESH_TOKEN)}=; path=/; max-age=0`;
    } catch {
    }
};

export const saveJwtTokensToStorage = (accessToken: string, refreshToken: string): void => {
    if (typeof window === "undefined") return;

    try {
        localStorage.setItem(getStorageKey(JWT_KEYS.ACCESS_TOKEN), accessToken);
        localStorage.setItem(getStorageKey(JWT_KEYS.REFRESH_TOKEN), refreshToken);

        const isProduction = process.env.NODE_ENV === "production";
        const cookieOptions = `path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Strict${isProduction ? "; Secure" : ""}`;

        document.cookie = `${getCookieKey(JWT_KEYS.ACCESS_TOKEN)}=${accessToken}; ${cookieOptions}`;
        document.cookie = `${getCookieKey(JWT_KEYS.REFRESH_TOKEN)}=${refreshToken}; ${cookieOptions}`;
    } catch {
    }
};

export const getAccessToken = (): string | null => {
    if (typeof window === "undefined") return null;
    try {
        return localStorage.getItem(getStorageKey(JWT_KEYS.ACCESS_TOKEN));
    } catch {
        return null;
    }
};

export const getRefreshToken = (): string | null => {
    if (typeof window === "undefined") return null;
    try {
        return localStorage.getItem(getStorageKey(JWT_KEYS.REFRESH_TOKEN));
    } catch {
        return null;
    }
};

export const getUserId = (): string | null => {
    if (typeof window === "undefined") return null;
    try {
        const stored = localStorage.getItem("auth-storage");
        const parsedStored = stored ? JSON.parse(stored) : null;
        const admin = parsedStored?.state?.admin;

        if (admin) {
            return admin?._id || null;
        }
        return null;
    } catch {
        return null;
    }
};
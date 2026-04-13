import { getCookieKey } from "@/config/brand";
import { JWT_KEYS } from "@/config/jwt";
import { cookies } from "next/headers";

export async function getServerAccessToken(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get(getCookieKey(JWT_KEYS.ACCESS_TOKEN));
    return tokenCookie?.value || null;
  } catch (error) {
    console.error("Failed to get access token from cookie:", error);
    return null;
  }
}
import { User } from "@/features/user/types/types";
import { getCookieKey } from "@/config/brand";
import { cookies } from "next/headers";

export async function getServerAuthUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    const userCookie = cookieStore.get(getCookieKey("auth_user"))?.value;
    if (!userCookie) {
      return null;
    }
    const decoded = decodeURIComponent(userCookie);
    const user = JSON.parse(decoded) as User;
    return user;
  } catch (error) {
    console.error("Failed to parse user from cookie:", error);
    return null;
  }
}
export async function getServerUserId(): Promise<string | null> {
  const user = await getServerAuthUser();
  return user?._id || user?.id || null;
}
export async function getServerUserEmail(): Promise<string | null> {
  const user = await getServerAuthUser();
  return user?.email || null;
}

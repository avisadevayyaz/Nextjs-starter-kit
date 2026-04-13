export const brandConfig = {
  name: "Admin Starter",
  company: "Your Company",
  fullName: "Admin Panel",
  tagline: "Powered by Next.js",
  welcomeMessage: "Welcome to your admin panel",
  logoInitial: "AS",
  storagePrefix: "admin_still_blinking",
} as const;

export type BrandConfig = typeof brandConfig;

export function getStorageKey(key: string): string {
  return `${brandConfig.storagePrefix}_${key}`;
}

export function getCookieKey(key: string): string {
  return `${brandConfig.storagePrefix}_${key}`;
}

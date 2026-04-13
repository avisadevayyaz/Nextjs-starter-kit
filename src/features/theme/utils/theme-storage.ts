import { getStorageKey } from "@/config/brand";
import { secureStorageUtils } from "@/lib/secure-storage";
import type { ThemeConfig } from "../types/theme.types";
import { getPresetThemes, isPresetTheme } from "../constants/theme-presets";

const STORAGE_KEY = getStorageKey("themes");

export function loadThemes(): ThemeConfig[] {
  const stored = secureStorageUtils.getItem<ThemeConfig[]>(STORAGE_KEY);
  const presets = getPresetThemes();

  if (!stored || stored.length === 0) {
    return presets;
  }

  const customThemes = stored
    .filter((theme) => !presets.some((p) => p.id === theme.id))
    .map((theme) => ({
      ...theme,
      createdAt: new Date(theme.createdAt),
      updatedAt: new Date(theme.updatedAt),
    }));

  return [...presets, ...customThemes];
}

export function saveThemes(themes: ThemeConfig[]): void {
  const customThemes = themes.filter((theme) => !isPresetTheme(theme.id));
  secureStorageUtils.setItem(STORAGE_KEY, customThemes);
}

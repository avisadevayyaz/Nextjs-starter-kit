import { MenuItem } from "@/components/layout/menu-items";
import { type ClassValue, clsx } from "clsx";
import moment from "moment";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export const formatUserDate = (dateStr: string | number | null | undefined) => {
  if (!dateStr) return "N/A";
  return moment(dateStr).format("MMM DD, YYYY");
};

export type BreadcrumbItem = {
  title: string;
  href?: string; 
};

export const findMenuPathByPath = (
  items: MenuItem[],
  pathname: string,
  parents: MenuItem[] = []
): MenuItem[] | undefined => {
  for (const item of items) {
    const currentPath = [...parents, item];

    if (
      item.href &&
      (pathname === item.href || pathname.startsWith(item.href + "/"))
    ) {
      return currentPath;
    }

    if (item.children) {
      const childPath = findMenuPathByPath(item.children, pathname, currentPath);
      if (childPath) return childPath;
    }
  }

  return undefined;
};

export const getBreadcrumbItems = (
  items: MenuItem[],
  pathname: string
): BreadcrumbItem[] => {
  const extra: Record<
    string,
    { basePath: string; label?: string }
  > = {
    "/user/profile": {
      basePath: "/user/users",
      label: "Profile",
    },
    "/user/alert-users-details": {
      basePath: "/user/alert-users",
      label: "Alert User Details",
    },
  };

  const extraConfig = extra[pathname];

  if (extraConfig) {
    const baseTrail = findMenuPathByPath(items, extraConfig.basePath) ?? [];
    const baseItems: BreadcrumbItem[] = baseTrail.map((item) => ({
      title: item.title,
      href: item.href,
    }));

    const last: BreadcrumbItem = {
      title: extraConfig.label ?? pathname.split("/").filter(Boolean).pop()!,
      href: pathname,
    };

    return [...baseItems, last];
  }

  const trail = findMenuPathByPath(items, pathname) ?? [];
  return trail.map((item) => ({
    title: item.title,
    href: item.href,
  }));
};

export const getBreadcrumbTitles = (
  items: MenuItem[],
  pathname: string
): string[] => {
  return getBreadcrumbItems(items, pathname).map((b) => b.title);
};


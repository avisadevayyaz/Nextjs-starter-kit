"use client";

import { MenuItem } from "@/components/layout/menu-items";
import { cn, getBreadcrumbItems } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Link from "next/link";

type PageBreadcrumbsProps = {
  menuItems: MenuItem[];
  fallbackLabel?: string;
};

export function PageBreadcrumbs({
  menuItems,
  fallbackLabel = "Dashboard",
}: PageBreadcrumbsProps) {
  const pathname = usePathname();
  const breadcrumbs = getBreadcrumbItems(menuItems, pathname);
  const hasBreadcrumbs = breadcrumbs.length > 0;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 text-sm">
        {!hasBreadcrumbs && (
          <li>
            <span className="font-semibold text-primary">
              {fallbackLabel}
            </span>
          </li>
        )}

        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;

          return (
            <li key={index} className="flex items-center gap-1">
              {index > 0 && (
                <span className="text-muted-foreground mx-1">
                  &gt;
                </span>
              )}

              {isLast ? (
                <span className="text-sm font-semibold text-primary">
                  {crumb.title}
                </span>
              ) : (
                <Link
                  href={crumb.href ?? "#"}
                  className={cn(
                    "text-sm",
                    "text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                  )}
                >
                  {crumb.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
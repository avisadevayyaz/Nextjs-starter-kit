"use client"

import { brandConfig } from "@/config/brand"

export function DashboardFooter() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-card border-t border-border px-6 py-4.5">
            <div className="flex items-center justify-center">
                <p className="text-sm text-muted-foreground">
                    © {currentYear} <span className="text-primary">{brandConfig.name}</span>. All rights reserved.
                </p>
            </div>
        </footer>
    )
}
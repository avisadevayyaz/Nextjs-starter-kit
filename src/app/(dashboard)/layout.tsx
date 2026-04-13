"use client";

import { DashboardSidebar } from '@/components/layout/dashboard-sidebar';
import { DashboardFooter } from '@/components/layout/dashboard-footer';
import { DashboardHeader } from '@/components/layout/dashboard-header';
import { SidebarProvider } from '@/components/ui/sidebar'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <SidebarProvider className='flex overflow-hidden w-screen'>
            <DashboardSidebar />
            <div className="flex flex-1 flex-col overflow-hidden">
                <DashboardHeader />
                <main className="flex-1 overflow-y-auto bg-accent p-6">
                    {children}
                </main>
                <DashboardFooter />
            </div>
        </SidebarProvider>
    )
}
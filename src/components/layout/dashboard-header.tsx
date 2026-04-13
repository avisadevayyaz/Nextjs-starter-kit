"use client"

import { ThemeEditor } from '@/features/theme/components/theme-editor'
import { PageBreadcrumbs } from '../common/other/page-breadcrumbs'
import { LanguageDropdown } from '../common/other/language'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { dashboardMenuItems } from './menu-items'
import { Button } from '@/components/ui/button'
import { Bell } from 'lucide-react'
import { useState } from 'react'

export function DashboardHeader() {

    const [isLangOpen, setIsLangOpen] = useState(false);

    return (
        <header className="bg-card flex w-full h-15 items-center justify-between border-b border-border px-6">
            <div className="flex items-center gap-4">
                <SidebarTrigger className='hover:text-primary'/>
                <PageBreadcrumbs menuItems={dashboardMenuItems} fallbackLabel="Dashboard" />
            </div>

            <div className="flex items-center gap-2 ">
                <Button variant="ghost" size="icon" className='border cursor-pointer' title="Notifications">
                    <Bell className="h-5 w-5" />
                </Button>
                <ThemeEditor />
                <LanguageDropdown isOpen={isLangOpen} onOpenChange={setIsLangOpen} />
            </div>
        </header>
    )
}
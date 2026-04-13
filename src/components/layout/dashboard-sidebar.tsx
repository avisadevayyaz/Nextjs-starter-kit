"use client"

import {
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarMenuButton,
    SidebarSeparator,
    SidebarMenuItem,
    SidebarContent,
    SidebarMenuSub,
    SidebarHeader,
    SidebarFooter,
    SidebarMenu,
    useSidebar,
    Sidebar,
} from '@/components/ui/sidebar'
import { ChevronRight, LogOut, CheckCircle2 } from 'lucide-react'
import { selectAuthLogout } from '@/store/auth/auth-selectors'
import { useAuthStore } from '@/store/auth/auth-store'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import ConfirmDialog from '../common/dialogs/ConfirmDialog'
import * as Collapsible from '@radix-ui/react-collapsible'
import { usePathname, useRouter } from 'next/navigation'
import Image from 'next/image'
import { dashboardMenuItems, MenuItem } from './menu-items'
import { Button } from '@/components/ui/button'
import { images } from '@/config/images'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { brandConfig } from '@/config/brand'
import { getBreadcrumbItems } from '@/lib/utils'

export function DashboardSidebar() {
    const pathname = usePathname()
    const { state } = useSidebar()
    const isCollapsed = state === "collapsed"

    const activeTitles = new Set(
        getBreadcrumbItems(dashboardMenuItems, pathname).map((b) => b.title)
    )

    const isItemActive = (item: MenuItem): boolean => {
        return activeTitles.has(item.title)
    }

    return (
        <Sidebar collapsible="icon" className={`${isCollapsed ? 'text-primary' : ''}`}>
            <SidebarHeader className="bg-card h-15 border-b border-sidebar-border p-4">
                <div className={`flex items-center gap-2 ${isCollapsed ? 'justify-center' : ''}`}>
                    <Image
                        src={images.logos.logo}
                        alt="logo"
                        className="h-8 w-8 shrink-0"
                        width={32}
                        height={32}
                    />
                    {!isCollapsed && (
                        <div className="flex flex-col min-w-0">
                            <span className="text-sm font-semibold truncate">{brandConfig.name}</span>
                            <span className="text-xs text-muted-foreground truncate">{brandConfig.tagline}</span>
                        </div>
                    )}
                </div>
            </SidebarHeader>

            <SidebarContent className='overflow-y-auto overflow-x-hidden py-2'>
                <SidebarMenu>
                    {dashboardMenuItems.map((item) => {
                        const hasChildren = item.children && item.children.length > 0
                        const isActive = isItemActive(item)

                        if (hasChildren) {
                            return (
                                <CollapsibleMenu
                                    key={item.title}
                                    item={item}
                                    pathname={pathname}
                                    activeTitles={activeTitles}
                                />
                            )
                        }

                        return (
                            <SidebarMenuItem key={item.href || item.title}>
                                <SidebarMenuButton
                                    asChild
                                    isActive={isActive}
                                    tooltip={item.title}
                                    className=''
                                >
                                    <Link className={`px-4! rounded-2xl ${pathname === item.href ? 'text-primary!' : ''}`} href={item.href || '#'}>
                                        <item.icon className="h-4 w-4" />
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu>
            </SidebarContent>
            <div className='overflow-hidden'>
                <SidebarSeparator className='' />
            </div>
            <SidebarFooter className="p-0">
                <UserProfileSection />
            </SidebarFooter>
        </Sidebar>
    )
}

function UserProfileSection() {
    const { state } = useSidebar()
    const isCollapsed = state === "collapsed"

    const logout = selectAuthLogout();
    const router = useRouter();
    const [isLogoutOpen, setIsLogoutOpen] = useState(false);
    const [sessionExpiredOpen, setSessionExpiredOpen] = useState(false);

    useEffect(() => {
        const handler = () => {
            setSessionExpiredOpen(true);
        };

        window.addEventListener("session-expired", handler);

        return () => {
            window.removeEventListener("session-expired", handler);
        };
    }, []);

    const handleConfirmLogout = () => {
        logout();
        setIsLogoutOpen(false);
        router.push("/auth/login");
    };

    const admin = useAuthStore((state) => state.admin);

    const user = {
        name: admin?.name || "Admin",
        email: admin?.email || "admin@example.com",
        avatar: admin?.profileUrl || null,
    };

    if (isCollapsed) {
        return (
            <>
                <div className="flex items-center justify-center w-full">
                    <DropdownMenu.Root>
                        <DropdownMenu.Trigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="cursor-pointer h-10 w-10 rounded-full"
                            >
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="h-10 w-10 rounded-full object-cover"
                                    />
                                ) : (
                                    <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold text-sm">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                            </Button>
                        </DropdownMenu.Trigger>
                        <DropdownMenu.Portal>
                            <DropdownMenu.Content
                                className="min-w-200px bg-popover border border-border rounded-md shadow-lg p-1 z-50"
                                side="right"
                                align="end"
                                sideOffset={8}
                            >
                                <DropdownMenu.Item className="px-2 py-1.5 rounded-sm outline-none cursor-default">
                                    <div className="flex items-center gap-2">
                                        {user.avatar ? (
                                            <img
                                                src={user.avatar}
                                                alt={user.name}
                                                className="h-8 w-8 rounded-full"
                                            />
                                        ) : (
                                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-semibold text-xs">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-sm font-medium truncate">{user.name}</span>
                                            <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                                        </div>
                                    </div>
                                </DropdownMenu.Item>
                                <DropdownMenu.Separator className="h-px bg-border my-1" />
                                <DropdownMenu.Item className="px-2 py-1.5 rounded-sm outline-none cursor-pointer hover:bg-accent flex items-center gap-2 text-sm" asChild>
                                    <Link href="/admin/profile">
                                        <CheckCircle2 className="h-4 w-4" />
                                        Profile
                                    </Link>
                                </DropdownMenu.Item>
                                <DropdownMenu.Separator className="h-px bg-border my-1" />
                                <DropdownMenu.Item
                                    className="px-2 py-1.5 rounded-sm outline-none cursor-pointer hover:bg-accent flex items-center gap-2 text-sm text-destructive focus:text-destructive"
                                    onClick={() => setIsLogoutOpen(true)}
                                >
                                    <LogOut className="h-4 w-4" />
                                    Log out
                                </DropdownMenu.Item>
                            </DropdownMenu.Content>
                        </DropdownMenu.Portal>
                    </DropdownMenu.Root>
                </div>

                <ConfirmDialog
                    description="Are you sure you want to log out from your admin account?"
                    onCancel={() => setIsLogoutOpen(false)}
                    onConfirm={handleConfirmLogout}
                    onOpenChange={setIsLogoutOpen}
                    confirmButtonText="Confirm"
                    cancelButtonText="Cancel"
                    open={isLogoutOpen}
                    title="Log out"
                />

                {sessionExpiredOpen && (
                    <ConfirmDialog
                        description="Your session has expired. Please login again."
                        onCancel={() => setSessionExpiredOpen(false)}
                        onOpenChange={setSessionExpiredOpen}
                        preventCloseOnOutsideClick={true}
                        onConfirm={handleConfirmLogout}
                        confirmButtonText="Confirm"
                        cancelButtonText="Cancel"
                        open={sessionExpiredOpen}
                        title="Session expired"
                    />
                )}
            </>

        )
    }

    return (
        <div className="w-full min-w-0">

            <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                    <Button
                        variant="ghost"
                        className="cursor-pointer w-full justify-start gap-3 h-auto p-2 hover:bg-sidebar-accent rounded-md"
                    >
                        {user.avatar ? (
                            <img
                                src={user.avatar}
                                alt={user.name}
                                className="h-10 w-10 rounded-full object-cover shrink-0"
                            />
                        ) : (
                            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold text-sm shrink-0">
                                {user.name.charAt(0).toUpperCase()}
                            </div>
                        )}
                        <div className="flex-1 text-left min-w-0">
                            <p className="text-sm font-medium truncate">{user.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                    </Button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                    <DropdownMenu.Content
                        className="cursor-pointer min-w-200px bg-popover border border-border rounded-md shadow-lg p-1 z-50"
                        side="right"
                        align="end"
                        sideOffset={8}
                    >
                        <DropdownMenu.Item className="px-2 py-1.5 rounded-sm outline-none cursor-default">
                            <div className="flex items-center gap-2">
                                {user.avatar ? (
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="h-8 w-8 rounded-full"
                                    />
                                ) : (
                                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-white font-semibold text-xs">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <div className="flex flex-col min-w-0">
                                    <span className="text-sm font-medium truncate">{user.name}</span>
                                    <span className="text-xs text-muted-foreground truncate">{user.email}</span>
                                </div>
                            </div>
                        </DropdownMenu.Item>
                        <DropdownMenu.Separator className="h-px bg-border my-1" />
                        <DropdownMenu.Item className="px-2 py-1.5 rounded-sm outline-none cursor-pointer hover:bg-accent flex items-center gap-2 text-sm" asChild>
                            <Link href="/admin/profile">
                                <CheckCircle2 className="h-4 w-4" />
                                Profile
                            </Link>
                        </DropdownMenu.Item>
                        <DropdownMenu.Separator className="h-px bg-border my-1" />
                        <DropdownMenu.Item
                            className="px-2 py-1.5 rounded-sm outline-none cursor-pointer hover:bg-accent flex items-center gap-2 text-sm text-destructive focus:text-destructive"
                            onClick={() => setIsLogoutOpen(true)}
                        >
                            <LogOut className="h-4 w-4" />
                            Log out
                        </DropdownMenu.Item>
                    </DropdownMenu.Content>
                </DropdownMenu.Portal>
            </DropdownMenu.Root>

            <ConfirmDialog
                description="Are you sure you want to log out from your admin account?"
                onCancel={() => setIsLogoutOpen(false)}
                onConfirm={handleConfirmLogout}
                onOpenChange={setIsLogoutOpen}
                confirmButtonText="Confirm"
                cancelButtonText="Cancel"
                open={isLogoutOpen}
                title="Log out"
            />

            {sessionExpiredOpen && (
                <ConfirmDialog
                    description="Your session has expired. Please login again."
                    onCancel={() => setSessionExpiredOpen(false)}
                    onConfirm={handleConfirmLogout}
                    onOpenChange={setSessionExpiredOpen}
                    confirmButtonText="Confirm"
                    cancelButtonText="Cancel"
                    open={sessionExpiredOpen}
                    title="Session expired"
                />
            )}
        </div>
    )
}

function CollapsibleMenu({
    item,
    pathname,
    depth = 0,
    activeTitles,
}: {
    item: MenuItem
    pathname: string
    depth?: number
    activeTitles: Set<string>
}) {
    const { state } = useSidebar()
    const isCollapsed = state === "collapsed"

    const isParentActive = activeTitles.has(item.title)

    const isRecursiveItemActive = (it: MenuItem): boolean => {
        if (it.href === pathname) return true
        if (it.children) return it.children.some((child: MenuItem) => isRecursiveItemActive(child))
        return false
    }

    const [open, setOpen] = useState(() => isRecursiveItemActive(item))

    if (isCollapsed && depth === 0) {
        return (
            <SidebarMenuItem className='px-'>
                <SidebarMenuButton
                    isActive={isParentActive}
                    tooltip={item.title}
                    className={`x-2! ${isParentActive ? 'text-primary!' : ''}`}
                >
                    <item.icon className="h-4 w-4" />
                    <span>{item.title}</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        )
    }

    const MenuItemComp = depth === 0 ? SidebarMenuItem : SidebarMenuSubItem;
    const MenuButtonComp = depth === 0 ? SidebarMenuButton : SidebarMenuSubButton;

    return (
        <Collapsible.Root open={open} onOpenChange={setOpen}>
            <MenuItemComp className='!'>
                <Collapsible.Trigger asChild>
                    <MenuButtonComp
                        className={`${isParentActive ? 'text-primary!' : ''} ${depth === 0 ? 'px-4' : 'px-4'} cursor-pointer`}
                        isActive={isParentActive}
                    >
                        <item.icon className="h-4 w-4" />
                        <span >{item.title}</span>
                        <ChevronRight
                            className={`ml-auto h-4 w-4 transition-transform duration-200 ${open ? 'rotate-90' : ''
                                }`}
                        />
                    </MenuButtonComp>
                </Collapsible.Trigger>

                <Collapsible.Content>
                    <SidebarMenuSub>
                        {item.children?.map((child) => {
                            const hasChildren = child.children && child.children.length > 0
                            const isChildActive = activeTitles.has(child.title)

                            if (hasChildren) {
                                return (
                                    <CollapsibleMenu
                                        activeTitles={activeTitles}
                                        key={child.title}
                                        item={child}
                                        pathname={pathname}
                                        depth={depth + 1}
                                    />
                                )
                            }

                            return (
                                <SidebarMenuSubItem key={child.href || child.title}>
                                    <SidebarMenuSubButton className='px-4' asChild isActive={isChildActive}>
                                        <Link
                                            className={`${isChildActive ? 'text-primary!' : ''}`}
                                            href={child.href || '#'}>
                                            <child.icon className={`h-4 w-4 ${isChildActive ? 'text-primary!' : ''}`} />
                                            <span>{child.title}</span>
                                        </Link>
                                    </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                            )
                        })}
                    </SidebarMenuSub>
                </Collapsible.Content>
            </MenuItemComp>
        </Collapsible.Root>
    )
}

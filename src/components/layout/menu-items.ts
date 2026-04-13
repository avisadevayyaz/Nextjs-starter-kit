import {
    LayoutDashboard,
    UserCircle,
    LucideIcon,
    Settings,
    Users,
    Skull,
    Plus,
    List,
} from 'lucide-react'

export interface MenuItem {
    title: string
    icon: LucideIcon
    href?: string
    children?: MenuItem[]
}

export const dashboardMenuItems: MenuItem[] = [
    {
        title: 'Dashboard',
        icon: LayoutDashboard,
        href: '/dashboard',
    },
    {
        title: 'Users',
        icon: Users,
        children: [
            {
                title: 'All Users',
                icon: Users,
                href: '/user/users',
            },
            {
                title: 'Death Users',
                icon: Skull,
                href: '/user/death-users',
            },
        ],
    },
    {
        title: 'Memberships',
        icon: Settings,
        children: [
            {
                title: 'Create Membership',
                icon: Plus,
            },
            {
                title: 'Manage Memberships',
                icon: List,
            },
        ],
    },
]
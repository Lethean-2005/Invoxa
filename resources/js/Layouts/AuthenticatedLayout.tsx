import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState } from 'react';
import {
    HomeIcon,
    UsersIcon,
    DocumentTextIcon,
    ChartBarIcon,
    CogIcon,
    CreditCardIcon,
    Bars3Icon,
    XMarkIcon,
    ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';

interface NavItem {
    name: string;
    href: string;
    routeName: string;
    icon: React.ForwardRefExoticComponent<React.SVGProps<SVGSVGElement>>;
}

const navigation: NavItem[] = [
    { name: 'Dashboard', href: '/dashboard', routeName: 'dashboard', icon: HomeIcon },
    { name: 'Clients', href: '/clients', routeName: 'clients.*', icon: UsersIcon },
    { name: 'Invoices', href: '/invoices', routeName: 'invoices.*', icon: DocumentTextIcon },
    { name: 'Reports', href: '/reports', routeName: 'reports.*', icon: ChartBarIcon },
    { name: 'Settings', href: '/settings', routeName: 'settings.*', icon: CogIcon },
    { name: 'Subscription', href: '/subscription', routeName: 'subscription.*', icon: CreditCardIcon },
];

export default function AuthenticatedLayout({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isActive = (routeName: string) => {
        try {
            return route().current(routeName);
        } catch {
            return false;
        }
    };

    const sidebarContent = (
        <>
            <div className="flex h-16 shrink-0 items-center px-6">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500">
                        <DocumentTextIcon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-xl font-bold text-white">Invoxa</span>
                </Link>
            </div>

            <nav className="mt-4 flex flex-1 flex-col px-3">
                <ul className="flex flex-1 flex-col gap-1">
                    {navigation.map((item) => {
                        const active = isActive(item.routeName);
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={`group flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                                        active
                                            ? 'bg-gray-800 text-white'
                                            : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                    }`}
                                >
                                    <item.icon className="h-5 w-5 shrink-0" />
                                    {item.name}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="border-t border-gray-700 p-4">
                <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-700 text-sm font-medium text-white">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-white">{user.name}</p>
                        <p className="truncate text-xs text-gray-400">{user.email}</p>
                    </div>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="rounded-md p-1.5 text-gray-400 hover:bg-gray-800 hover:text-white"
                        title="Log out"
                    >
                        <ArrowRightOnRectangleIcon className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 lg:hidden">
                    <div
                        className="fixed inset-0 bg-gray-900/80"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <div className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-gray-900">
                        <div className="absolute right-0 top-0 -mr-12 pt-4">
                            <button
                                type="button"
                                className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none"
                                onClick={() => setSidebarOpen(false)}
                            >
                                <XMarkIcon className="h-6 w-6 text-white" />
                            </button>
                        </div>
                        {sidebarContent}
                    </div>
                </div>
            )}

            {/* Desktop sidebar */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:z-30 lg:flex lg:w-64 lg:flex-col">
                <div className="flex grow flex-col overflow-y-auto bg-gray-900">
                    {sidebarContent}
                </div>
            </div>

            {/* Main content */}
            <div className="lg:pl-64">
                {/* Mobile top bar */}
                <div className="sticky top-0 z-20 flex h-14 items-center gap-x-4 border-b border-gray-200 bg-white px-4 shadow-sm lg:hidden">
                    <button
                        type="button"
                        className="-m-2.5 p-2.5 text-gray-700"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Bars3Icon className="h-6 w-6" />
                    </button>
                    <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500">
                            <DocumentTextIcon className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-lg font-bold text-gray-900">Invoxa</span>
                    </div>
                </div>

                {header && (
                    <header className="border-b border-gray-200 bg-white">
                        <div className="px-4 py-6 sm:px-6 lg:px-8">
                            {header}
                        </div>
                    </header>
                )}

                <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
            </div>
        </div>
    );
}

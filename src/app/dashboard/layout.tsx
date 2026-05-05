"use client";

import { Button } from "@/components/ui/button";
import { useCurrentUser, useLogout } from "@/hooks/useAuth";
import { useAuthStore } from "@/store";
import {
    Bell,
    Briefcase,
    FileText,
    Home,
    LayoutDashboard,
    LogOut,
    Menu,
    MessageSquare,
    Settings,
    User,
    X,
    ChevronLeft,
    Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const clientNav = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/jobs", label: "My Jobs", icon: Briefcase },
    { href: "/dashboard/proposals", label: "Proposals", icon: FileText },
    { href: "/dashboard/contracts", label: "Contracts", icon: FileText },
    { href: "/dashboard/chat", label: "Messages", icon: MessageSquare },
    { href: "/dashboard/profile", label: "Profile", icon: User },
];

const freelancerNav = [
    { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
    { href: "/dashboard/browse-jobs", label: "Browse Jobs", icon: Briefcase },
    { href: "/dashboard/proposals", label: "My Proposals", icon: FileText },
    { href: "/dashboard/contracts", label: "Contracts", icon: FileText },
    { href: "/dashboard/chat", label: "Messages", icon: MessageSquare },
    { href: "/dashboard/profile", label: "Profile", icon: User },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, isAuthenticated } = useAuthStore();
    const logoutMutation = useLogout();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const { data: currentUser, isLoading } = useCurrentUser();

    const nav =
        (currentUser || user)?.role === "FREELANCER"
            ? freelancerNav
            : clientNav;

    useEffect(() => {
        if (!isLoading && !currentUser && !isAuthenticated) {
            router.push("/login");
        }
    }, [isLoading, currentUser, isAuthenticated, router]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-muted/20 via-background to-muted/10">
            {/* Sidebar - Desktop */}
            <aside
                className={`fixed left-0 top-0 z-40 h-screen transition-all duration-300 ${
                    sidebarOpen ? "w-64" : "w-20"
                } hidden lg:block`}
            >
                <div className="flex h-full flex-col border-r bg-card/50 backdrop-blur-xl">
                    {/* Logo */}
                    <div className="flex h-16 items-center justify-between px-4 border-b">
                        <Link href="/" className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/25">
                                <Zap className="w-5 h-5 text-primary-foreground" />
                            </div>
                            {sidebarOpen && (
                                <span className="text-lg font-bold">
                                    OutSource<span className="text-primary">X</span>
                                </span>
                            )}
                        </Link>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="h-8 w-8"
                        >
                            <ChevronLeft className={`h-4 w-4 transition-transform ${!sidebarOpen ? 'rotate-180' : ''}`} />
                        </Button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                                    pathname === item.href
                                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                }`}
                            >
                                <item.icon className="h-5 w-5 flex-shrink-0" />
                                {sidebarOpen && <span>{item.label}</span>}
                            </Link>
                        ))}
                    </nav>

                    {/* User Section */}
                    <div className="border-t p-3">
                        <div className={`flex items-center gap-3 ${!sidebarOpen ? 'justify-center' : ''}`}>
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                                <span className="text-sm font-semibold text-primary">
                                    {(currentUser || user)?.name?.charAt(0) || "U"}
                                </span>
                            </div>
                            {sidebarOpen && (
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">
                                        {(currentUser || user)?.name || "User"}
                                    </p>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {(currentUser || user)?.email || "user@example.com"}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="sticky top-0 z-30 lg:hidden bg-background/80 backdrop-blur-xl border-b">
                <div className="flex h-16 items-center justify-between px-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                            <Zap className="w-4 h-4 text-primary-foreground" />
                        </div>
                        <span className="text-lg font-bold">
                            OutSource<span className="text-primary">X</span>
                        </span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </Button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 top-16 z-20 bg-background/95 backdrop-blur-xl">
                    <nav className="flex flex-col p-4 space-y-1">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ${
                                    pathname === item.href
                                        ? "bg-primary text-primary-foreground"
                                        : "text-muted-foreground hover:bg-muted"
                                }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.label}
                            </Link>
                        ))}
                        <hr className="my-4 border-border" />
                        <Button
                            variant="ghost"
                            onClick={() => {
                                logoutMutation.mutate();
                                setMobileMenuOpen(false);
                            }}
                            className="justify-start text-destructive hover:text-destructive"
                        >
                            <LogOut className="h-5 w-5 mr-3" />
                            Logout
                        </Button>
                    </nav>
                </div>
            )}

            {/* Main Content */}
            <main
                className={`transition-all duration-300 pt-16 lg:pt-0 ${
                    sidebarOpen ? "lg:ml-64" : "lg:ml-20"
                }`}
            >
                <div className="container mx-auto px-4 py-6 lg:py-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
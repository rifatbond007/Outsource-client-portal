"use client";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useAuth";
import { useAuthStore } from "@/store";
import { Menu, MoonStar, SunMedium, X, Zap, ChevronDown, User, Briefcase, MessageSquare, Bell } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/jobs", label: "Find Jobs", icon: Briefcase },
    { href: "/freelancers", label: "Find Talent", icon: User },
];

const dropdownLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/dashboard/jobs", label: "My Jobs" },
    { href: "/dashboard/contracts", label: "Contracts" },
    { href: "/dashboard/messages", label: "Messages", icon: MessageSquare },
];

export function Navbar() {
    const pathname = usePathname();
    const { isAuthenticated, user } = useAuthStore();
    const logoutMutation = useLogout();
    const { resolvedTheme, setTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                scrolled 
                    ? "bg-background/80 backdrop-blur-2xl border-b border-border/50 shadow-sm" 
                    : "bg-transparent"
            }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 lg:h-20 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-shadow duration-300">
                                <Zap className="w-5 h-5 lg:w-6 lg:h-6 text-primary-foreground" />
                            </div>
                            <div className="absolute -inset-1 bg-gradient-to-br from-primary to-primary-light rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg lg:text-xl font-heading font-bold tracking-tight">
                                OutSource<span className="text-primary">X</span>
                            </span>
                            <span className="text-[10px] lg:text-xs text-muted-foreground -mt-1 hidden sm:block">
                                Freelance Marketplace
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                                    pathname === link.href
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right Section */}
                    <div className="flex items-center gap-2 lg:gap-4">
                        {/* Theme Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                                setTheme(
                                    (resolvedTheme ?? "light") === "dark"
                                        ? "light"
                                        : "dark",
                                )
                            }
                            className="w-10 h-10 rounded-xl hover:bg-muted/50"
                            aria-label="Toggle theme"
                        >
                            <SunMedium className="h-5 w-5 dark:hidden" />
                            <MoonStar className="hidden h-5 w-5 dark:block" />
                        </Button>

                        {isAuthenticated ? (
                            <>
                                {/* Notifications */}
                                <Button 
                                    variant="ghost" 
                                    size="icon"
                                    className="relative w-10 h-10 rounded-xl hover:bg-muted/50"
                                >
                                    <Bell className="h-5 w-5" />
                                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
                                </Button>

                                {/* User Dropdown */}
                                <div className="relative">
                                    <button
                                        onClick={() => setDropdownOpen(!dropdownOpen)}
                                        className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-muted/50 transition-colors"
                                    >
                                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                                            <span className="text-sm font-semibold text-primary">
                                                {user?.name?.charAt(0) || "U"}
                                            </span>
                                        </div>
                                        <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {dropdownOpen && (
                                        <div className="absolute right-0 top-full mt-2 w-56 py-2 bg-card border border-border rounded-2xl shadow-xl animate-fade-up">
                                            <div className="px-4 py-3 border-b border-border/50">
                                                <p className="font-semibold text-sm">{user?.name || "User"}</p>
                                                <p className="text-xs text-muted-foreground">{user?.email || "user@example.com"}</p>
                                            </div>
                                            <div className="py-2">
                                                {dropdownLinks.map((link) => (
                                                    <Link
                                                        key={link.href}
                                                        href={link.href}
                                                        onClick={() => setDropdownOpen(false)}
                                                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                                                    >
                                                        {link.icon && <link.icon className="w-4 h-4" />}
                                                        {link.label}
                                                    </Link>
                                                ))}
                                            </div>
                                            <div className="border-t border-border/50 pt-2">
                                                <button
                                                    onClick={() => {
                                                        logoutMutation.mutate();
                                                        setDropdownOpen(false);
                                                    }}
                                                    className="flex w-full items-center gap-3 px-4 py-2.5 text-sm text-destructive hover:bg-destructive/5 transition-colors"
                                                >
                                                    Sign Out
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="hidden lg:flex items-center gap-3">
                                <Link href="/login">
                                    <Button variant="ghost" className="px-5 h-11 rounded-xl font-medium">
                                        Log in
                                    </Button>
                                </Link>
                                <Link href="/register">
                                    <Button className="px-5 h-11 rounded-xl font-medium shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow">
                                        Get Started
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {/* Mobile Menu Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden w-10 h-10 rounded-xl"
                            onClick={() => setMobileMenuOpen((value) => !value)}
                            aria-label="Toggle navigation"
                        >
                            {mobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
                    <div className="container mx-auto px-4 py-4 space-y-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors ${
                                    pathname === link.href
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-muted/50"
                                }`}
                            >
                                {link.icon && <link.icon className="w-5 h-5" />}
                                {link.label}
                            </Link>
                        ))}
                        
                        <div className="pt-4 border-t border-border/50 space-y-3">
                            {isAuthenticated ? (
                                <>
                                    <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                                        <Button variant="outline" className="w-full h-12 rounded-xl">
                                            Dashboard
                                        </Button>
                                    </Link>
                                    <Button
                                        variant="ghost"
                                        onClick={() => {
                                            logoutMutation.mutate();
                                            setMobileMenuOpen(false);
                                        }}
                                        className="w-full h-12 rounded-xl text-destructive"
                                    >
                                        Sign Out
                                    </Button>
                                </>
                            ) : (
                                <div className="grid grid-cols-2 gap-3">
                                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                                        <Button variant="outline" className="w-full h-12 rounded-xl">
                                            Log in
                                        </Button>
                                    </Link>
                                    <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                                        <Button className="w-full h-12 rounded-xl">
                                            Get Started
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
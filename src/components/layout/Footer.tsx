import Link from 'next/link';
import { Zap, Twitter, Linkedin, Github, Youtube, Mail, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const footerLinks = {
    platform: [
        { href: '/jobs', label: 'Find Jobs' },
        { href: '/freelancers', label: 'Find Talent' },
        { href: '/dashboard', label: 'Dashboard' },
        { href: '/how-it-works', label: 'How It Works' },
    ],
    company: [
        { href: '/about', label: 'About Us' },
        { href: '/contact', label: 'Contact' },
        { href: '/careers', label: 'Careers' },
        { href: '/blog', label: 'Blog' },
    ],
    support: [
        { href: '/help', label: 'Help Center' },
        { href: '/safety', label: 'Safety' },
        { href: '/community', label: 'Community' },
    ],
    legal: [
        { href: '/privacy', label: 'Privacy Policy' },
        { href: '/terms', label: 'Terms of Service' },
        { href: '/cookies', label: 'Cookie Policy' },
    ],
};

const socialLinks = [
    { href: 'https://twitter.com', icon: Twitter, label: 'Twitter' },
    { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
    { href: 'https://github.com', icon: Github, label: 'GitHub' },
    { href: 'https://youtube.com', icon: Youtube, label: 'YouTube' },
];

export function Footer() {
    return (
        <footer className="relative bg-card border-t border-border/50 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-50">
                <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px]" />
            </div>

            <div className="relative container mx-auto px-4 py-16">
                {/* Main Footer Content */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 group mb-6">
                            <div className="relative">
                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/25 group-hover:shadow-primary/40 transition-shadow duration-300">
                                    <Zap className="w-6 h-6 text-primary-foreground" />
                                </div>
                                <div className="absolute -inset-1 bg-gradient-to-br from-primary to-primary-light rounded-2xl opacity-0 group-hover:opacity-30 blur-lg transition-opacity duration-300" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-heading font-bold tracking-tight">
                                    OutSource<span className="text-primary">X</span>
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    Freelance Marketplace
                                </span>
                            </div>
                        </Link>
                        <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                            Connecting world-class professionals with innovative businesses. 
                            Build your dream team today.
                        </p>
                        
                        {/* Newsletter */}
                        <div className="mb-6">
                            <p className="text-sm font-semibold mb-3">Stay updated</p>
                            <div className="flex gap-2">
                                <div className="relative flex-1">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <input 
                                        type="email" 
                                        placeholder="Enter your email"
                                        className="w-full h-10 pl-10 pr-4 rounded-xl bg-muted/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none text-sm transition-all"
                                    />
                                </div>
                                <Button size="icon" className="h-10 w-10 rounded-xl">
                                    <ArrowRight className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 rounded-xl bg-muted/50 hover:bg-primary/10 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300"
                                    aria-label={social.label}
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Platform Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Platform</h4>
                        <ul className="space-y-3">
                            {footerLinks.platform.map((link) => (
                                <li key={link.label}>
                                    <Link 
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link 
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.label}>
                                    <Link 
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link) => (
                                <li key={link.label}>
                                    <Link 
                                        href={link.href}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-border/50">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-sm text-muted-foreground">
                            © {new Date().getFullYear()} OutSourceX. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <span className="text-sm text-muted-foreground flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                All systems operational
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
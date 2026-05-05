"use client";

import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useJobs } from "@/hooks/useJobs";
import {
    ArrowRight,
    BadgeCheck,
    Briefcase,
    CreditCard,
    DollarSign,
    Globe,
    GraduationCap,
    Handshake,
    Heart,
    Hexagon,
    Loader2,
    MessageSquare,
    Rocket,
    Shield,
    Star,
    Target,
    TrendingUp,
    Users,
    Zap,
} from "lucide-react";
import Link from "next/link";

const stats = [
    { label: "Active Freelancers", value: "50K+", icon: Users },
    { label: "Jobs Posted", value: "120K+", icon: Briefcase },
    { label: "Completion Rate", value: "98%", icon: Target },
    { label: "Paid to Freelancers", value: "$25M+", icon: DollarSign },
];

const steps = [
    {
        icon: Briefcase,
        title: "Post a Job",
        desc: "Describe your project with detailed requirements and set your budget",
        color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
        highlight: "bg-blue-500",
    },
    {
        icon: Users,
        title: "Get Proposals",
        desc: "Receive bids from skilled freelancers worldwide within hours",
        color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
        highlight: "bg-emerald-500",
    },
    {
        icon: Handshake,
        title: "Hire & Collaborate",
        desc: "Select the best fit and start working with secure milestones",
        color: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
        highlight: "bg-violet-500",
    },
    {
        icon: CreditCard,
        title: "Pay Safely",
        desc: "Secure escrow payments protect both parties until job is done",
        color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
        highlight: "bg-amber-500",
    },
];

const features = [
    {
        icon: Shield,
        title: "Verified Professionals",
        desc: "Every freelancer is background-checked and skills verified",
    },
    {
        icon: CreditCard,
        title: "Secure Escrow",
        desc: "Your money is protected until you&apos;re 100% satisfied",
    },
    {
        icon: MessageSquare,
        title: "Real-time Chat",
        desc: "Instant messaging with file sharing and notifications",
    },
    {
        icon: Star,
        title: "Reviews & Ratings",
        desc: "Transparent feedback system helps you hire with confidence",
    },
    {
        icon: Zap,
        title: "Quick Match",
        desc: "AI-powered matching connects you with the perfect talent",
    },
    {
        icon: Globe,
        title: "Global Talent",
        desc: "Access professionals from 150+ countries worldwide",
    },
];

const categories = [
    { name: "Web Development", jobs: 12500, icon: Rocket },
    { name: "Mobile Apps", jobs: 8200, icon: Zap },
    { name: "UI/UX Design", jobs: 9800, icon: Hexagon },
    { name: "Data Science", jobs: 4500, icon: TrendingUp },
    { name: "Content Writing", jobs: 7600, icon: Star },
    { name: "Video Editing", jobs: 5400, icon: Users },
];

const testimonials = [
    {
        name: "Sarah Chen",
        role: "CEO at TechStartup",
        content: "Found an amazing developer in just 2 days. The quality of work exceeded our expectations!",
        rating: 5,
        avatar: "SC",
    },
    {
        name: "Marcus Johnson",
        role: "Freelance Designer",
        content: "This platform changed my career. I&apos;ve earned over $50K in my first year here.",
        rating: 5,
        avatar: "MJ",
    },
    {
        name: "Emily Rodriguez",
        role: "Product Manager",
        content: "The escrow system gives us peace of mind. Every project has been a success story.",
        rating: 5,
        avatar: "ER",
    },
];

function StarRating({ rating }: { rating: number }) {
    return (
        <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    className={`w-4 h-4 ${
                        i < rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/30"
                    }`}
                />
            ))}
        </div>
    );
}

export default function Home() {
    const { data: jobsData, isLoading: jobsLoading } = useJobs({ limit: 6 });
    const featuredJobs = jobsData?.jobs || [];

    return (
        <>
            <div className="relative min-h-screen">
                <Navbar />
                <section className="min-h-screen flex items-center bg-background pt-16">
                    <div className="container mx-auto px-4">
                        <div className="max-w-4xl mx-auto text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm text-muted-foreground mb-8">
                                <BadgeCheck className="w-4 h-4 text-primary" />
                                <span>Trusted by 50,000+ professionals</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-tight">
                                Where Talent Meets
                                <br />
                                <span className="text-primary">Opportunity</span>
                            </h1>

                            <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                                Connect with world-class professionals who bring your projects to life.
                                Verified talent, secure payments, guaranteed results.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                                <Link href="/register">
                                    <Button
                                        size="lg"
                                        className="w-full sm:w-auto text-base px-8 h-12"
                                    >
                                        Get Started
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                                <Link href="/jobs">
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="w-full sm:w-auto text-base px-8 h-12"
                                    >
                                        Browse Jobs
                                    </Button>
                                </Link>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-border">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="text-center">
                                        <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                                            {stat.value}
                                        </div>
                                        <div className="text-sm text-muted-foreground">
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            {/* Features Section */}
                <section className="py-24 md:py-32 relative overflow-hidden">
                    <div className="absolute inset-0 bg-muted/20" />
                    <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />

                    <div className="relative container mx-auto px-4">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                                <Zap className="w-4 h-4" />
                                Why Choose Us
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                Everything You Need to
                                <span className="text-primary"> Succeed</span>
                            </h2>
                            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                                Powerful tools and features designed to make your freelance journey seamless
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {features.map((feature, i) => (
                                <div
                                    key={feature.title}
                                    className="group p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-2"
                                    style={{ animationDelay: `${i * 100}ms` }}
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <feature.icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                    <p className="text-muted-foreground">{feature.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section className="py-24 md:py-32 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
                    
                    <div className="relative container mx-auto px-4">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-medium mb-4">
                                <GraduationCap className="w-4 h-4" />
                                How It Works
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                Get Started in
                                <span className="text-primary"> 4 Easy Steps</span>
                            </h2>
                            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                                From posting your first job to paying securely, we&apos;ve got you covered
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                            {steps.map((step, i) => (
                                <div
                                    key={step.title}
                                    className="relative group"
                                >
                                    <div className="relative bg-card rounded-3xl p-8 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 h-full">
                                        <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg">
                                            {i + 1}
                                        </div>
                                        
                                        <div className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center mb-6 mt-2 group-hover:scale-110 transition-transform duration-300`}>
                                            <step.icon className="h-7 w-7" />
                                        </div>
                                        
                                        <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                                        <p className="text-muted-foreground text-sm">{step.desc}</p>

                                        <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl ${step.highlight} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                    </div>

                                    {i < steps.length - 1 && (
                                        <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                                            <div className="w-6 h-6 rounded-full bg-background border-2 border-border flex items-center justify-center">
                                                <ArrowRight className="w-3 h-3 text-muted-foreground" />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Categories */}
                <section className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_100%,oklch(0.85_0.04_250/0.1),transparent)]" />
                    
                    <div className="relative container mx-auto px-4">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-sm font-medium mb-4">
                                    <Globe className="w-4 h-4" />
                                    Browse Categories
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold">
                                    Find Your Next
                                    <span className="text-primary"> Project</span>
                                </h2>
                            </div>
                            <Link href="/jobs">
                                <Button variant="ghost" className="group">
                                    View All Categories
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                            {categories.map((cat, i) => (
                                <Link
                                    key={cat.name}
                                    href={`/jobs?category=${encodeURIComponent(cat.name)}`}
                                    className="group p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
                                    style={{ animationDelay: `${i * 50}ms` }}
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                        <cat.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                                        {cat.name}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {cat.jobs.toLocaleString()} jobs
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Featured Jobs */}
                <section className="py-24 md:py-32 bg-background">
                    <div className="container mx-auto px-4">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                            <div>
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4">
                                    <Briefcase className="w-4 h-4" />
                                    Featured Jobs
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold">
                                    Latest Opportunities
                                </h2>
                            </div>
                            <Link href="/jobs">
                                <Button variant="ghost" className="group">
                                    View All Jobs
                                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {jobsLoading && (
                                <div className="md:col-span-3 flex justify-center py-12">
                                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                                </div>
                            )}
                            {!jobsLoading && featuredJobs.length === 0 && (
                                <div className="md:col-span-3 text-center py-12 bg-muted/20 rounded-2xl border border-dashed border-border">
                                    <Briefcase className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
                                    <p className="text-muted-foreground">
                                        No jobs available right now.
                                    </p>
                                    <Link href="/register" className="text-primary hover:underline mt-2 inline-block">
                                        Post a job to get started
                                    </Link>
                                </div>
                            )}
                            {!jobsLoading &&
                                featuredJobs.map((job, i) => (
                                    <Link
                                        key={job.id}
                                        href={`/jobs/${job.id}`}
                                        className="group bg-card rounded-2xl p-6 border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-2"
                                        style={{ animationDelay: `${i * 100}ms` }}
                                    >
                                        <div className="flex items-start justify-between gap-4 mb-4">
                                            <span className="inline-flex items-center px-3 py-1 rounded-lg bg-primary/10 text-primary text-sm font-medium">
                                                {job.category}
                                            </span>
                                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                                                <Heart className="w-4 h-4 group-hover:fill-primary group-hover:text-primary transition-all" />
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                                            {job.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                                            {job.description}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-4">
                                            {(job.skills || []).slice(0, 3).map((skill: string) => (
                                                <span
                                                    key={skill}
                                                    className="px-2 py-1 rounded-md bg-muted text-xs text-muted-foreground"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                                            <span className="text-xl font-bold text-primary">
                                                ${job.budget?.toLocaleString() || "Negotiable"}
                                            </span>
                                            <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-2 group-hover:text-primary transition-all" />
                                        </div>
                                    </Link>
                                ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-24 md:py-32 relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary/5" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px]" />

                    <div className="relative container mx-auto px-4">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-sm font-medium mb-4">
                                <Star className="w-4 h-4" />
                                Testimonials
                            </div>
                            <h2 className="text-3xl md:text-5xl font-bold mb-4">
                                Loved by Thousands
                            </h2>
                            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                                See what our community has to say about their experience
                            </p>
                        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {testimonials.map((testimonial, i) => (
                                <div
                                    key={testimonial.name}
                                    className="group p-8 rounded-3xl bg-card/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-2"
                                    style={{ animationDelay: `${i * 100}ms` }}
                                >
                                    <StarRating rating={testimonial.rating} />
                                    <p className="mt-4 text-muted-foreground mb-6">
                                        &ldquo;{testimonial.content}&rdquo;
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-bold">
                                            {testimonial.avatar}
                                        </div>
                                        <div>
                                            <div className="font-semibold">{testimonial.name}</div>
                                            <div className="text-sm text-muted-foreground">
                                                {testimonial.role}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 md:py-32 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_120%,oklch(0.7_0.04_250/0.2),transparent)]" />
                    
                    <div className="relative container mx-auto px-4 text-center">
                        <div className="max-w-3xl mx-auto">
                            <h2 className="text-4xl md:text-6xl font-bold mb-6">
                                Ready to Transform
                                <br />
                                <span className="text-primary">Your Workflow?</span>
                            </h2>
                            <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
                                Join thousands of clients and freelancers already collaborating on OutSourceX
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/register">
                                    <Button
                                        size="lg"
                                        className="w-full sm:w-auto text-lg px-10 h-14 group relative overflow-hidden"
                                    >
                                        <span className="relative z-10 flex items-center">
                                            Start Free Today
                                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                    </Button>
                                </Link>
                                <Link href="/freelancers">
                                    <Button
                                        size="lg"
                                        variant="outline"
                                        className="w-full sm:w-auto text-lg px-10 h-14 bg-background/50"
                                    >
                                        Browse Talent
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            <Footer />
        </>
    );
}
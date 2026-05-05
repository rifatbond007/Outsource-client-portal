/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMyContracts } from "@/hooks/useContracts";
import { useMyJobs } from "@/hooks/useJobs";
import { useNotifications } from "@/hooks/useNotifications";
import { useDashboard } from "@/hooks/useUser";
import { useAuthStore } from "@/store";
import {
    ArrowRight,
    Briefcase,
    DollarSign,
    FileText,
    Loader2,
    MessageSquare,
    TrendingUp,
    Users,
    Wallet,
    Clock,
    CheckCircle2,
    Activity,
} from "lucide-react";
import Link from "next/link";

const statCards = [
    {
        label: "Active Jobs",
        icon: Briefcase,
        color: "from-blue-500 to-blue-600",
        bgColor: "bg-blue-500/10",
        iconColor: "text-blue-500",
    },
    {
        label: "Proposals",
        icon: FileText,
        color: "from-violet-500 to-violet-600",
        bgColor: "bg-violet-500/10",
        iconColor: "text-violet-500",
    },
    {
        label: "Total Spent",
        icon: Wallet,
        color: "from-emerald-500 to-emerald-600",
        bgColor: "bg-emerald-500/10",
        iconColor: "text-emerald-500",
    },
    {
        label: "Notifications",
        icon: Activity,
        color: "from-amber-500 to-amber-600",
        bgColor: "bg-amber-500/10",
        iconColor: "text-amber-500",
    },
];

export default function DashboardHome() {
    const { user } = useAuthStore();

    const { data: jobsData, isLoading: jobsLoading } = useMyJobs();
    const { data: contractsData, isLoading: contractsLoading } =
        useMyContracts();
    const { data: dashboardData, isLoading: dashboardLoading } = useDashboard();
    const { data: notificationsData, isLoading: notificationsLoading } =
        useNotifications();

    const activeJobsCount = jobsData?.length || 0;
    const activeContractsCount = contractsData?.length || 0;
    const totalEarnings =
        Number(
            dashboardData?.totals?.totalEarnings ||
                dashboardData?.totals?.totalSpent ||
                dashboardData?.totals?.totalSystemRevenue,
        ) || 0;
    const unreadNotifications = notificationsData?.unreadCount || 0;

    const stats =
        user?.role === "FREELANCER"
            ? [
                  { label: "Active Jobs", value: activeContractsCount },
                  { label: "Total Jobs", value: activeJobsCount },
                  { label: "Earnings", value: `$${totalEarnings.toLocaleString()}` },
                  { label: "Unread", value: unreadNotifications },
              ]
            : [
                  { label: "Active Jobs", value: activeJobsCount },
                  { label: "Proposals", value: 0 },
                  { label: "Total Spent", value: `$${totalEarnings.toLocaleString()}` },
                  { label: "Unread", value: unreadNotifications },
              ];

    const isLoading =
        jobsLoading ||
        contractsLoading ||
        dashboardLoading ||
        notificationsLoading;

    const quickActions = [
        {
            title: "Messages",
            description: "View your conversations",
            icon: MessageSquare,
            href: "/dashboard/chat",
            color: "from-blue-500 to-cyan-500",
            bgColor: "bg-blue-500/10",
        },
        {
            title: "Contracts",
            description: "Manage your agreements",
            icon: FileText,
            href: "/dashboard/contracts",
            color: "from-violet-500 to-purple-500",
            bgColor: "bg-violet-500/10",
        },
        {
            title: "Browse Jobs",
            description: "Find new opportunities",
            icon: Briefcase,
            href: "/dashboard/browse-jobs",
            color: "from-emerald-500 to-teal-500",
            bgColor: "bg-emerald-500/10",
        },
        {
            title: "Profile",
            description: "Update your profile",
            icon: Users,
            href: "/dashboard/profile",
            color: "from-amber-500 to-orange-500",
            bgColor: "bg-amber-500/10",
        },
    ];

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Welcome back, {user?.name?.split(" ")[0] || "User"}! 👋
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Here&apos;s what&apos;s happening with your {user?.role === "FREELANCER" ? "freelance" : "business"} today
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Link
                        href={user?.role === "FREELANCER" ? "/dashboard/browse-jobs" : "/dashboard/jobs"}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
                    >
                        {user?.role === "FREELANCER" ? "Find Work" : "Post a Job"}
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>

            {isLoading ? (
                <div className="flex items-center justify-center py-20">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            ) : (
                <>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        {stats.map((stat, index) => {
                            const card = statCards[index];
                            return (
                                <div
                                    key={stat.label}
                                    className="relative group"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <Card className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                                        <CardContent className="p-6">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-muted-foreground">
                                                        {stat.label}
                                                    </p>
                                                    <p className="text-3xl font-bold mt-2 tracking-tight">
                                                        {stat.value}
                                                    </p>
                                                </div>
                                                <div className={`p-3 rounded-2xl ${card.bgColor}`}>
                                                    <card.icon className={`h-6 w-6 ${card.iconColor}`} />
                                                </div>
                                            </div>
                                            <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${card.color} opacity-50`} />
                                        </CardContent>
                                    </Card>
                                </div>
                            );
                        })}
                    </div>

                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Recent Jobs */}
                        <div className="lg:col-span-2">
                            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <CardTitle className="text-lg font-semibold flex items-center gap-2">
                                        <Briefcase className="h-5 w-5 text-primary" />
                                        Recent Jobs
                                    </CardTitle>
                                    <Link
                                        href={user?.role === "FREELANCER" ? "/dashboard/browse-jobs" : "/dashboard/jobs"}
                                        className="text-sm text-primary hover:underline flex items-center gap-1"
                                    >
                                        View all
                                        <ArrowRight className="h-3 w-3" />
                                    </Link>
                                </CardHeader>
                                <CardContent>
                                    {jobsData && jobsData.length > 0 ? (
                                        <div className="space-y-3">
                                            {jobsData.slice(0, 5).map((job: any) => (
                                                <div
                                                    key={job.id}
                                                    className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors group"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                                                            <Briefcase className="h-5 w-5 text-primary" />
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold group-hover:text-primary transition-colors">
                                                                {job.title}
                                                            </p>
                                                            <p className="text-sm text-muted-foreground">
                                                                ${job.budget?.toLocaleString()} • {job.category}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <span
                                                        className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                                                            job.status === "open"
                                                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                                                : job.status === "in_progress"
                                                                ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                                                                : "bg-muted text-muted-foreground"
                                                        }`}
                                                    >
                                                        {job.status?.replace(/_/g, " ")}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
                                                <Briefcase className="h-8 w-8 text-muted-foreground/50" />
                                            </div>
                                            <p className="text-muted-foreground">No jobs yet</p>
                                            <Link
                                                href={user?.role === "FREELANCER" ? "/dashboard/browse-jobs" : "/dashboard/jobs"}
                                                className="text-primary hover:underline text-sm mt-2 inline-block"
                                            >
                                                {user?.role === "FREELANCER" ? "Browse Jobs" : "Post a Job"}
                                            </Link>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>

                        {/* Quick Actions */}
                        <div className="space-y-6">
                            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                                <CardHeader className="pb-3">
                                    <CardTitle className="text-lg font-semibold flex items-center gap-2">
                                        <TrendingUp className="h-5 w-5 text-primary" />
                                        Quick Actions
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {quickActions.map((action) => (
                                        <Link
                                            key={action.title}
                                            href={action.href}
                                            className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-all group"
                                        >
                                            <div className={`p-3 rounded-xl ${action.bgColor}`}>
                                                <action.icon className="h-5 w-5 text-primary" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-semibold group-hover:text-primary transition-colors">
                                                    {action.title}
                                                </p>
                                                <p className="text-sm text-muted-foreground">
                                                    {action.description}
                                                </p>
                                            </div>
                                            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    ))}
                                </CardContent>
                            </Card>

                            {/* Activity Summary */}
                            <Card className="border-border/50 bg-gradient-to-br from-primary/5 to-transparent">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="p-2 rounded-lg bg-primary/10">
                                            <Clock className="h-5 w-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">Activity Summary</p>
                                            <p className="text-sm text-muted-foreground">This week</p>
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-muted-foreground">Messages</span>
                                            <span className="font-semibold">12 new</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-muted-foreground">Proposals</span>
                                            <span className="font-semibold">5 sent</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-muted-foreground">Contracts</span>
                                            <span className="font-semibold">2 active</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}

"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { JOB_CATEGORIES, JOB_SKILLS } from "@/constants";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import {
    Search,
    Star,
    MapPin,
    ArrowRight,
    Briefcase,
    Clock,
    Award,
    Users,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const demoFreelancers = [
    {
        id: "1",
        name: "Sarah Johnson",
        avatar: null,
        location: "New York, USA",
        profile: {
            title: "Full-Stack Developer",
            bio: "Experienced full-stack developer with 8+ years building scalable web applications. Specialized in React, Node.js, and cloud architecture.",
            rating: 4.9,
            reviewCount: 127,
            hourlyRate: 85,
            skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "AWS"],
            completedJobs: 47,
            completedOnTime: 45,
            responseTime: "Within 1 hour",
            level: "Top Rated",
        },
    },
    {
        id: "2",
        name: "Michael Chen",
        avatar: null,
        location: "San Francisco, USA",
        profile: {
            title: "Mobile App Developer",
            bio: "Passionate mobile developer creating beautiful iOS and Android apps. Focus on user experience and performance optimization.",
            rating: 4.8,
            reviewCount: 89,
            hourlyRate: 75,
            skills: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
            completedJobs: 32,
            completedOnTime: 30,
            responseTime: "Within 2 hours",
            level: "Level 2",
        },
    },
    {
        id: "3",
        name: "Emily Rodriguez",
        avatar: null,
        location: "London, UK",
        profile: {
            title: "UI/UX Designer",
            bio: "Creative designer focused on crafting intuitive and beautiful user experiences. Expertise in design systems and prototyping.",
            rating: 5.0,
            reviewCount: 156,
            hourlyRate: 90,
            skills: ["Figma", "Sketch", "Adobe XD", "Prototyping", "User Research"],
            completedJobs: 58,
            completedOnTime: 56,
            responseTime: "Within 30 minutes",
            level: "Top Rated",
        },
    },
    {
        id: "4",
        name: "David Kim",
        avatar: null,
        location: "Seoul, South Korea",
        profile: {
            title: "Data Scientist",
            bio: "Data scientist with expertise in machine learning, deep learning, and NLP. PhD in Computer Science.",
            rating: 4.7,
            reviewCount: 45,
            hourlyRate: 95,
            skills: ["Python", "TensorFlow", "PyTorch", "SQL", "NLP"],
            completedJobs: 24,
            completedOnTime: 22,
            responseTime: "Within 3 hours",
            level: "Level 2",
        },
    },
    {
        id: "5",
        name: "Jessica Williams",
        avatar: null,
        location: "Austin, USA",
        profile: {
            title: "Content Writer",
            bio: "Professional content writer specializing in tech, business, and marketing. SEO-optimized content that converts.",
            rating: 4.9,
            reviewCount: 203,
            hourlyRate: 45,
            skills: ["Copywriting", "SEO", "Technical Writing", "Blogging", "Marketing"],
            completedJobs: 89,
            completedOnTime: 87,
            responseTime: "Within 1 hour",
            level: "Top Rated",
        },
    },
    {
        id: "6",
        name: "Alex Thompson",
        avatar: null,
        location: "Toronto, Canada",
        profile: {
            title: "Video Editor",
            bio: "Creative video editor with 6+ years of experience. Specialized in YouTube content, commercials, and motion graphics.",
            rating: 4.8,
            reviewCount: 78,
            hourlyRate: 55,
            skills: ["Adobe Premiere", "After Effects", "DaVinci Resolve", "Motion Graphics"],
            completedJobs: 41,
            completedOnTime: 39,
            responseTime: "Within 2 hours",
            level: "Level 2",
        },
    },
];

const levelColors: Record<string, string> = {
    "Top Rated": "bg-amber-500/10 text-amber-600 border-amber-500/20",
    "Level 2": "bg-blue-500/10 text-blue-600 border-blue-500/20",
    Level 1: "bg-muted text-muted-foreground",
};

export default function FreelancersPage() {
    const [search, setSearch] = useState("");
    const [skill, setSkill] = useState("");
    const [category, setCategory] = useState("");

    const filteredFreelancers = demoFreelancers.filter((freelancer) => {
        if (
            search &&
            !freelancer.name.toLowerCase().includes(search.toLowerCase()) &&
            !freelancer.profile.title.toLowerCase().includes(search.toLowerCase())
        )
            return false;
        if (skill && !freelancer.profile.skills.includes(skill)) return false;
        if (
            category &&
            freelancer.profile.title.toLowerCase().includes(category.toLowerCase()) === false
        )
            return false;
        return true;
    });

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 bg-background">
                {/* Hero Section */}
                <div className="relative bg-gradient-to-br from-violet-500/5 via-primary/10 to-primary/5 py-20 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,oklch(0.7_0.04_270/0.1),transparent)]" />
                    <div className="container mx-auto px-4 relative">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                                Find Your Perfect
                                <span className="text-primary"> Talent</span>
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Connect with skilled professionals from around the world
                            </p>
                        </div>
                    </div>
                </div>

                {/* Search & Filters */}
                <div className="container mx-auto px-4 -mt-10 relative z-10">
                    <Card className="shadow-xl border-border/50">
                        <CardContent className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                                <div className="md:col-span-5 relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input
                                        placeholder="Search by name, skill..."
                                        className="pl-12 h-12 bg-muted/50 border-transparent focus:border-primary"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-3">
                                    <Select value={skill} onValueChange={(v) => setSkill(v || "")}>
                                        <SelectTrigger className="h-12 bg-muted/50 border-transparent">
                                            <SelectValue placeholder="All Skills" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {JOB_SKILLS.slice(0, 15).map((s) => (
                                                <SelectItem key={s} value={s}>
                                                    {s}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="md:col-span-2">
                                    <Select value={category} onValueChange={(v) => setCategory(v || "")}>
                                        <SelectTrigger className="h-12 bg-muted/50 border-transparent">
                                            <SelectValue placeholder="Category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {JOB_CATEGORIES.map((cat) => (
                                                <SelectItem key={cat} value={cat}>
                                                    {cat}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="md:col-span-2">
                                    <Button
                                        onClick={() => {
                                            setSearch("");
                                            setCategory("");
                                            setSkill("");
                                        }}
                                        variant="outline"
                                        className="h-12 w-full"
                                    >
                                        Clear
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Results */}
                <div className="container mx-auto px-4 py-8">
                    <div className="flex items-center justify-between mb-6">
                        <p className="text-muted-foreground">
                            Showing{" "}
                            <span className="font-semibold text-foreground">
                                {filteredFreelancers.length}
                            </span>{" "}
                            freelancers
                        </p>
                        <Select defaultValue="rating">
                            <SelectTrigger className="w-40">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="rating">Highest Rated</SelectItem>
                                <SelectItem value="jobs">Most Jobs</SelectItem>
                                <SelectItem value="rate-low">Lowest Rate</SelectItem>
                                <SelectItem value="rate-high">Highest Rate</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {filteredFreelancers.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="h-10 w-10 text-muted-foreground/50" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">No freelancers found</h3>
                            <p className="text-muted-foreground">Try adjusting your search or filters</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredFreelancers.map((freelancer) => (
                                <Card
                                    key={freelancer.id}
                                    className="group hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col"
                                >
                                    <CardContent className="p-6 flex-1 flex flex-col">
                                        {/* Header */}
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center shrink-0">
                                                <span className="text-2xl font-bold text-primary">
                                                    {freelancer.name
                                                        .split(" ")
                                                        .map((n) => n[0])
                                                        .join("")}
                                                </span>
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-semibold text-lg truncate group-hover:text-primary transition-colors">
                                                        {freelancer.name}
                                                    </h3>
                                                </div>
                                                <p className="text-sm text-muted-foreground truncate">
                                                    {freelancer.profile.title}
                                                </p>
                                                <div className="flex items-center gap-1 mt-1">
                                                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                                    <span className="text-sm font-medium">
                                                        {freelancer.profile.rating}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        ({freelancer.profile.reviewCount})
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Level Badge */}
                                        <div className="mb-4">
                                            <Badge
                                                variant="outline"
                                                className={levelColors[freelancer.profile.level] || ""}
                                            >
                                                <Award className="w-3 h-3 mr-1" />
                                                {freelancer.profile.level}
                                            </Badge>
                                        </div>

                                        {/* Skills */}
                                        <div className="flex flex-wrap gap-1.5 mb-4">
                                            {freelancer.profile.skills.slice(0, 4).map((s) => (
                                                <span
                                                    key={s}
                                                    className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full"
                                                >
                                                    {s}
                                                </span>
                                            ))}
                                            {freelancer.profile.skills.length > 4 && (
                                                <span className="text-xs text-muted-foreground px-2 py-1">
                                                    +{freelancer.profile.skills.length - 4}
                                                </span>
                                            )}
                                        </div>

                                        {/* Stats */}
                                        <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                                            <div className="bg-muted/50 rounded-lg p-2">
                                                <p className="text-lg font-bold text-foreground">
                                                    {freelancer.profile.completedJobs}
                                                </p>
                                                <p className="text-xs text-muted-foreground">Jobs</p>
                                            </div>
                                            <div className="bg-muted/50 rounded-lg p-2">
                                                <p className="text-lg font-bold text-foreground">
                                                    {Math.round(
                                                        (freelancer.profile.completedOnTime /
                                                            freelancer.profile.completedJobs) *
                                                            100
                                                    )}%
                                                </p>
                                                <p className="text-xs text-muted-foreground">On Time</p>
                                            </div>
                                            <div className="bg-muted/50 rounded-lg p-2">
                                                <p className="text-lg font-bold text-foreground">
                                                    {freelancer.profile.responseTime.includes("hour")
                                                        ? freelancer.profile.responseTime.split(" ")[2]
                                                        : "<1h"}
                                                </p>
                                                <p className="text-xs text-muted-foreground">Response</p>
                                            </div>
                                        </div>

                                        {/* Location */}
                                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
                                            <MapPin className="h-4 w-4" />
                                            {freelancer.location}
                                        </div>

                                        {/* Footer */}
                                        <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                                            <div>
                                                <span className="text-2xl font-bold text-primary">
                                                    ${freelancer.profile.hourlyRate}
                                                </span>
                                                <span className="text-sm text-muted-foreground">/hr</span>
                                            </div>
                                            <Link href={"/freelancers/" + freelancer.id}>
                                                <Button size="sm" className="group/btn">
                                                    View Profile
                                                    <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                                </Button>
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}
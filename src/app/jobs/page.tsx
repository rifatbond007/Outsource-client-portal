'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { JOB_CATEGORIES, JOB_DURATIONS } from '@/constants';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import {
    Search,
    Clock,
    MapPin,
    ArrowRight,
    Users,
    DollarSign,
    Briefcase,
    Bookmark,
} from 'lucide-react';

const demoJobs = [
    {
        id: '1',
        title: 'Full-Stack Developer for E-commerce Platform',
        description: 'Looking for an experienced full-stack developer to build a modern e-commerce platform with React, Node.js, and PostgreSQL.',
        category: 'Web Development',
        budget: 5000,
        duration: '1-3 months',
        skills: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
        location: 'Remote',
        createdAt: new Date().toISOString(),
        proposalCount: 12,
        postedBy: 'TechCorp Inc.',
    },
    {
        id: '2',
        title: 'Mobile App Developer - iOS & Android',
        description: 'Need a skilled mobile developer to create a fitness tracking app for both iOS and Android with social features.',
        category: 'Mobile Apps',
        budget: 8000,
        duration: '3-6 months',
        skills: ['React Native', 'Firebase', 'GraphQL'],
        location: 'Remote',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        proposalCount: 8,
        postedBy: 'FitLife App',
    },
    {
        id: '3',
        title: 'UI/UX Designer for Dashboard Application',
        description: 'Seeking a talented UI/UX designer to redesign our analytics dashboard with data visualization expertise.',
        category: 'UI/UX Design',
        budget: 3000,
        duration: 'Less than 1 month',
        skills: ['Figma', 'UI Design', 'Prototyping'],
        location: 'Remote',
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        proposalCount: 15,
        postedBy: 'DataViz Pro',
    },
    {
        id: '4',
        title: 'Data Scientist for ML Model Development',
        description: 'Looking for a data scientist to develop a recommendation engine with NLP experience.',
        category: 'Data Science',
        budget: 6000,
        duration: '1-3 months',
        skills: ['Python', 'TensorFlow', 'NLP'],
        location: 'Remote',
        createdAt: new Date(Date.now() - 259200000).toISOString(),
        proposalCount: 6,
        postedBy: 'AI Solutions',
    },
    {
        id: '5',
        title: 'Content Writer for Tech Blog',
        description: 'Need a skilled content writer for articles about software development and emerging technologies.',
        category: 'Content Writing',
        budget: 1500,
        duration: 'Less than 1 month',
        skills: ['Content Writing', 'SEO', 'Technical Writing'],
        location: 'Remote',
        createdAt: new Date(Date.now() - 345600000).toISOString(),
        proposalCount: 20,
        postedBy: 'TechBlog Media',
    },
    {
        id: '6',
        title: 'Video Editor for YouTube Channel',
        description: 'Looking for a creative video editor for engaging tech content with motion graphics.',
        category: 'Video Editing',
        budget: 2500,
        duration: '1-3 months',
        skills: ['Adobe Premiere', 'After Effects', 'Motion Graphics'],
        location: 'Remote',
        createdAt: new Date(Date.now() - 432000000).toISOString(),
        proposalCount: 11,
        postedBy: 'CodeTube',
    },
];

const categoryColors: Record<string, string> = {
    'Web Development': 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    'Mobile Apps': 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    'UI/UX Design': 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
    'Data Science': 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    'Content Writing': 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    'Video Editing': 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400',
};

export default function JobsPage() {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [duration, setDuration] = useState('');
    const [savedJobs, setSavedJobs] = useState<string[]>([]);

    const filteredJobs = demoJobs.filter((job) => {
        if (
            search &&
            !job.title.toLowerCase().includes(search.toLowerCase()) &&
            !job.description.toLowerCase().includes(search.toLowerCase())
        )
            return false;
        if (category && job.category !== category) return false;
        if (duration && job.duration !== duration) return false;
        return true;
    });

    const toggleSave = (id: string) => {
        setSavedJobs((prev) =>
            prev.includes(id) ? prev.filter((j) => j !== id) : [...prev, id]
        );
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 bg-background">
                {/* Hero Section */}
                <div className="relative bg-gradient-to-br from-primary/5 via-primary/10 to-blue-500/5 py-20 overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,oklch(0.7_0.04_250/0.1),transparent)]" />
                    <div className="container mx-auto px-4 relative">
                        <div className="max-w-2xl">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                                Find Your Next
                                <span className="text-primary"> Opportunity</span>
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Browse thousands of jobs from top clients worldwide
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
                                        placeholder="Search by job title, skills..."
                                        className="pl-12 h-12 bg-muted/50 border-transparent focus:border-primary"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </div>
                                <div className="md:col-span-3">
                                    <Select
                                        value={category}
                                        onValueChange={(v) => setCategory(v || '')}
                                    >
                                        <SelectTrigger className="h-12 bg-muted/50 border-transparent">
                                            <SelectValue placeholder="All Categories" />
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
                                    <Select
                                        value={duration}
                                        onValueChange={(v) => setDuration(v || '')}
                                    >
                                        <SelectTrigger className="h-12 bg-muted/50 border-transparent">
                                            <SelectValue placeholder="Duration" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {JOB_DURATIONS.map((dur) => (
                                                <SelectItem key={dur.value} value={dur.value}>
                                                    {dur.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="md:col-span-2">
                                    <Button
                                        onClick={() => {
                                            setSearch('');
                                            setCategory('');
                                            setDuration('');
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
                            Showing <span className="font-semibold text-foreground">{filteredJobs.length}</span> jobs
                        </p>
                        <Select defaultValue="newest">
                            <SelectTrigger className="w-40">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="newest">Newest First</SelectItem>
                                <SelectItem value="budget-high">Highest Budget</SelectItem>
                                <SelectItem value="budget-low">Lowest Budget</SelectItem>
                                <SelectItem value="most-proposals">Most Proposals</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {filteredJobs.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                                <Briefcase className="h-10 w-10 text-muted-foreground/50" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
                            <p className="text-muted-foreground">Try adjusting your search or filters</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {filteredJobs.map((job) => (
                                <Card
                                    key={job.id}
                                    className="group hover:shadow-lg hover:border-primary/30 transition-all duration-300"
                                >
                                    <CardContent className="p-6">
                                        <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                                            {/* Main Content */}
                                            <div className="flex-1">
                                                <div className="flex items-start justify-between gap-4 mb-3">
                                                    <div>
                                                        <Badge
                                                            variant="secondary"
                                                            className={`mb-3 ${categoryColors[job.category] || 'bg-muted'}`}
                                                        >
                                                            {job.category}
                                                        </Badge>
                                                        <Link href={'/jobs/' + job.id}>
                                                            <h3 className="text-lg font-semibold hover:text-primary transition-colors">
                                                                {job.title}
                                                            </h3>
                                                        </Link>
                                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                                            {job.description}
                                                        </p>
                                                    </div>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="shrink-0"
                                                        onClick={() => toggleSave(job.id)}
                                                    >
                                                        <Bookmark
                                                            className={`h-5 w-5 ${
                                                                savedJobs.includes(job.id)
                                                                    ? 'fill-primary text-primary'
                                                                    : 'text-muted-foreground'
                                                            }`}
                                                        />
                                                    </Button>
                                                </div>

                                                <div className="flex flex-wrap gap-2 mb-4">
                                                    {job.skills.map((skill) => (
                                                        <span
                                                            key={skill}
                                                            className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full"
                                                        >
                                                            {skill}
                                                        </span>
                                                    ))}
                                                </div>

                                                <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                                                    <span className="flex items-center gap-1.5">
                                                        <Clock className="h-4 w-4" />
                                                        {job.duration}
                                                    </span>
                                                    <span className="flex items-center gap-1.5">
                                                        <MapPin className="h-4 w-4" />
                                                        {job.location}
                                                    </span>
                                                    <span className="flex items-center gap-1.5">
                                                        <Users className="h-4 w-4" />
                                                        {job.proposalCount} proposals
                                                    </span>
                                                    <span className="text-xs text-muted-foreground/70">
                                                        Posted {new Date(job.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Price & Action */}
                                            <div className="lg:w-48 shrink-0 flex flex-row lg:flex-col justify-between lg:justify-start items-center lg:items-end gap-4 lg:border-l lg:border-border lg:pl-6">
                                                <div className="text-right">
                                                    <p className="text-2xl font-bold text-primary">
                                                        ${job.budget.toLocaleString()}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">Fixed Price</p>
                                                </div>
                                                <Link href={'/jobs/' + job.id}>
                                                    <Button className="group/btn">
                                                        Apply Now
                                                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                                    </Button>
                                                </Link>
                                            </div>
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
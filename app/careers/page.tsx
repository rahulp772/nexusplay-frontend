"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const benefits = [
    { icon: "sports_esports", title: "Free Games", description: "Access to our entire game library" },
    { icon: "health_and_safety", title: "Health & Wellness", description: "Comprehensive health coverage" },
    { icon: "flight", title: "Flexible PTO", description: "Unlimited paid time off" },
    { icon: "home", title: "Remote Work", description: "Work from anywhere globally" },
    { icon: "school", title: "Learning Budget", description: "$2,500 annual learning stipend" },
    { icon: "child_care", title: "Parental Leave", description: "16 weeks paid parental leave" },
];

const openings = [
    {
        title: "Senior Game Developer",
        department: "Engineering",
        location: "San Francisco / Remote",
        type: "Full-time",
        posted: "3 days ago",
    },
    {
        title: "Product Designer",
        department: "Design",
        location: "London / Remote",
        type: "Full-time",
        posted: "1 week ago",
    },
    {
        title: "Community Manager",
        department: "Community",
        location: "Remote",
        type: "Full-time",
        posted: "2 days ago",
    },
    {
        title: "Data Scientist",
        department: "Data",
        location: "San Francisco",
        type: "Full-time",
        posted: "5 days ago",
    },
    {
        title: "DevOps Engineer",
        department: "Engineering",
        location: "Tokyo / Remote",
        type: "Full-time",
        posted: "1 day ago",
    },
    {
        title: "Marketing Specialist",
        department: "Marketing",
        location: "London",
        type: "Full-time",
        posted: "4 days ago",
    },
];

const values = [
    {
        title: "Play to Win",
        description: "We approach every challenge with competitive spirit and determination to succeed.",
    },
    {
        title: "Level Up Together",
        description: "We grow as a team, supporting each other and celebrating collective victories.",
    },
    {
        title: "Think Like a Player",
        description: "We put gamers first in every decision we make.",
    },
    {
        title: "Be Bold, Take Risks",
        description: "We embrace innovation and aren't afraid to try new things.",
    },
];

const departments = ["All", "Engineering", "Design", "Community", "Marketing", "Data", "Operations"];

export default function CareersPage() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden py-20 lg:py-28">
                    <div className="absolute inset-0 bg-gradient-to-b from-green-500/20 via-primary/10 to-transparent" />
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

                    <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="inline-block px-4 py-1.5 bg-green-500/20 text-green-400 text-sm font-semibold rounded-full mb-6 animate-fadeInUp">
                            We&apos;re Hiring!
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fadeInUp" style={{ color: "var(--text-primary)", animationDelay: "100ms" }}>
                            Build the Future of
                            <span className="bg-gradient-to-r from-green-400 via-primary to-purple-500 bg-clip-text text-transparent"> Gaming</span>
                        </h1>
                        <p className="text-xl max-w-2xl mx-auto mb-8 animate-fadeInUp" style={{ color: "var(--text-secondary)", animationDelay: "200ms" }}>
                            Join our team of passionate gamers and builders creating the world&apos;s best gaming platform.
                        </p>
                        <Link
                            href="#openings"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-all hover:scale-105 animate-fadeInUp"
                            style={{ animationDelay: "300ms" }}
                        >
                            <span className="material-symbols-outlined">work</span>
                            View Open Positions
                        </Link>
                    </div>
                </div>

                {/* Our Values */}
                <div className="py-16" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <h2 className="text-3xl font-bold text-center mb-12" style={{ color: "var(--text-primary)" }}>
                            Our Values
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {values.map((value, index) => (
                                <div
                                    key={value.title}
                                    className="p-6 rounded-2xl border transition-all duration-300 hover:border-green-500/30 animate-fadeInUp"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    <h3 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>{value.title}</h3>
                                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Benefits */}
                <div className="py-16">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                Perks & Benefits
                            </h2>
                            <p className="text-lg max-w-xl mx-auto" style={{ color: "var(--text-secondary)" }}>
                                We take care of our team so they can take care of our community.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={benefit.title}
                                    className="flex items-start gap-4 p-5 rounded-xl border animate-fadeInUp"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        animationDelay: `${index * 50}ms`,
                                    }}
                                >
                                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                                        <span className="material-symbols-outlined text-green-400">{benefit.icon}</span>
                                    </div>
                                    <div>
                                        <h4 className="font-bold" style={{ color: "var(--text-primary)" }}>{benefit.title}</h4>
                                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{benefit.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Open Positions */}
                <div id="openings" className="py-16" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
                            <div>
                                <h2 className="text-3xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
                                    Open Positions
                                </h2>
                                <p style={{ color: "var(--text-secondary)" }}>{openings.length} roles available</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {departments.map((dept) => (
                                    <button
                                        key={dept}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${dept === "All" ? "bg-green-500 text-white" : ""}`}
                                        style={dept !== "All" ? { backgroundColor: "var(--bg-card)", color: "var(--text-secondary)", border: "1px solid var(--border-color)" } : undefined}
                                    >
                                        {dept}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            {openings.map((job, index) => (
                                <div
                                    key={job.title}
                                    className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl border transition-all hover:border-green-500/30 animate-fadeInUp cursor-pointer"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        animationDelay: `${index * 50}ms`,
                                    }}
                                >
                                    <div>
                                        <h3 className="text-lg font-bold group-hover:text-green-400 transition-colors" style={{ color: "var(--text-primary)" }}>
                                            {job.title}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-3 mt-2 text-sm" style={{ color: "var(--text-muted)" }}>
                                            <span className="flex items-center gap-1">
                                                <span className="material-symbols-outlined text-sm">business</span>
                                                {job.department}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <span className="material-symbols-outlined text-sm">location_on</span>
                                                {job.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <span className="material-symbols-outlined text-sm">schedule</span>
                                                {job.type}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{job.posted}</span>
                                        <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all flex items-center gap-1">
                                            Apply
                                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="py-16">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-500/30 via-primary/20 to-purple-500/30 border border-green-500/20 p-12 text-center">
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                    Don&apos;t See the Right Role?
                                </h3>
                                <p className="max-w-xl mx-auto mb-8" style={{ color: "var(--text-secondary)" }}>
                                    We&apos;re always looking for talented people. Send us your resume and we&apos;ll reach out when a matching role opens up.
                                </p>
                                <button className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2 mx-auto">
                                    <span className="material-symbols-outlined">mail</span>
                                    Submit Your Resume
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

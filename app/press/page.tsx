"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const pressReleases = [
    {
        date: "Jan 8, 2026",
        title: "NexusPlay Reaches 10 Million Active Users",
        excerpt: "Major milestone as platform celebrates unprecedented growth in the gaming industry.",
        category: "Company News",
    },
    {
        date: "Dec 15, 2025",
        title: "NexusPlay Launches Ultimate Pass Annual Subscription",
        excerpt: "New subscription tier offers two months free and exclusive annual rewards.",
        category: "Product",
    },
    {
        date: "Nov 28, 2025",
        title: "Partnership Announcement: Major Publisher Joins Platform",
        excerpt: "Strategic partnership brings hundreds of AAA titles to NexusPlay.",
        category: "Partnerships",
    },
    {
        date: "Oct 10, 2025",
        title: "NexusPlay Expands to 150+ Countries",
        excerpt: "Global expansion brings localized support and regional pricing to more markets.",
        category: "Expansion",
    },
];

const mediaContacts = [
    { name: "Sarah Johnson", role: "Head of Communications", email: "sarah.johnson@nexusplay.com" },
    { name: "Michael Chen", role: "PR Manager - Americas", email: "michael.chen@nexusplay.com" },
    { name: "Emma Williams", role: "PR Manager - EMEA", email: "emma.williams@nexusplay.com" },
];

const stats = [
    { value: "10M+", label: "Active Players" },
    { value: "50K+", label: "Games" },
    { value: "150+", label: "Countries" },
    { value: "500+", label: "Team Members" },
];

export default function PressPage() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden py-16 lg:py-20">
                    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 via-transparent to-transparent" />
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl" />

                    <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="inline-block px-4 py-1.5 bg-orange-500/20 text-orange-400 text-sm font-semibold rounded-full mb-6 animate-fadeInUp">
                            Press & Media
                        </span>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-4 animate-fadeInUp" style={{ color: "var(--text-primary)", animationDelay: "100ms" }}>
                            NexusPlay Newsroom
                        </h1>
                        <p className="text-lg max-w-xl mx-auto animate-fadeInUp" style={{ color: "var(--text-secondary)", animationDelay: "200ms" }}>
                            Find the latest news, press releases, media resources, and brand assets.
                        </p>
                    </div>
                </div>

                {/* Stats */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 -mt-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                        {stats.map((stat, index) => (
                            <div
                                key={stat.label}
                                className="text-center p-6 rounded-2xl border animate-fadeInUp"
                                style={{
                                    backgroundColor: "var(--bg-card)",
                                    borderColor: "var(--border-color)",
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <p className="text-3xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{stat.value}</p>
                                <p className="text-sm" style={{ color: "var(--text-muted)" }}>{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Press Releases */}
                <div className="py-16">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--text-primary)" }}>
                            Latest Press Releases
                        </h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {pressReleases.map((release, index) => (
                                <div
                                    key={release.title}
                                    className="group p-6 rounded-2xl border transition-all duration-300 hover:border-orange-500/30 cursor-pointer animate-fadeInUp"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="text-xs px-2 py-1 rounded-full bg-orange-500/20 text-orange-400 font-medium">
                                            {release.category}
                                        </span>
                                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{release.date}</span>
                                    </div>
                                    <h3 className="text-lg font-bold mb-2 group-hover:text-orange-400 transition-colors" style={{ color: "var(--text-primary)" }}>
                                        {release.title}
                                    </h3>
                                    <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>{release.excerpt}</p>
                                    <span className="inline-flex items-center gap-1 text-sm text-orange-400 group-hover:gap-2 transition-all">
                                        Read more
                                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="text-center mt-8">
                            <button
                                className="px-6 py-3 rounded-lg font-medium border transition-all hover:border-orange-500/50"
                                style={{ backgroundColor: "var(--bg-card)", color: "var(--text-primary)", borderColor: "var(--border-color)" }}
                            >
                                View All Press Releases
                            </button>
                        </div>
                    </div>
                </div>

                {/* Media Kit & Brand Assets */}
                <div className="py-16" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="grid lg:grid-cols-2 gap-8">
                            <div className="p-8 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-2xl text-orange-400">folder_zip</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold" style={{ color: "var(--text-primary)" }}>Media Kit</h3>
                                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>ZIP • 25 MB</p>
                                    </div>
                                </div>
                                <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                                    Complete media kit with high-resolution logos, product screenshots, executive photos, and company fact sheet.
                                </p>
                                <button className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined">download</span>
                                    Download Media Kit
                                </button>
                            </div>

                            <div className="p-8 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-2xl text-primary">palette</span>
                                    </div>
                                    <div>
                                        <h3 className="font-bold" style={{ color: "var(--text-primary)" }}>Brand Guidelines</h3>
                                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>PDF • 8 MB</p>
                                    </div>
                                </div>
                                <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                                    Official brand guidelines including logo usage, color palette, typography, and visual style specifications.
                                </p>
                                <button className="w-full py-3 bg-primary hover:bg-blue-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined">download</span>
                                    Download Guidelines
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Media Contacts */}
                <div className="py-16">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--text-primary)" }}>
                            Media Contacts
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6 max-w-4xl">
                            {mediaContacts.map((contact, index) => (
                                <div
                                    key={contact.name}
                                    className="p-6 rounded-2xl border animate-fadeInUp"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    <h3 className="font-bold mb-1" style={{ color: "var(--text-primary)" }}>{contact.name}</h3>
                                    <p className="text-sm mb-3" style={{ color: "var(--text-muted)" }}>{contact.role}</p>
                                    <a href={`mailto:${contact.email}`} className="text-sm text-primary hover:underline">
                                        {contact.email}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Press Inquiries CTA */}
                <div className="py-12" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="max-w-2xl mx-auto text-center">
                            <h3 className="text-xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                Press Inquiries
                            </h3>
                            <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                                For all press and media inquiries, please reach out to our communications team.
                            </p>
                            <Link
                                href="mailto:press@nexusplay.com"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-all hover:scale-105"
                            >
                                <span className="material-symbols-outlined">mail</span>
                                press@nexusplay.com
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

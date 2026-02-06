"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

type StatusType = "operational" | "degraded" | "outage" | "maintenance";

const services = [
    { name: "Store & Purchases", status: "operational" as StatusType, uptime: 99.99 },
    { name: "Game Downloads", status: "operational" as StatusType, uptime: 99.97 },
    { name: "Cloud Saves", status: "operational" as StatusType, uptime: 99.95 },
    { name: "Multiplayer Services", status: "operational" as StatusType, uptime: 99.91 },
    { name: "Community Forums", status: "operational" as StatusType, uptime: 99.99 },
    { name: "Authentication", status: "operational" as StatusType, uptime: 99.99 },
    { name: "Friend Services", status: "operational" as StatusType, uptime: 99.94 },
    { name: "Streaming (Cloud Gaming)", status: "operational" as StatusType, uptime: 99.87 },
];

const recentIncidents = [
    {
        date: "Jan 10, 2026",
        title: "Scheduled Maintenance Completed",
        description: "Database optimization and security updates were successfully applied.",
        status: "resolved",
    },
    {
        date: "Jan 5, 2026",
        title: "Download Server Delays",
        description: "Some users experienced slower download speeds in EU regions. Issue was resolved after load balancer adjustments.",
        status: "resolved",
    },
    {
        date: "Dec 28, 2025",
        title: "Payment Processing Delay",
        description: "Brief delay in payment confirmations due to third-party payment provider issues.",
        status: "resolved",
    },
];

const statusConfig = {
    operational: { color: "#22c55e", label: "Operational", icon: "check_circle" },
    degraded: { color: "#f59e0b", label: "Degraded", icon: "warning" },
    outage: { color: "#ef4444", label: "Outage", icon: "error" },
    maintenance: { color: "#6366f1", label: "Maintenance", icon: "build" },
};

export default function SystemStatusPage() {
    const allOperational = services.every(s => s.status === "operational");
    const overallStatus = allOperational ? "operational" : "degraded";

    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden py-16 lg:py-20">
                    <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 via-transparent to-transparent" />

                    <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <div
                            className={`inline-flex items-center gap-3 px-6 py-3 rounded-full mb-8 animate-fadeInUp`}
                            style={{ backgroundColor: `${statusConfig[overallStatus].color}20` }}
                        >
                            <span
                                className="material-symbols-outlined text-2xl animate-pulse"
                                style={{ color: statusConfig[overallStatus].color }}
                            >
                                {statusConfig[overallStatus].icon}
                            </span>
                            <span className="font-semibold" style={{ color: statusConfig[overallStatus].color }}>
                                {allOperational ? "All Systems Operational" : "Some Systems Affected"}
                            </span>
                        </div>

                        <h1 className="text-4xl lg:text-5xl font-bold mb-4 animate-fadeInUp" style={{ color: "var(--text-primary)", animationDelay: "100ms" }}>
                            System Status
                        </h1>
                        <p className="text-lg max-w-xl mx-auto animate-fadeInUp" style={{ color: "var(--text-secondary)", animationDelay: "200ms" }}>
                            Real-time status of NexusPlay services. Updated every 60 seconds.
                        </p>

                        <p className="text-sm mt-6 animate-fadeInUp" style={{ color: "var(--text-muted)", animationDelay: "300ms" }}>
                            Last updated: January 12, 2026 at 3:15 PM UTC
                        </p>
                    </div>
                </div>

                {/* Services Status */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-16">
                    <div className="grid gap-4 max-w-4xl mx-auto">
                        {services.map((service, index) => (
                            <div
                                key={service.name}
                                className="flex items-center justify-between p-5 rounded-xl border transition-all hover:border-primary/30 animate-fadeInUp"
                                style={{
                                    backgroundColor: "var(--bg-card)",
                                    borderColor: "var(--border-color)",
                                    animationDelay: `${index * 50}ms`,
                                }}
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-3 h-3 rounded-full animate-pulse"
                                        style={{ backgroundColor: statusConfig[service.status].color }}
                                    />
                                    <span className="font-medium" style={{ color: "var(--text-primary)" }}>{service.name}</span>
                                </div>

                                <div className="flex items-center gap-6">
                                    <span className="text-sm hidden sm:block" style={{ color: "var(--text-muted)" }}>
                                        {service.uptime}% uptime
                                    </span>
                                    <span
                                        className="text-sm font-medium px-3 py-1 rounded-full"
                                        style={{
                                            color: statusConfig[service.status].color,
                                            backgroundColor: `${statusConfig[service.status].color}15`,
                                        }}
                                    >
                                        {statusConfig[service.status].label}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Uptime Bar */}
                <div className="py-12" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                                90-Day Uptime History
                            </h2>
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: 90 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="flex-1 h-8 rounded-sm transition-all hover:scale-y-150"
                                        style={{
                                            backgroundColor: i === 45 || i === 67 ? "#f59e0b" : "#22c55e",
                                            opacity: 0.8,
                                        }}
                                        title={`Day ${90 - i}: ${i === 45 || i === 67 ? "Minor incident" : "Operational"}`}
                                    />
                                ))}
                            </div>
                            <div className="flex justify-between text-sm" style={{ color: "var(--text-muted)" }}>
                                <span>90 days ago</span>
                                <span>Today</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Incidents */}
                <div className="py-16">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="max-w-4xl mx-auto">
                            <h2 className="text-2xl font-bold mb-8" style={{ color: "var(--text-primary)" }}>
                                Past Incidents
                            </h2>

                            <div className="space-y-6">
                                {recentIncidents.map((incident, index) => (
                                    <div
                                        key={index}
                                        className="p-6 rounded-xl border animate-fadeInUp"
                                        style={{
                                            backgroundColor: "var(--bg-card)",
                                            borderColor: "var(--border-color)",
                                            animationDelay: `${index * 100}ms`,
                                        }}
                                    >
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className="font-bold" style={{ color: "var(--text-primary)" }}>{incident.title}</h3>
                                            <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-500 font-medium">
                                                Resolved
                                            </span>
                                        </div>
                                        <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>
                                            {incident.description}
                                        </p>
                                        <span className="text-xs" style={{ color: "var(--text-muted)" }}>{incident.date}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="text-center mt-8">
                                <button
                                    className="px-6 py-3 rounded-lg font-medium transition-all border hover:border-primary/50"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        color: "var(--text-primary)",
                                        borderColor: "var(--border-color)",
                                    }}
                                >
                                    View All Incidents
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subscribe Section */}
                <div className="py-12" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="max-w-2xl mx-auto text-center">
                            <h3 className="text-xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                Get Status Updates
                            </h3>
                            <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>
                                Subscribe to receive notifications about service incidents and maintenance.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-3 rounded-lg border text-sm focus:outline-none focus:border-primary transition-colors"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        color: "var(--text-primary)",
                                    }}
                                />
                                <button className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-semibold rounded-lg transition-all hover:scale-105">
                                    Subscribe
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Help Links */}
                <div className="py-12">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="flex flex-wrap justify-center gap-6">
                            <Link
                                href="/support"
                                className="inline-flex items-center gap-2 text-primary hover:underline"
                            >
                                <span className="material-symbols-outlined">help</span>
                                Visit Help Center
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 text-primary hover:underline"
                            >
                                <span className="material-symbols-outlined">chat</span>
                                Contact Support
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

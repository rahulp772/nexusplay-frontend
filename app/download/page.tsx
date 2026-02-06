"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const platforms = [
    {
        name: "Windows",
        icon: "desktop_windows",
        version: "Windows 10/11",
        size: "85 MB",
        color: "#0078D4",
    },
    {
        name: "macOS",
        icon: "laptop_mac",
        version: "macOS 11+",
        size: "92 MB",
        color: "#555555",
    },
    {
        name: "Android",
        icon: "phone_android",
        version: "Android 8+",
        size: "45 MB",
        color: "#3DDC84",
    },
    {
        name: "iOS",
        icon: "phone_iphone",
        version: "iOS 14+",
        size: "52 MB",
        color: "#000000",
    },
];

const features = [
    {
        icon: "speed",
        title: "Lightning Fast Downloads",
        description: "Download your games at maximum speed with our optimized network infrastructure.",
    },
    {
        icon: "cloud_sync",
        title: "Cloud Saves",
        description: "Your progress is automatically synced across all your devices.",
    },
    {
        icon: "notifications_active",
        title: "Real-time Notifications",
        description: "Get instant alerts for sales, game updates, and friend activity.",
    },
    {
        icon: "security",
        title: "Secure & Private",
        description: "End-to-end encryption keeps your data safe and secure.",
    },
    {
        icon: "group",
        title: "Social Features",
        description: "Connect with friends, join parties, and share your gaming moments.",
    },
    {
        icon: "widgets",
        title: "Desktop Overlay",
        description: "Access NexusPlay features without leaving your game.",
    },
];

const systemRequirements = {
    minimum: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i3-4150 / AMD A8-6500",
        memory: "4 GB RAM",
        storage: "500 MB available space",
        network: "Broadband Internet connection",
    },
    recommended: {
        os: "Windows 11 64-bit",
        processor: "Intel Core i5-8400 / AMD Ryzen 5 2600",
        memory: "8 GB RAM",
        storage: "1 GB available space",
        network: "Broadband Internet connection",
    },
};

export default function DownloadPage() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden py-20 lg:py-28">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-transparent" />
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

                    <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-6 animate-fadeInUp">
                            Download NexusPlay
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fadeInUp" style={{ color: "var(--text-primary)", animationDelay: "100ms" }}>
                            Available on All Your
                            <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent"> Devices</span>
                        </h1>
                        <p className="text-xl max-w-2xl mx-auto mb-12 animate-fadeInUp" style={{ color: "var(--text-secondary)", animationDelay: "200ms" }}>
                            Download the NexusPlay app and access your entire library, connect with friends, and never miss a sale.
                        </p>
                    </div>
                </div>

                {/* Platform Downloads */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 -mt-8 relative z-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {platforms.map((platform, index) => (
                            <div
                                key={platform.name}
                                className="group relative overflow-hidden rounded-2xl p-6 border transition-all duration-300 hover:scale-105 hover:border-primary/50 animate-fadeInUp"
                                style={{
                                    backgroundColor: "var(--bg-card)",
                                    borderColor: "var(--border-color)",
                                    animationDelay: `${300 + index * 100}ms`,
                                }}
                            >
                                <div
                                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                                    style={{ backgroundColor: `${platform.color}20` }}
                                >
                                    <span className="material-symbols-outlined text-3xl" style={{ color: platform.color }}>
                                        {platform.icon}
                                    </span>
                                </div>
                                <h3 className="text-xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{platform.name}</h3>
                                <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>{platform.version} • {platform.size}</p>
                                <button
                                    className="w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:scale-[1.02]"
                                    style={{ backgroundColor: platform.color, color: "#fff" }}
                                >
                                    <span className="material-symbols-outlined text-lg">download</span>
                                    Download
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Features Section */}
                <div className="py-20">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                Everything You Need
                            </h2>
                            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
                                The NexusPlay app brings the full gaming experience to your desktop and mobile devices.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {features.map((feature, index) => (
                                <div
                                    key={feature.title}
                                    className="group p-6 rounded-2xl border transition-all duration-300 hover:border-primary/30 animate-fadeInUp"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                                        <span className="material-symbols-outlined text-2xl text-primary">{feature.icon}</span>
                                    </div>
                                    <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>{feature.title}</h3>
                                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Requirements */}
                <div className="py-16" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <h2 className="text-2xl font-bold mb-8 text-center" style={{ color: "var(--text-primary)" }}>
                            System Requirements (Windows)
                        </h2>

                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            <div className="p-6 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                                    <span className="material-symbols-outlined text-yellow-500">check_circle</span>
                                    Minimum
                                </h3>
                                <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                                    {Object.entries(systemRequirements.minimum).map(([key, value]) => (
                                        <li key={key} className="flex justify-between">
                                            <span className="capitalize" style={{ color: "var(--text-muted)" }}>{key}:</span>
                                            <span>{value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-6 rounded-2xl border border-primary/30" style={{ backgroundColor: "var(--bg-card)" }}>
                                <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                                    <span className="material-symbols-outlined text-green-500">verified</span>
                                    Recommended
                                </h3>
                                <ul className="space-y-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                                    {Object.entries(systemRequirements.recommended).map(([key, value]) => (
                                        <li key={key} className="flex justify-between">
                                            <span className="capitalize" style={{ color: "var(--text-muted)" }}>{key}:</span>
                                            <span>{value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="py-16">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/30 via-purple-600/20 to-blue-600/30 border border-primary/20 p-12 text-center">
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>Already Have NexusPlay?</h3>
                                <p className="max-w-xl mx-auto mb-8" style={{ color: "var(--text-secondary)" }}>
                                    Open the app and start exploring thousands of games in our store.
                                </p>
                                <Link
                                    href="/store"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-105"
                                >
                                    <span className="material-symbols-outlined">storefront</span>
                                    Browse Store
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

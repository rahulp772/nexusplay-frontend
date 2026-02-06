"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface CookieCategory {
    id: string;
    name: string;
    description: string;
    required: boolean;
    enabled: boolean;
    cookies: string[];
}

const initialCategories: CookieCategory[] = [
    {
        id: "essential",
        name: "Essential Cookies",
        description: "These cookies are necessary for the website to function and cannot be disabled. They are usually set in response to your actions like logging in or filling forms.",
        required: true,
        enabled: true,
        cookies: ["session_id", "auth_token", "csrf_token", "preferences"],
    },
    {
        id: "analytics",
        name: "Analytics Cookies",
        description: "These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously.",
        required: false,
        enabled: true,
        cookies: ["_ga", "_gid", "_gat", "analytics_session"],
    },
    {
        id: "functional",
        name: "Functional Cookies",
        description: "These cookies enable enhanced functionality and personalization, such as remembering your preferences and settings.",
        required: false,
        enabled: true,
        cookies: ["theme_preference", "language", "region", "recent_views"],
    },
    {
        id: "marketing",
        name: "Marketing Cookies",
        description: "These cookies are used to track visitors across websites to display relevant advertisements based on your interests.",
        required: false,
        enabled: false,
        cookies: ["_fbp", "ads_session", "marketing_id", "attribution"],
    },
];

export default function CookieSettingsPage() {
    const [categories, setCategories] = useState<CookieCategory[]>(initialCategories);
    const [saved, setSaved] = useState(false);

    const handleToggle = (id: string) => {
        setCategories(prev =>
            prev.map(cat =>
                cat.id === id && !cat.required
                    ? { ...cat, enabled: !cat.enabled }
                    : cat
            )
        );
        setSaved(false);
    };

    const handleAcceptAll = () => {
        setCategories(prev =>
            prev.map(cat => ({ ...cat, enabled: true }))
        );
        setSaved(true);
    };

    const handleRejectNonEssential = () => {
        setCategories(prev =>
            prev.map(cat => ({ ...cat, enabled: cat.required }))
        );
        setSaved(true);
    };

    const handleSave = () => {
        // In production, this would save to cookies/localStorage
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen py-12" style={{ backgroundColor: "var(--bg-primary)" }}>
                <div className="mx-auto max-w-[900px] px-6 lg:px-10">
                    {/* Header */}
                    <div className="mb-12">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm text-primary hover:underline mb-6"
                        >
                            <span className="material-symbols-outlined text-lg">arrow_back</span>
                            Back to Home
                        </Link>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            Cookie Settings
                        </h1>
                        <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                            Manage your cookie preferences. You can enable or disable different types of cookies below.
                        </p>
                    </div>

                    {/* Quick Actions */}
                    <div className="flex flex-wrap gap-4 mb-8">
                        <button
                            onClick={handleAcceptAll}
                            className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-semibold rounded-lg transition-all hover:scale-105"
                        >
                            Accept All
                        </button>
                        <button
                            onClick={handleRejectNonEssential}
                            className="px-6 py-3 font-semibold rounded-lg transition-all border hover:border-primary/50"
                            style={{ backgroundColor: "var(--bg-card)", color: "var(--text-primary)", borderColor: "var(--border-color)" }}
                        >
                            Reject Non-Essential
                        </button>
                    </div>

                    {/* Cookie Categories */}
                    <div className="space-y-4 mb-8">
                        {categories.map((category) => (
                            <div
                                key={category.id}
                                className="p-6 rounded-2xl border transition-all"
                                style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                            >
                                <div className="flex items-start justify-between gap-4 mb-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                                                {category.name}
                                            </h3>
                                            {category.required && (
                                                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-500/20 text-gray-400 font-medium">
                                                    Required
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                                            {category.description}
                                        </p>
                                    </div>

                                    {/* Toggle */}
                                    <button
                                        onClick={() => handleToggle(category.id)}
                                        disabled={category.required}
                                        className={`relative w-14 h-8 rounded-full transition-all ${category.required ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                                            }`}
                                        style={{
                                            backgroundColor: category.enabled ? "#22c55e" : "var(--bg-surface)",
                                        }}
                                    >
                                        <span
                                            className="absolute top-1 w-6 h-6 rounded-full bg-white shadow transition-all"
                                            style={{
                                                left: category.enabled ? "calc(100% - 28px)" : "4px",
                                            }}
                                        />
                                    </button>
                                </div>

                                {/* Cookie List */}
                                <div className="flex flex-wrap gap-2">
                                    {category.cookies.map((cookie) => (
                                        <span
                                            key={cookie}
                                            className="text-xs px-2 py-1 rounded font-mono"
                                            style={{ backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }}
                                        >
                                            {cookie}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Save Button */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleSave}
                            className="px-8 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                        >
                            <span className="material-symbols-outlined">save</span>
                            Save Preferences
                        </button>
                        {saved && (
                            <span className="text-green-500 flex items-center gap-1 animate-fadeIn">
                                <span className="material-symbols-outlined">check_circle</span>
                                Preferences saved!
                            </span>
                        )}
                    </div>

                    {/* More Info */}
                    <div className="mt-12 p-6 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                        <h3 className="font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            About Cookies
                        </h3>
                        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                            Cookies are small text files stored on your device that help us provide and improve our services. We use cookies for various purposes including authentication, personalization, and analytics.
                        </p>
                        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                            You can change your preferences at any time by returning to this page. Note that blocking certain cookies may impact your experience on our platform.
                        </p>
                        <div className="flex gap-4">
                            <Link href="/privacy-policy" className="text-sm text-primary hover:underline">
                                Privacy Policy
                            </Link>
                            <Link href="/terms-of-service" className="text-sm text-primary hover:underline">
                                Terms of Service
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

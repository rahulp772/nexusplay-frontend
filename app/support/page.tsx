"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SupportHero from "../components/support/SupportHero";
import ContactOptions from "../components/support/ContactOptions";
import FAQAccordion from "../components/support/FAQAccordion";
import {
    faqData,
    faqCategories,
    categoryIcons,
    contactOptions,
    searchFAQs,
    getFAQsByCategory,
    FAQCategory,
} from "../data/support";

export default function SupportPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState<FAQCategory | "All">("All");

    // Filter FAQs based on search and category
    const filteredFAQs = searchQuery
        ? searchFAQs(searchQuery)
        : activeCategory === "All"
            ? faqData
            : getFAQsByCategory(activeCategory);

    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Page Header */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pt-8 pb-6">
                    <div className="flex flex-col gap-2 mb-8">
                        <h1 className="text-4xl lg:text-5xl font-bold" style={{ color: "var(--text-primary)" }}>
                            Support Center
                        </h1>
                        <p className="text-lg max-w-2xl" style={{ color: "var(--text-secondary)" }}>
                            Find answers, get help, and connect with our support team.
                        </p>
                    </div>

                    {/* Hero Section */}
                    <SupportHero />
                </div>

                {/* Contact Options */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>Get in Touch</h2>
                    <ContactOptions options={contactOptions} />
                </div>

                {/* FAQ Section */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
                        <h2 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
                            Frequently Asked Questions
                        </h2>

                        {/* Search */}
                        <div className="relative w-full lg:w-80">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                                search
                            </span>
                            <input
                                type="text"
                                placeholder="Search FAQs..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-card-dark border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    {/* Category Tabs */}
                    {!searchQuery && (
                        <div className="flex flex-wrap gap-2 mb-8">
                            <button
                                onClick={() => setActiveCategory("All")}
                                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center gap-2 ${activeCategory === "All"
                                    ? "bg-primary text-white"
                                    : "bg-card-dark text-gray-400 hover:text-white hover:bg-[#1e2a40]"
                                    }`}
                            >
                                <span className="material-symbols-outlined text-lg">apps</span>
                                All
                            </button>
                            {faqCategories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setActiveCategory(category)}
                                    className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center gap-2 ${activeCategory === category
                                        ? "bg-primary text-white"
                                        : "bg-card-dark text-gray-400 hover:text-white hover:bg-[#1e2a40]"
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-lg">
                                        {categoryIcons[category]}
                                    </span>
                                    {category}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* FAQ List */}
                    {filteredFAQs.length > 0 ? (
                        <FAQAccordion faqs={filteredFAQs} />
                    ) : (
                        <div className="text-center py-16 bg-card-dark rounded-xl border border-border-dark">
                            <span className="material-symbols-outlined text-6xl text-gray-600 mb-4">
                                search_off
                            </span>
                            <p className="text-lg" style={{ color: "var(--text-secondary)" }}>No results found for &quot;{searchQuery}&quot;</p>
                            <p className="text-gray-500 text-sm mt-2">Try different keywords or browse by category</p>
                        </div>
                    )}
                </div>

                {/* Contact Form Section */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-16">
                    <div className="bg-card-dark rounded-2xl border border-border-dark p-8 lg:p-12">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Left Side - Info */}
                            <div>
                                <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                    Still Need Help?
                                </h2>
                                <p className="mb-6" style={{ color: "var(--text-secondary)" }}>
                                    Can&apos;t find what you&apos;re looking for? Send us a message and our support team will get back to you within 24 hours.
                                </p>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary">mail</span>
                                        <span className="text-gray-300">support@nexusplay.com</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary">schedule</span>
                                        <span className="text-gray-300">24/7 Support Available</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary">language</span>
                                        <span className="text-gray-300">Support in 15+ languages</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right Side - Form */}
                            <div>
                                <form className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                                Name
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Your name"
                                                className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                placeholder="your@email.com"
                                                className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Subject
                                        </label>
                                        <select className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-lg text-white focus:outline-none focus:border-primary transition-colors">
                                            <option value="">Select a topic</option>
                                            <option value="account">Account Issues</option>
                                            <option value="payment">Payment & Billing</option>
                                            <option value="technical">Technical Support</option>
                                            <option value="games">Game Issues</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-400 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            placeholder="Describe your issue..."
                                            rows={4}
                                            className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                                    >
                                        <span className="material-symbols-outlined">send</span>
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const contactMethods = [
    {
        icon: "chat",
        title: "Live Chat",
        description: "Chat with our support team in real-time",
        availability: "24/7 Available",
        action: "Start Chat",
        color: "#22c55e",
    },
    {
        icon: "mail",
        title: "Email Support",
        description: "Get help via email within 24 hours",
        availability: "support@nexusplay.com",
        action: "Send Email",
        color: "#0d59f2",
    },
    {
        icon: "phone",
        title: "Phone Support",
        description: "Speak directly with our support team",
        availability: "+1 (800) 555-0199",
        action: "Call Now",
        color: "#a855f7",
    },
    {
        icon: "forum",
        title: "Community Forums",
        description: "Get help from the community",
        availability: "Active community",
        action: "Visit Forums",
        color: "#f59e0b",
    },
];

const offices = [
    {
        city: "San Francisco",
        country: "USA",
        address: "123 Gaming Boulevard, SF, CA 94102",
        type: "Headquarters",
    },
    {
        city: "London",
        country: "UK",
        address: "45 Tech Lane, London EC2A 1AB",
        type: "European Office",
    },
    {
        city: "Tokyo",
        country: "Japan",
        address: "7-1 Shibuya, Tokyo 150-0002",
        type: "Asia Pacific Office",
    },
];

const departments = [
    { name: "General Inquiries", email: "info@nexusplay.com" },
    { name: "Press & Media", email: "press@nexusplay.com" },
    { name: "Partnerships", email: "partners@nexusplay.com" },
    { name: "Careers", email: "careers@nexusplay.com" },
];

export default function ContactPage() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden py-16 lg:py-20">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent" />
                    <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

                    <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-6 animate-fadeInUp">
                            Contact Us
                        </span>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-4 animate-fadeInUp" style={{ color: "var(--text-primary)", animationDelay: "100ms" }}>
                            We&apos;re Here to Help
                        </h1>
                        <p className="text-lg max-w-xl mx-auto animate-fadeInUp" style={{ color: "var(--text-secondary)", animationDelay: "200ms" }}>
                            Have questions? Our team is ready to assist you. Choose your preferred way to reach us.
                        </p>
                    </div>
                </div>

                {/* Contact Methods */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 pb-16">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactMethods.map((method, index) => (
                            <div
                                key={method.title}
                                className="group p-6 rounded-2xl border transition-all duration-300 hover:scale-105 hover:border-primary/30 animate-fadeInUp"
                                style={{
                                    backgroundColor: "var(--bg-card)",
                                    borderColor: "var(--border-color)",
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                                    style={{ backgroundColor: `${method.color}20` }}
                                >
                                    <span className="material-symbols-outlined text-2xl" style={{ color: method.color }}>
                                        {method.icon}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold mb-1" style={{ color: "var(--text-primary)" }}>{method.title}</h3>
                                <p className="text-sm mb-3" style={{ color: "var(--text-secondary)" }}>{method.description}</p>
                                <p className="text-xs mb-4" style={{ color: "var(--text-muted)" }}>{method.availability}</p>
                                <button
                                    className="w-full py-2.5 rounded-lg font-semibold text-sm transition-all"
                                    style={{ backgroundColor: `${method.color}15`, color: method.color }}
                                >
                                    {method.action}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Form & Info */}
                <div className="py-16" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="grid lg:grid-cols-2 gap-12">
                            {/* Form */}
                            <div className="p-8 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                                    Send Us a Message
                                </h2>
                                <form className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                                First Name
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:border-primary transition-colors"
                                                style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)", color: "var(--text-primary)" }}
                                                placeholder="John"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                                Last Name
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:border-primary transition-colors"
                                                style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)", color: "var(--text-primary)" }}
                                                placeholder="Doe"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:border-primary transition-colors"
                                            style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)", color: "var(--text-primary)" }}
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                            Subject
                                        </label>
                                        <select
                                            className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:border-primary transition-colors"
                                            style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)", color: "var(--text-primary)" }}
                                        >
                                            <option value="">Select a topic</option>
                                            <option value="support">Technical Support</option>
                                            <option value="billing">Billing & Payments</option>
                                            <option value="account">Account Issues</option>
                                            <option value="feedback">Feedback & Suggestions</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                                            Message
                                        </label>
                                        <textarea
                                            rows={5}
                                            className="w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                                            style={{ backgroundColor: "var(--bg-primary)", borderColor: "var(--border-color)", color: "var(--text-primary)" }}
                                            placeholder="How can we help you?"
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

                            {/* Info */}
                            <div className="space-y-8">
                                {/* Departments */}
                                <div className="p-6 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                                        <span className="material-symbols-outlined text-primary">business</span>
                                        Department Contacts
                                    </h3>
                                    <ul className="space-y-3">
                                        {departments.map((dept) => (
                                            <li key={dept.name} className="flex justify-between items-center text-sm">
                                                <span style={{ color: "var(--text-secondary)" }}>{dept.name}</span>
                                                <a href={`mailto:${dept.email}`} className="text-primary hover:underline">{dept.email}</a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Offices */}
                                <div className="p-6 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                                        <span className="material-symbols-outlined text-primary">location_on</span>
                                        Our Offices
                                    </h3>
                                    <div className="space-y-4">
                                        {offices.map((office) => (
                                            <div key={office.city}>
                                                <p className="font-semibold" style={{ color: "var(--text-primary)" }}>
                                                    {office.city}, {office.country}
                                                    <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary">{office.type}</span>
                                                </p>
                                                <p className="text-sm" style={{ color: "var(--text-muted)" }}>{office.address}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Response Time */}
                                <div className="p-6 rounded-2xl bg-gradient-to-r from-primary/20 to-purple-500/20 border border-primary/30">
                                    <div className="flex items-start gap-4">
                                        <span className="material-symbols-outlined text-3xl text-primary">schedule</span>
                                        <div>
                                            <h4 className="font-bold mb-1" style={{ color: "var(--text-primary)" }}>Expected Response Time</h4>
                                            <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                                                We typically respond within 24 hours. For urgent issues, use our Live Chat for immediate assistance.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Links */}
                <div className="py-12">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="text-center">
                            <p className="mb-4" style={{ color: "var(--text-secondary)" }}>Looking for something else?</p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <Link href="/support" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition-all hover:border-primary/50" style={{ borderColor: "var(--border-color)", color: "var(--text-primary)" }}>
                                    <span className="material-symbols-outlined text-lg">help</span>
                                    Help Center
                                </Link>
                                <Link href="/system-status" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition-all hover:border-primary/50" style={{ borderColor: "var(--border-color)", color: "var(--text-primary)" }}>
                                    <span className="material-symbols-outlined text-lg">monitor_heart</span>
                                    System Status
                                </Link>
                                <Link href="/community" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border transition-all hover:border-primary/50" style={{ borderColor: "var(--border-color)", color: "var(--text-primary)" }}>
                                    <span className="material-symbols-outlined text-lg">forum</span>
                                    Community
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

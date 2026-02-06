import Link from "next/link";

export const metadata = {
    title: "Legal | NexusPlay",
    description: "Access all legal documents and policies for NexusPlay gaming platform.",
};

const legalDocuments = [
    {
        title: "Terms of Service",
        description: "The terms and conditions governing your use of NexusPlay.",
        href: "/terms-of-service",
        icon: "gavel",
        lastUpdated: "January 11, 2026",
    },
    {
        title: "Privacy Policy",
        description: "How we collect, use, and protect your personal information.",
        href: "/privacy-policy",
        icon: "security",
        lastUpdated: "January 11, 2026",
    },
    {
        title: "Refund Policy",
        description: "Our policy on refunds for digital game purchases.",
        href: "/refund-policy",
        icon: "receipt_long",
        lastUpdated: "January 11, 2026",
    },
    {
        title: "Cookie Policy",
        description: "Information about cookies and tracking technologies we use.",
        href: "/cookie-settings",
        icon: "cookie",
        lastUpdated: "January 11, 2026",
    },
];

const additionalPolicies = [
    { title: "DMCA Policy", description: "Our policy for handling copyright infringement claims." },
    { title: "Community Guidelines", description: "Rules for participating in the NexusPlay community." },
    { title: "Publisher Agreement", description: "Terms for game publishers on our platform." },
    { title: "Affiliate Program Terms", description: "Terms and conditions for our affiliate partners." },
    { title: "API Terms of Use", description: "Terms governing use of the NexusPlay API." },
    { title: "Accessibility Statement", description: "Our commitment to digital accessibility." },
];

export default function LegalPage() {
    return (
        <main className="min-h-screen py-12" style={{ backgroundColor: "var(--bg-primary)" }}>
            <div className="mx-auto max-w-[1000px] px-6 lg:px-10">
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
                        Legal
                    </h1>
                    <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                        All the legal documents and policies you need in one place.
                    </p>
                </div>

                {/* Main Documents */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {legalDocuments.map((doc) => (
                        <Link
                            key={doc.title}
                            href={doc.href}
                            className="group p-6 rounded-2xl border transition-all duration-300 hover:border-primary/50 hover:scale-[1.02]"
                            style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}
                        >
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                                    <span className="material-symbols-outlined text-xl text-primary">{doc.icon}</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold mb-1 group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                                        {doc.title}
                                    </h3>
                                    <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>{doc.description}</p>
                                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>Last updated: {doc.lastUpdated}</p>
                                </div>
                                <span className="material-symbols-outlined text-gray-500 group-hover:text-primary group-hover:translate-x-1 transition-all">
                                    arrow_forward
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Additional Policies */}
                <div className="p-8 rounded-2xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                    <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                        Additional Policies
                    </h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {additionalPolicies.map((policy) => (
                            <div
                                key={policy.title}
                                className="group flex items-center justify-between p-4 rounded-xl border transition-all hover:border-primary/30 cursor-pointer"
                                style={{ borderColor: "var(--border-color)" }}
                            >
                                <div>
                                    <h4 className="font-medium group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                                        {policy.title}
                                    </h4>
                                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{policy.description}</p>
                                </div>
                                <span className="material-symbols-outlined text-sm text-gray-500 group-hover:text-primary">
                                    arrow_forward
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Contact Info */}
                <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20">
                    <div className="flex items-start gap-4">
                        <span className="material-symbols-outlined text-2xl text-primary">help</span>
                        <div>
                            <h3 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>Questions About Our Policies?</h3>
                            <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
                                If you have any questions about our legal documents or need clarification, our legal team is here to help.
                            </p>
                            <a href="mailto:legal@nexusplay.com" className="text-primary hover:underline text-sm font-medium">
                                legal@nexusplay.com
                            </a>
                        </div>
                    </div>
                </div>

                {/* Trademark Notice */}
                <div className="mt-8 text-center text-xs" style={{ color: "var(--text-muted)" }}>
                    <p>
                        © 2024 Nexus Gaming Inc. All rights reserved. NexusPlay and the NexusPlay logo are trademarks of Nexus Gaming Inc.
                    </p>
                </div>
            </div>
        </main>
    );
}

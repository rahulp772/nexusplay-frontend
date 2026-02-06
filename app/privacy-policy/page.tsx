import Link from "next/link";

export const metadata = {
    title: "Privacy Policy | NexusPlay",
    description: "Learn how NexusPlay collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
    return (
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
                        Privacy Policy
                    </h1>
                    <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                        Last updated: January 11, 2026
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none space-y-8" style={{ color: "var(--text-secondary)" }}>
                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            1. Introduction
                        </h2>
                        <p>
                            Welcome to NexusPlay (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your privacy and ensuring you have a positive experience on our platform. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            2. Information We Collect
                        </h2>
                        <h3 className="text-xl font-semibold mb-3" style={{ color: "var(--text-primary)" }}>
                            2.1 Personal Information
                        </h3>
                        <p className="mb-4">We may collect personal information that you voluntarily provide, including:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Name and username</li>
                            <li>Email address</li>
                            <li>Billing and payment information</li>
                            <li>Profile information and avatar</li>
                            <li>Communication preferences</li>
                        </ul>

                        <h3 className="text-xl font-semibold mb-3 mt-6" style={{ color: "var(--text-primary)" }}>
                            2.2 Automatically Collected Information
                        </h3>
                        <p className="mb-4">When you access our services, we automatically collect:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Device information (type, operating system, browser)</li>
                            <li>IP address and location data</li>
                            <li>Usage data and gameplay statistics</li>
                            <li>Cookies and similar tracking technologies</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            3. How We Use Your Information
                        </h2>
                        <p className="mb-4">We use the collected information for various purposes:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Providing and maintaining our services</li>
                            <li>Processing transactions and sending related information</li>
                            <li>Personalizing your gaming experience</li>
                            <li>Communicating with you about updates, promotions, and news</li>
                            <li>Improving our platform and developing new features</li>
                            <li>Detecting and preventing fraud and abuse</li>
                            <li>Complying with legal obligations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            4. Data Sharing and Disclosure
                        </h2>
                        <p className="mb-4">We may share your information with:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Service Providers:</strong> Third-party companies that help us operate our platform</li>
                            <li><strong>Game Publishers:</strong> When necessary to fulfill game purchases or services</li>
                            <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                            <li><strong>Business Transfers:</strong> In connection with mergers, acquisitions, or asset sales</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            5. Data Security
                        </h2>
                        <p>
                            We implement appropriate technical and organizational security measures to protect your personal information. This includes encryption, secure servers, and regular security assessments. However, no method of transmission over the Internet is 100% secure, and we cannot guarantee absolute security.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            6. Your Rights
                        </h2>
                        <p className="mb-4">Depending on your location, you may have the following rights:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Access and receive a copy of your personal data</li>
                            <li>Rectify or update inaccurate information</li>
                            <li>Request deletion of your personal data</li>
                            <li>Object to or restrict processing of your data</li>
                            <li>Data portability</li>
                            <li>Withdraw consent at any time</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            7. Children&apos;s Privacy
                        </h2>
                        <p>
                            Our services are not intended for users under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected such information, we will take steps to delete it promptly.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            8. Contact Us
                        </h2>
                        <p className="mb-4">
                            If you have any questions about this Privacy Policy, please contact us at:
                        </p>
                        <div className="p-6 rounded-xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                            <p className="font-semibold" style={{ color: "var(--text-primary)" }}>NexusPlay Privacy Team</p>
                            <p>Email: privacy@nexusplay.com</p>
                            <p>Address: 123 Gaming Boulevard, San Francisco, CA 94102</p>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

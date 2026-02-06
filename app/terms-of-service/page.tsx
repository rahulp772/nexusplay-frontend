import Link from "next/link";

export const metadata = {
    title: "Terms of Service | NexusPlay",
    description: "Read the terms and conditions for using NexusPlay gaming platform.",
};

export default function TermsOfServicePage() {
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
                        Terms of Service
                    </h1>
                    <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                        Last updated: January 11, 2026
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none space-y-8" style={{ color: "var(--text-secondary)" }}>
                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            1. Acceptance of Terms
                        </h2>
                        <p>
                            By accessing or using NexusPlay (&quot;the Platform&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not use our services. We reserve the right to update these Terms at any time, and your continued use of the Platform constitutes acceptance of any modifications.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            2. Account Registration
                        </h2>
                        <p className="mb-4">To use certain features of NexusPlay, you must create an account. You agree to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Provide accurate and complete registration information</li>
                            <li>Maintain the security of your account credentials</li>
                            <li>Notify us immediately of any unauthorized access</li>
                            <li>Be responsible for all activities under your account</li>
                            <li>Not share your account with others</li>
                        </ul>
                        <p className="mt-4">
                            You must be at least 13 years old to create an account. Users under 18 require parental or guardian consent.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            3. Digital Purchases and Licenses
                        </h2>
                        <p className="mb-4">
                            When you purchase games or content on NexusPlay, you receive a limited, non-exclusive, non-transferable license to access and use the content. You do not own the digital content; rather, you are granted a license subject to these Terms.
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Licenses are for personal, non-commercial use only</li>
                            <li>You may not resell, redistribute, or transfer your licenses</li>
                            <li>Publishers may impose additional terms for their games</li>
                            <li>We reserve the right to revoke licenses for Terms violations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            4. User Conduct
                        </h2>
                        <p className="mb-4">You agree not to:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Violate any applicable laws or regulations</li>
                            <li>Infringe on intellectual property rights</li>
                            <li>Harass, bully, or threaten other users</li>
                            <li>Use cheats, hacks, or unauthorized modifications</li>
                            <li>Exploit bugs or glitches for unfair advantage</li>
                            <li>Engage in fraud or deceptive practices</li>
                            <li>Attempt to access other users&apos; accounts</li>
                            <li>Interfere with the Platform&apos;s operation</li>
                            <li>Upload malicious software or content</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            5. User-Generated Content
                        </h2>
                        <p className="mb-4">
                            You may be able to submit content such as reviews, comments, or community posts. By submitting content, you:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Grant us a worldwide, royalty-free license to use your content</li>
                            <li>Represent that you own or have rights to the content</li>
                            <li>Agree that we may moderate or remove content at our discretion</li>
                            <li>Accept responsibility for any content you submit</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            6. Intellectual Property
                        </h2>
                        <p>
                            All content on NexusPlay, including but not limited to logos, graphics, text, software, and game content, is the property of NexusPlay or its licensors and is protected by intellectual property laws. You may not copy, modify, distribute, or create derivative works without express written permission.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            7. Disclaimers and Limitations
                        </h2>
                        <p className="mb-4">
                            THE PLATFORM IS PROVIDED &quot;AS IS&quot; WITHOUT WARRANTIES OF ANY KIND. WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                        </p>
                        <p>
                            TO THE MAXIMUM EXTENT PERMITTED BY LAW, NEXUSPLAY SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING FROM YOUR USE OF THE PLATFORM.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            8. Account Termination
                        </h2>
                        <p>
                            We may suspend or terminate your account at any time for violations of these Terms or for any other reason at our sole discretion. Upon termination, your license to access purchased content may be revoked. You may also delete your account at any time through your account settings.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            9. Dispute Resolution
                        </h2>
                        <p>
                            Any disputes arising from these Terms shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. You agree to waive your right to participate in class action lawsuits. This arbitration agreement does not preclude you from bringing issues to the attention of regulatory agencies.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            10. Governing Law
                        </h2>
                        <p>
                            These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            11. Contact Information
                        </h2>
                        <p className="mb-4">
                            For questions about these Terms, please contact us:
                        </p>
                        <div className="p-6 rounded-xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                            <p className="font-semibold" style={{ color: "var(--text-primary)" }}>NexusPlay Legal Team</p>
                            <p>Email: legal@nexusplay.com</p>
                            <p>Address: 123 Gaming Boulevard, San Francisco, CA 94102</p>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

import Link from "next/link";

export const metadata = {
    title: "Refund Policy | NexusPlay",
    description: "Learn about NexusPlay's refund policy for digital game purchases.",
};

export default function RefundPolicyPage() {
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
                        Refund Policy
                    </h1>
                    <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
                        Last updated: January 11, 2026
                    </p>
                </div>

                {/* Quick Summary Card */}
                <div className="p-6 rounded-2xl mb-10" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <span className="material-symbols-outlined text-primary text-2xl">info</span>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg mb-2" style={{ color: "var(--text-primary)" }}>Quick Summary</h3>
                            <p style={{ color: "var(--text-secondary)" }}>
                                You can request a refund within <strong>14 days</strong> of purchase if you have played the game for <strong>less than 2 hours</strong>. Pre-orders can be refunded at any time before release.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="prose prose-lg max-w-none space-y-8" style={{ color: "var(--text-secondary)" }}>
                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            1. Standard Refund Policy
                        </h2>
                        <p className="mb-4">
                            NexusPlay offers refunds for digital game purchases under the following conditions:
                        </p>
                        <div className="grid md:grid-cols-2 gap-4 my-6">
                            <div className="p-5 rounded-xl" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-color)" }}>
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="material-symbols-outlined text-primary">calendar_today</span>
                                    <span className="font-bold" style={{ color: "var(--text-primary)" }}>14-Day Window</span>
                                </div>
                                <p className="text-sm">Request must be made within 14 days of purchase date.</p>
                            </div>
                            <div className="p-5 rounded-xl" style={{ backgroundColor: "var(--bg-surface)", border: "1px solid var(--border-color)" }}>
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="material-symbols-outlined text-primary">schedule</span>
                                    <span className="font-bold" style={{ color: "var(--text-primary)" }}>2-Hour Limit</span>
                                </div>
                                <p className="text-sm">Total playtime must be under 2 hours across all sessions.</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            2. Pre-Order Refunds
                        </h2>
                        <p>
                            Pre-orders can be refunded at any time before the game&apos;s official release date. After release, the standard 14-day/2-hour refund policy applies. Early access playtime before official release counts toward the 2-hour limit.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            3. DLC and In-Game Purchases
                        </h2>
                        <p className="mb-4">Downloadable content (DLC) and in-game purchases follow these guidelines:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>Unused DLC:</strong> Refundable within 14 days if not accessed or used</li>
                            <li><strong>Consumed Content:</strong> Virtual currency, opened loot boxes, or used items are non-refundable</li>
                            <li><strong>Season Passes:</strong> Refundable only if no included content has been accessed</li>
                            <li><strong>Bundles:</strong> Full bundle refund only if no items have been used</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            4. Subscription Services
                        </h2>
                        <p className="mb-4">For NexusPlay Ultimate Pass and subscription services:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Monthly subscriptions can be cancelled at any time; pro-rated refunds are not provided</li>
                            <li>Annual subscriptions may be refunded within 14 days if unused</li>
                            <li>Trial periods are free and require no refund</li>
                            <li>Games claimed through subscription revert upon cancellation</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            5. Non-Refundable Items
                        </h2>
                        <p className="mb-4">The following purchases are generally not eligible for refunds:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>Games played for more than 2 hours</li>
                            <li>Purchases made more than 14 days ago</li>
                            <li>Gifts after they have been redeemed</li>
                            <li>Wallet top-ups and virtual currency (unless required by law)</li>
                            <li>Items obtained through abuse of the refund system</li>
                            <li>Accounts banned for Terms of Service violations</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            6. Technical Issues
                        </h2>
                        <p>
                            If a game fails to launch or has critical technical issues that the developer cannot resolve, you may be eligible for a refund outside the standard policy. Please contact our support team with details of the issue, including system specifications and any error messages. We may work with the publisher to resolve the issue before processing a refund.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            7. How to Request a Refund
                        </h2>
                        <div className="space-y-4">
                            <div className="flex gap-4 items-start">
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">1</div>
                                <div>
                                    <p className="font-semibold" style={{ color: "var(--text-primary)" }}>Go to Your Library</p>
                                    <p className="text-sm">Navigate to your purchase history in account settings.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">2</div>
                                <div>
                                    <p className="font-semibold" style={{ color: "var(--text-primary)" }}>Select the Game</p>
                                    <p className="text-sm">Find the game you wish to refund and click &quot;Request Refund.&quot;</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">3</div>
                                <div>
                                    <p className="font-semibold" style={{ color: "var(--text-primary)" }}>Select a Reason</p>
                                    <p className="text-sm">Choose the reason for your refund request from the provided options.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 items-start">
                                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0 text-white font-bold">4</div>
                                <div>
                                    <p className="font-semibold" style={{ color: "var(--text-primary)" }}>Submit Request</p>
                                    <p className="text-sm">Review and submit. You&apos;ll receive a confirmation email.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            8. Processing Time
                        </h2>
                        <p className="mb-4">Refund processing times depend on your payment method:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong>NexusPlay Wallet:</strong> Instant</li>
                            <li><strong>Credit/Debit Card:</strong> 3-7 business days</li>
                            <li><strong>PayPal:</strong> 3-5 business days</li>
                            <li><strong>Bank Transfer:</strong> 7-14 business days</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            9. Abuse Prevention
                        </h2>
                        <p>
                            Refunds are intended for legitimate use. We monitor refund patterns and reserve the right to deny refund requests from accounts that appear to be abusing the system. Excessive refund requests may result in account restrictions or termination.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            10. Contact Support
                        </h2>
                        <p className="mb-4">
                            If you have questions about our refund policy or need assistance with a refund request:
                        </p>
                        <div className="p-6 rounded-xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                            <p className="font-semibold" style={{ color: "var(--text-primary)" }}>NexusPlay Support Team</p>
                            <p>Email: support@nexusplay.com</p>
                            <p>Live Chat: Available 24/7 in the Help Center</p>
                            <Link href="/support" className="inline-flex items-center gap-2 mt-4 text-primary hover:underline">
                                Visit Help Center
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </Link>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}

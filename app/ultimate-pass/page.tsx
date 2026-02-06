"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const plans = [
    {
        name: "Standard",
        price: 9.99,
        period: "month",
        features: [
            "Access to 100+ games",
            "Cloud saves",
            "Member discounts (10%)",
            "Ad-free browsing",
        ],
        color: "#6b7280",
        popular: false,
    },
    {
        name: "Ultimate",
        price: 14.99,
        period: "month",
        features: [
            "Access to 500+ games",
            "Day-one releases included",
            "Cloud saves + 50GB storage",
            "Member discounts (20%)",
            "Exclusive member perks",
            "Priority support",
        ],
        color: "#0d59f2",
        popular: true,
    },
    {
        name: "Ultimate Annual",
        price: 119.99,
        period: "year",
        features: [
            "Everything in Ultimate",
            "2 months FREE",
            "Exclusive annual rewards",
            "Early access to betas",
            "Member discounts (25%)",
        ],
        color: "#a855f7",
        popular: false,
    },
];

const includedGames = [
    { title: "Cyber Odyssey", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=200" },
    { title: "Shadow Realms", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200" },
    { title: "Velocity Rush", image: "https://images.unsplash.com/photo-1493711662062-fa541f7f39d3?w=200" },
    { title: "Starbound", image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=200" },
    { title: "Dynasty Wars", image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=200" },
    { title: "Neon Streets", image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?w=200" },
];

const perks = [
    {
        icon: "videogame_asset",
        title: "Hundreds of Games",
        description: "Play a huge and diverse catalog of high-quality games across all genres.",
    },
    {
        icon: "new_releases",
        title: "Day One Releases",
        description: "Play new releases from top studios on day one at no extra cost.",
    },
    {
        icon: "savings",
        title: "Member Discounts",
        description: "Get exclusive discounts on game purchases, DLC, and add-ons.",
    },
    {
        icon: "cloud",
        title: "Cloud Gaming",
        description: "Stream games to your devices — play anywhere, anytime.",
    },
];

export default function UltimatePassPage() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden py-20 lg:py-28">
                    <div className="absolute inset-0 bg-gradient-to-b from-purple-600/20 via-primary/10 to-transparent" />
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />

                    <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-purple-500/20 text-purple-400 text-sm font-semibold rounded-full mb-6 animate-fadeInUp">
                            <span className="material-symbols-outlined text-lg">workspace_premium</span>
                            Ultimate Pass
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fadeInUp" style={{ color: "var(--text-primary)", animationDelay: "100ms" }}>
                            Unlimited Gaming,
                            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-primary bg-clip-text text-transparent"> One Subscription</span>
                        </h1>
                        <p className="text-xl max-w-2xl mx-auto mb-8 animate-fadeInUp" style={{ color: "var(--text-secondary)", animationDelay: "200ms" }}>
                            Get instant access to hundreds of games, exclusive member perks, and day-one releases with NexusPlay Ultimate Pass.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 animate-fadeInUp" style={{ animationDelay: "300ms" }}>
                            <Link
                                href="#plans"
                                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-primary text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                            >
                                <span className="material-symbols-outlined">rocket_launch</span>
                                Get Started
                            </Link>
                            <button className="px-8 py-4 font-bold rounded-lg transition-all flex items-center gap-2 border" style={{ backgroundColor: "var(--bg-card)", color: "var(--text-primary)", borderColor: "var(--border-color)" }}>
                                <span className="material-symbols-outlined">play_circle</span>
                                Watch Trailer
                            </button>
                        </div>
                    </div>
                </div>

                {/* Included Games Preview */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 py-12">
                    <h2 className="text-center text-sm font-semibold uppercase tracking-wider mb-8" style={{ color: "var(--text-muted)" }}>
                        Featured Games Included
                    </h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        {includedGames.map((game, index) => (
                            <div
                                key={game.title}
                                className="w-32 h-44 rounded-xl overflow-hidden border transition-all hover:scale-110 hover:z-10 animate-fadeInUp"
                                style={{
                                    borderColor: "var(--border-color)",
                                    animationDelay: `${index * 100}ms`,
                                }}
                            >
                                <div
                                    className="w-full h-full bg-cover bg-center"
                                    style={{ backgroundImage: `url(${game.image})` }}
                                />
                            </div>
                        ))}
                        <div
                            className="w-32 h-44 rounded-xl flex items-center justify-center border animate-fadeInUp"
                            style={{
                                backgroundColor: "var(--bg-card)",
                                borderColor: "var(--border-color)",
                                animationDelay: "600ms",
                            }}
                        >
                            <span className="text-center text-sm font-semibold" style={{ color: "var(--text-muted)" }}>+500<br />Games</span>
                        </div>
                    </div>
                </div>

                {/* Perks Section */}
                <div className="py-16" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <h2 className="text-3xl font-bold text-center mb-12" style={{ color: "var(--text-primary)" }}>
                            Member Perks
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {perks.map((perk, index) => (
                                <div
                                    key={perk.title}
                                    className="group p-6 rounded-2xl border text-center transition-all duration-300 hover:border-purple-500/30 animate-fadeInUp"
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: "var(--border-color)",
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    <div className="w-16 h-16 rounded-2xl bg-purple-500/20 flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110">
                                        <span className="material-symbols-outlined text-3xl text-purple-400">{perk.icon}</span>
                                    </div>
                                    <h3 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>{perk.title}</h3>
                                    <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{perk.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Pricing Plans */}
                <div id="plans" className="py-20">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                Choose Your Plan
                            </h2>
                            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
                                Select the plan that works best for you. Cancel anytime.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                            {plans.map((plan, index) => (
                                <div
                                    key={plan.name}
                                    className={`relative p-8 rounded-2xl border transition-all duration-300 hover:scale-105 animate-fadeInUp ${plan.popular ? "border-primary ring-2 ring-primary/20" : ""}`}
                                    style={{
                                        backgroundColor: "var(--bg-card)",
                                        borderColor: plan.popular ? undefined : "var(--border-color)",
                                        animationDelay: `${index * 100}ms`,
                                    }}
                                >
                                    {plan.popular && (
                                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full">
                                            MOST POPULAR
                                        </span>
                                    )}

                                    <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>{plan.name}</h3>
                                    <div className="mb-6">
                                        <span className="text-4xl font-bold" style={{ color: "var(--text-primary)" }}>${plan.price}</span>
                                        <span style={{ color: "var(--text-muted)" }}>/{plan.period}</span>
                                    </div>

                                    <ul className="space-y-3 mb-8">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                                                <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                    <button
                                        className={`w-full py-3 rounded-lg font-semibold transition-all hover:scale-[1.02] ${plan.popular
                                            ? "bg-primary hover:bg-blue-600 text-white"
                                            : "border"
                                            }`}
                                        style={!plan.popular ? { backgroundColor: "var(--bg-surface)", color: "var(--text-primary)", borderColor: "var(--border-color)" } : undefined}
                                    >
                                        Subscribe Now
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* FAQ Section */}
                <div className="py-16" style={{ backgroundColor: "var(--bg-secondary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <h2 className="text-2xl font-bold text-center mb-8" style={{ color: "var(--text-primary)" }}>
                            Frequently Asked Questions
                        </h2>
                        <div className="max-w-3xl mx-auto space-y-4">
                            <div className="p-6 rounded-xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                <h4 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>Can I cancel anytime?</h4>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Yes! You can cancel your subscription at any time. You'll continue to have access until the end of your billing period.</p>
                            </div>
                            <div className="p-6 rounded-xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                <h4 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>Do I keep my games if I cancel?</h4>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Games you've played through Ultimate Pass require an active subscription. However, any games you've purchased separately are yours to keep forever.</p>
                            </div>
                            <div className="p-6 rounded-xl border" style={{ backgroundColor: "var(--bg-card)", borderColor: "var(--border-color)" }}>
                                <h4 className="font-bold mb-2" style={{ color: "var(--text-primary)" }}>Is there a free trial?</h4>
                                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>New members can try Ultimate Pass free for 7 days. You can cancel anytime during the trial period.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

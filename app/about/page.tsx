"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const stats = [
    { label: "Games", value: "50,000+" },
    { label: "Active Players", value: "10M+" },
    { label: "Countries", value: "150+" },
    { label: "Team Members", value: "500+" },
];

const values = [
    {
        icon: "sports_esports",
        title: "Passion for Gaming",
        description: "We live and breathe games. Every decision we make is driven by our love for the gaming community.",
        color: "#0d59f2",
    },
    {
        icon: "groups",
        title: "Community First",
        description: "Our players are at the heart of everything we do. We build for gamers, by gamers.",
        color: "#22c55e",
    },
    {
        icon: "lightbulb",
        title: "Innovation",
        description: "We push boundaries and embrace new technologies to deliver the best gaming experience.",
        color: "#f97316",
    },
    {
        icon: "security",
        title: "Trust & Safety",
        description: "We prioritize the security and well-being of our community members above all else.",
        color: "#a855f7",
    },
];

const timeline = [
    { year: "2018", title: "The Beginning", description: "NexusPlay was founded with a vision to revolutionize digital game distribution." },
    { year: "2019", title: "First Million", description: "Reached our first million registered users and expanded to 50 countries." },
    { year: "2020", title: "Community Launch", description: "Launched our community features, forums, and social gaming tools." },
    { year: "2021", title: "Mobile Expansion", description: "Released NexusPlay mobile app for iOS and Android platforms." },
    { year: "2022", title: "Publisher Program", description: "Introduced our indie publisher program, empowering small developers." },
    { year: "2023", title: "Global Reach", description: "Expanded to 150+ countries with localized support and currencies." },
    { year: "2024", title: "10 Million Strong", description: "Celebrated crossing 10 million active players worldwide." },
];

const team = [
    { name: "Alex Chen", role: "CEO & Founder", image: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Sarah Johnson", role: "CTO", image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Michael Park", role: "Head of Community", image: "https://randomuser.me/api/portraits/men/67.jpg" },
    { name: "Emma Williams", role: "Head of Design", image: "https://randomuser.me/api/portraits/women/68.jpg" },
];

export default function AboutPage() {
    return (
        <>
            <Navbar />

            <main className="min-h-screen">
                {/* Hero Section */}
                <div className="relative overflow-hidden py-24 lg:py-32">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-background-dark to-background-dark" />
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

                    <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-6 animate-fadeInUp">
                            About NexusPlay
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 animate-fadeInUp" style={{ animationDelay: "100ms" }}>
                            Building the Future of
                            <span className="bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent"> Gaming</span>
                        </h1>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12 animate-fadeInUp" style={{ animationDelay: "200ms" }}>
                            We&apos;re on a mission to create the ultimate gaming platform where players discover,
                            connect, and experience the best games from around the world.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {stats.map((stat, index) => (
                                <div
                                    key={stat.label}
                                    className="bg-card-dark/50 backdrop-blur-sm border border-border-dark rounded-2xl p-6 animate-fadeInUp"
                                    style={{ animationDelay: `${300 + index * 100}ms` }}
                                >
                                    <p className="text-3xl lg:text-4xl font-bold text-white mb-1">{stat.value}</p>
                                    <p className="text-gray-400 text-sm">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Mission Section */}
                <div className="py-20 bg-card-dark/30">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                                    Our Mission
                                </h2>
                                <p className="text-gray-400 text-lg leading-relaxed mb-6">
                                    At NexusPlay, we believe gaming is more than entertainment—it&apos;s a way to connect,
                                    create memories, and build communities that span the globe.
                                </p>
                                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                    We&apos;re building the most player-centric gaming platform in the world, where
                                    developers of all sizes can share their creations and players can discover
                                    their next favorite game.
                                </p>
                                <Link
                                    href="/careers"
                                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-blue-600 text-white font-semibold rounded-lg transition-all hover:scale-105"
                                >
                                    <span className="material-symbols-outlined">work</span>
                                    Join Our Team
                                </Link>
                            </div>
                            <div className="relative">
                                <div className="aspect-video rounded-2xl overflow-hidden border border-border-dark">
                                    <div
                                        className="w-full h-full bg-cover bg-center"
                                        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800')" }}
                                    />
                                </div>
                                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/20 rounded-full blur-3xl" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Values Section */}
                <div className="py-20">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Our Values</h2>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                The principles that guide everything we do at NexusPlay.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {values.map((value, index) => (
                                <div
                                    key={value.title}
                                    className="group bg-card-dark border border-border-dark rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 animate-fadeInUp"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div
                                        className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                                        style={{ backgroundColor: `${value.color}20` }}
                                    >
                                        <span className="material-symbols-outlined text-2xl" style={{ color: value.color }}>
                                            {value.icon}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                                    <p className="text-gray-400 text-sm">{value.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Timeline Section */}
                <div className="py-20 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Our Journey</h2>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                From a small startup to a global gaming platform.
                            </p>
                        </div>

                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-border-dark hidden lg:block" />

                            <div className="space-y-8 lg:space-y-0">
                                {timeline.map((item, index) => (
                                    <div
                                        key={item.year}
                                        className={`relative flex flex-col lg:flex-row items-center gap-4 lg:gap-8 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                                            }`}
                                    >
                                        <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : ""}`}>
                                            <div
                                                className="bg-card-dark border border-border-dark rounded-xl p-6 hover:border-primary/30 transition-all animate-fadeInUp"
                                                style={{ animationDelay: `${index * 100}ms` }}
                                            >
                                                <span className="text-primary font-bold text-lg">{item.year}</span>
                                                <h3 className="text-white font-bold text-xl mt-1 mb-2">{item.title}</h3>
                                                <p className="text-gray-400 text-sm">{item.description}</p>
                                            </div>
                                        </div>
                                        <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-background-dark hidden lg:block z-10" />
                                        <div className="flex-1 hidden lg:block" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Team Section */}
                <div className="py-20">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Leadership Team</h2>
                            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                                Meet the people driving NexusPlay forward.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {team.map((member, index) => (
                                <div
                                    key={member.name}
                                    className="group text-center animate-fadeInUp"
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-2 border-border-dark group-hover:border-primary transition-all duration-300">
                                        <div
                                            className="w-full h-full bg-cover bg-center"
                                            style={{ backgroundImage: `url('${member.image}')` }}
                                        />
                                    </div>
                                    <h3 className="text-white font-bold">{member.name}</h3>
                                    <p className="text-gray-400 text-sm">{member.role}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="py-16">
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10">
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/30 via-purple-600/20 to-blue-600/30 border border-primary/20 p-12 text-center">
                            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')] opacity-30" />
                            <div className="relative z-10">
                                <h3 className="text-3xl font-bold text-white mb-4">Ready to Join the Adventure?</h3>
                                <p className="text-gray-300 max-w-xl mx-auto mb-8">
                                    Become part of the world&apos;s fastest-growing gaming community today.
                                </p>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <Link
                                        href="/store"
                                        className="px-8 py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2"
                                    >
                                        <span className="material-symbols-outlined">storefront</span>
                                        Explore Store
                                    </Link>
                                    <Link
                                        href="/community"
                                        className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-all hover:scale-105 flex items-center gap-2 border border-white/20"
                                    >
                                        <span className="material-symbols-outlined">groups</span>
                                        Join Community
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}

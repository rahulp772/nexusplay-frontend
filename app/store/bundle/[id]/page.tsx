"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { bundles } from "../../../data/store";
import { gamesData } from "../../../data/games";
import { useCart } from "../../../context/CartContext";
import { useWishlist } from "../../../context/WishlistContext";
import { useAuth } from "../../../context/AuthContext";

export default function BundleDetailPage() {
    const params = useParams();
    const bundleId = params.id as string;
    const { addItem } = useCart();
    const { toggleItem, isInWishlist } = useWishlist();
    const { isAuthenticated, openAuthModal } = useAuth();

    const bundle = bundles.find(b => b.id === bundleId);

    if (!bundle) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen py-20" style={{ backgroundColor: "var(--bg-primary)" }}>
                    <div className="mx-auto max-w-[1440px] px-6 lg:px-10 text-center">
                        <span className="material-symbols-outlined text-6xl text-gray-500 mb-4">error</span>
                        <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                            Bundle Not Found
                        </h1>
                        <p className="mb-8" style={{ color: "var(--text-secondary)" }}>
                            The bundle you&apos;re looking for doesn&apos;t exist or has been removed.
                        </p>
                        <Link
                            href="/store"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition-colors"
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                            Back to Store
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    // Get actual game data for the bundle
    const bundleGames = bundle.gameIds
        .map(id => gamesData.find(g => g.id === id))
        .filter(Boolean);

    const savings = bundle.originalPrice - bundle.bundlePrice;

    const handleAddToCart = () => {
        if (!isAuthenticated) {
            openAuthModal("login");
            return;
        }
        addItem({
            id: `bundle-${bundle.id}`,
            title: bundle.title,
            price: bundle.bundlePrice,
            originalPrice: bundle.originalPrice,
            image: bundle.image,
            type: "bundle",
            bundleGames: bundleGames
                .filter((g): g is NonNullable<typeof g> => g !== null && g !== undefined)
                .map(g => ({ title: g.title, image: g.image }))
        });
    };

    // Calculate days remaining
    const endDate = new Date(bundle.endDate);
    const today = new Date();
    const daysRemaining = Math.ceil((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    return (
        <>
            <Navbar />
            <main className="min-h-screen" style={{ backgroundColor: "var(--bg-primary)" }}>
                {/* Hero Banner */}
                <div className="relative h-[400px] lg:h-[500px] overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url('${bundle.bannerImage || bundle.image}')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-[var(--bg-primary)]/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)]/80 via-transparent to-transparent" />

                    {/* Back Button */}
                    <div className="absolute top-6 left-6 lg:left-10 z-10">
                        <Link
                            href="/store"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl backdrop-blur-md transition-all hover:bg-white/20"
                            style={{ backgroundColor: "rgba(255,255,255,0.1)", color: "white" }}
                        >
                            <span className="material-symbols-outlined">arrow_back</span>
                            Back to Store
                        </Link>
                    </div>
                </div>

                {/* Content */}
                <div className="mx-auto max-w-[1440px] px-6 lg:px-10 -mt-48 relative z-10 pb-16">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Left Column - Bundle Info */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* Tags */}
                            <div className="flex flex-wrap gap-3">
                                {bundle.tags && bundle.tags.map(tag => (
                                    <span
                                        key={tag}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-primary/20 to-blue-500/20 text-primary border border-primary/40 backdrop-blur-sm shadow-lg shadow-primary/10"
                                    >
                                        <span className="material-symbols-outlined text-base">local_offer</span>
                                        {tag}
                                    </span>
                                ))}
                                {bundle.featured && (
                                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-400 border border-yellow-500/40 backdrop-blur-sm shadow-lg shadow-yellow-500/10">
                                        <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                        Featured Bundle
                                    </span>
                                )}
                                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/40 backdrop-blur-sm shadow-lg shadow-green-500/10">
                                    <span className="material-symbols-outlined text-base">verified</span>
                                    {bundle.discount}% Off
                                </span>
                            </div>

                            {/* Title & Description */}
                            <div>
                                <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ color: "var(--text-primary)" }}>
                                    {bundle.title}
                                </h1>
                                <p className="text-xl" style={{ color: "var(--text-secondary)" }}>
                                    {bundle.longDescription || bundle.description}
                                </p>
                            </div>

                            {/* What's Included */}
                            {bundle.includes && bundle.includes.length > 0 && (
                                <div className="p-6 rounded-2xl" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                                    <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                                        <span className="material-symbols-outlined text-primary">inventory_2</span>
                                        What&apos;s Included
                                    </h3>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {bundle.includes.map((item, index) => (
                                            <div key={index} className="flex items-center gap-2" style={{ color: "var(--text-secondary)" }}>
                                                <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                                                {item}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Games in Bundle */}
                            <div>
                                <h3 className="text-2xl font-bold mb-6 flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
                                    <span className="material-symbols-outlined text-primary">sports_esports</span>
                                    Games in this Bundle ({bundleGames.length})
                                </h3>
                                <div className="space-y-4">
                                    {bundleGames.map((game, index) => game && (
                                        <Link
                                            key={game.id}
                                            href={`/games/${game.id}`}
                                            className="flex gap-4 p-4 rounded-xl transition-all hover:scale-[1.02] group"
                                            style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
                                        >
                                            <div
                                                className="w-24 h-32 rounded-lg bg-cover bg-center flex-shrink-0"
                                                style={{ backgroundImage: `url('${game.image}')` }}
                                            />
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <h4 className="text-lg font-bold group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                                                        {game.title}
                                                        {game.subtitle && <span className="font-normal text-gray-500 ml-2">{game.subtitle}</span>}
                                                    </h4>
                                                    <p className="text-sm line-clamp-2 mt-1" style={{ color: "var(--text-secondary)" }}>
                                                        {game.description}
                                                    </p>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: "var(--bg-surface)", color: "var(--text-muted)" }}>
                                                            {game.genre || game.genres?.[0]}
                                                        </span>
                                                        {game.rating && (
                                                            <span className="flex items-center gap-1 text-xs text-yellow-400">
                                                                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                                                                {game.rating}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between mt-2">
                                                    <div className="flex items-center gap-2">
                                                        {game.originalPrice && game.originalPrice > game.price ? (
                                                            <>
                                                                <span className="text-sm line-through" style={{ color: "var(--text-muted)" }}>
                                                                    ${game.originalPrice}
                                                                </span>
                                                                <span className="text-lg font-bold text-primary">
                                                                    ${game.price}
                                                                </span>
                                                            </>
                                                        ) : (
                                                            <span className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                                                                {game.isFree ? "Free" : `$${game.price}`}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <span className="text-primary text-sm font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        View Details
                                                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Purchase Card */}
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 p-6 rounded-2xl space-y-6" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                                {/* Bundle Image */}
                                <div
                                    className="w-full h-48 rounded-xl bg-cover bg-center"
                                    style={{ backgroundImage: `url('${bundle.image}')` }}
                                />

                                {/* Pricing */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span style={{ color: "var(--text-secondary)" }}>Bundle Price</span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm line-through" style={{ color: "var(--text-muted)" }}>
                                                ${bundle.originalPrice.toFixed(2)}
                                            </span>
                                            <span className="text-2xl font-bold text-primary">
                                                ${bundle.bundlePrice.toFixed(2)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                                        <span className="text-green-400 font-medium">You Save</span>
                                        <span className="text-green-400 font-bold text-lg">
                                            ${savings.toFixed(2)} ({bundle.discount}% off)
                                        </span>
                                    </div>
                                </div>

                                {/* Timer */}
                                {daysRemaining > 0 && (
                                    <div className="flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: "var(--bg-surface)" }}>
                                        <span className="material-symbols-outlined text-orange-400">timer</span>
                                        <div>
                                            <p className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>
                                                Offer ends in {daysRemaining} day{daysRemaining !== 1 ? 's' : ''}
                                            </p>
                                            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                                                Expires {endDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                            </p>
                                        </div>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="space-y-3">
                                    <button className="w-full flex items-center justify-center gap-2 h-14 rounded-xl bg-primary text-white font-bold text-lg transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/30"
                                        onClick={handleAddToCart}
                                    >
                                        <span className="material-symbols-outlined">shopping_cart</span>
                                        Add to Cart
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (!isAuthenticated) {
                                                openAuthModal("login");
                                                return;
                                            }
                                            toggleItem({
                                                id: `bundle-${bundle.id}`,
                                                title: bundle.title,
                                                price: bundle.bundlePrice,
                                                originalPrice: bundle.originalPrice,
                                                discount: bundle.discount,
                                                image: bundle.image,
                                                type: "bundle",
                                                bundleGames: bundleGames
                                                    .filter((g): g is NonNullable<typeof g> => g !== null && g !== undefined)
                                                    .map(g => ({ title: g.title, image: g.image }))
                                            });
                                        }}
                                        className={`w-full flex items-center justify-center gap-2 h-12 rounded-xl font-semibold transition-all ${isInWishlist(`bundle-${bundle.id}`) ? 'bg-pink-500/20 border-pink-500/50 text-pink-400' : 'hover:bg-[var(--bg-surface)]'}`}
                                        style={!isInWishlist(`bundle-${bundle.id}`) ? { backgroundColor: "transparent", border: "1px solid var(--border-color)", color: "var(--text-primary)" } : { border: "1px solid rgba(236, 72, 153, 0.5)" }}
                                    >
                                        <span className="material-symbols-outlined" style={isInWishlist(`bundle-${bundle.id}`) ? { fontVariationSettings: "'FILL' 1" } : {}}>
                                            favorite
                                        </span>
                                        {isInWishlist(`bundle-${bundle.id}`) ? 'In Wishlist' : 'Add to Wishlist'}
                                    </button>
                                </div>

                                {/* Bundle Stats */}
                                <div className="grid grid-cols-3 gap-3 pt-4" style={{ borderTop: "1px solid var(--border-color)" }}>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-primary">{bundleGames.length}</p>
                                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>Games</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-green-400">{bundle.discount}%</p>
                                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>Discount</p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold text-orange-400">{daysRemaining}</p>
                                        <p className="text-xs" style={{ color: "var(--text-muted)" }}>Days Left</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Other Bundles */}
                    <div className="mt-16">
                        <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
                            More Bundles You Might Like
                        </h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {bundles
                                .filter(b => b.id !== bundle.id)
                                .slice(0, 3)
                                .map(otherBundle => (
                                    <Link
                                        key={otherBundle.id}
                                        href={`/store/bundle/${otherBundle.id}`}
                                        className="rounded-xl overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl group"
                                        style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}
                                    >
                                        <div
                                            className="h-36 bg-cover bg-center relative"
                                            style={{ backgroundImage: `url('${otherBundle.image}')` }}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                            <span className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-red-500 text-white text-xs font-bold">
                                                -{otherBundle.discount}%
                                            </span>
                                        </div>
                                        <div className="p-4">
                                            <h3 className="font-bold group-hover:text-primary transition-colors" style={{ color: "var(--text-primary)" }}>
                                                {otherBundle.title}
                                            </h3>
                                            <p className="text-sm mt-1 line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                                                {otherBundle.description}
                                            </p>
                                            <div className="flex items-center gap-2 mt-3">
                                                <span className="line-through text-sm" style={{ color: "var(--text-muted)" }}>
                                                    ${otherBundle.originalPrice.toFixed(2)}
                                                </span>
                                                <span className="text-lg font-bold text-primary">
                                                    ${otherBundle.bundlePrice.toFixed(2)}
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

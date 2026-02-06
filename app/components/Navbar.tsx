"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import SearchModal from "./SearchModal";

export default function Navbar() {
    const { itemCount, openCart } = useCart();
    const { itemCount: wishlistCount } = useWishlist();
    const { user, isAuthenticated, openAuthModal, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowUserMenu(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            <nav
                className="sticky top-0 z-50 w-full border-b backdrop-blur-md animate-slideDown transition-colors duration-300"
                style={{
                    backgroundColor: "var(--bg-navbar)",
                    borderColor: "var(--border-color)",
                }}
            >
                <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-10">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-4 group" style={{ color: "var(--text-primary)" }}>
                        <div className="size-8 text-primary transition-transform duration-300 group-hover:rotate-180 group-hover:scale-110">
                            <svg className="h-full w-full" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    clipRule="evenodd"
                                    d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"
                                    fill="currentColor"
                                    fillRule="evenodd"
                                />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold leading-tight tracking-tight glitch-hover">NexusPlay</h2>
                    </Link>

                    {/* Navigation Links */}
                    <div className="hidden lg:flex flex-1 justify-center gap-8">
                        <Link href="/games" className="hover:text-primary transition-colors text-sm font-bold uppercase tracking-wide leading-normal hover-underline" style={{ color: "var(--text-primary)" }}>
                            Games
                        </Link>
                        <Link href="/store" className="hover:text-primary transition-colors text-sm font-bold uppercase tracking-wide leading-normal hover-underline" style={{ color: "var(--text-primary)" }}>
                            Store
                        </Link>
                        <Link href="/news" className="hover:text-primary transition-colors text-sm font-bold uppercase tracking-wide leading-normal hover-underline" style={{ color: "var(--text-primary)" }}>
                            News
                        </Link>
                        <Link href="/community" className="hover:text-primary transition-colors text-sm font-bold uppercase tracking-wide leading-normal hover-underline" style={{ color: "var(--text-primary)" }}>
                            Community
                        </Link>
                        <Link href="/support" className="hover:text-primary transition-colors text-sm font-bold uppercase tracking-wide leading-normal hover-underline" style={{ color: "var(--text-primary)" }}>
                            Support
                        </Link>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="flex items-center justify-center rounded-lg h-10 w-10 hover:bg-border-dark transition-all duration-300 icon-hover"
                            style={{ color: "var(--text-primary)" }}
                        >
                            <span className="material-symbols-outlined">search</span>
                        </button>

                        {/* Theme Toggle */}
                        {/* <button
                            onClick={toggleTheme}
                            className="flex items-center justify-center rounded-lg h-10 w-10 hover:bg-border-dark transition-all duration-300 icon-hover overflow-hidden"
                            style={{ color: "var(--text-primary)" }}
                            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                        >
                            <span
                                className="material-symbols-outlined transition-transform duration-500"
                                style={{
                                    transform: theme === "dark" ? "rotate(0deg)" : "rotate(180deg)",
                                    fontVariationSettings: "'FILL' 1"
                                }}
                            >
                                {theme === "dark" ? "light_mode" : "dark_mode"}
                            </span>
                        </button> */}

                        {/* Wishlist - requires auth */}
                        <button
                            onClick={() => {
                                if (isAuthenticated) {
                                    window.location.href = "/wishlist";
                                } else {
                                    openAuthModal("login");
                                }
                            }}
                            className="flex items-center justify-center rounded-lg h-10 w-10 hover:bg-border-dark transition-all duration-300 icon-hover relative"
                            style={{ color: "var(--text-primary)" }}
                        >
                            <span className="material-symbols-outlined" style={{ fontVariationSettings: wishlistCount > 0 ? "'FILL' 1" : "'FILL' 0" }}>favorite</span>
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center ring-2 ring-background-dark animate-badgeBounce">
                                    {wishlistCount > 9 ? "9+" : wishlistCount}
                                </span>
                            )}
                        </button>

                        {/* Cart - requires auth */}
                        <button
                            onClick={() => {
                                if (isAuthenticated) {
                                    openCart();
                                } else {
                                    openAuthModal("login");
                                }
                            }}
                            className="flex items-center justify-center rounded-lg h-10 w-10 hover:bg-border-dark transition-all duration-300 icon-hover relative"
                            style={{ color: "var(--text-primary)" }}
                        >
                            <span className="material-symbols-outlined">shopping_cart</span>
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center ring-2 ring-background-dark animate-badgeBounce">
                                    {itemCount > 9 ? "9+" : itemCount}
                                </span>
                            )}
                        </button>

                        {/* Auth Section */}
                        {isAuthenticated && user ? (
                            <div className="relative" ref={menuRef}>
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="hidden sm:flex items-center gap-2 h-10 px-3 rounded-lg hover:bg-border-dark transition-all"
                                >
                                    <div
                                        className="h-8 w-8 rounded-full bg-cover bg-center border-2 border-border-dark"
                                        style={{
                                            backgroundImage: user.avatar ? `url("${user.avatar}")` : undefined,
                                            backgroundColor: !user.avatar ? "#0d59f2" : undefined,
                                        }}
                                    >
                                        {!user.avatar && (
                                            <span className="w-full h-full flex items-center justify-center text-white font-bold text-sm">
                                                {user.name.charAt(0).toUpperCase()}
                                            </span>
                                        )}
                                    </div>
                                    <span className="text-sm font-medium hidden md:block" style={{ color: "var(--text-primary)" }}>{user.name}</span>
                                    <span className="material-symbols-outlined text-lg" style={{ color: "var(--text-muted)" }}>expand_more</span>
                                </button>

                                {/* User Dropdown Menu */}
                                {showUserMenu && (
                                    <div className="absolute right-0 top-full mt-2 w-56 rounded-xl shadow-2xl overflow-hidden animate-fadeInUp z-50" style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-color)" }}>
                                        <div className="p-4" style={{ borderBottom: "1px solid var(--border-color)" }}>
                                            <p className="font-semibold" style={{ color: "var(--text-primary)" }}>{user.name}</p>
                                            <p className="text-sm truncate" style={{ color: "var(--text-muted)" }}>{user.email}</p>
                                        </div>
                                        <div className="py-2">
                                            <Link
                                                href="/profile"
                                                onClick={() => setShowUserMenu(false)}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-surface)] transition-colors"
                                                style={{ color: "var(--text-secondary)" }}
                                            >
                                                <span className="material-symbols-outlined text-lg">person</span>
                                                My Profile
                                            </Link>
                                            <Link
                                                href="/wishlist"
                                                onClick={() => setShowUserMenu(false)}
                                                className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-surface)] transition-colors"
                                                style={{ color: "var(--text-secondary)" }}
                                            >
                                                <span className="material-symbols-outlined text-lg">favorite</span>
                                                Wishlist
                                            </Link>
                                            <button
                                                onClick={openCart}
                                                className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-surface)] transition-colors"
                                                style={{ color: "var(--text-secondary)" }}
                                            >
                                                <span className="material-symbols-outlined text-lg">shopping_cart</span>
                                                Cart
                                            </button>
                                        </div>
                                        <div className="py-2" style={{ borderTop: "1px solid var(--border-color)" }}>
                                            <button
                                                onClick={() => {
                                                    logout();
                                                    setShowUserMenu(false);
                                                }}
                                                className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                                            >
                                                <span className="material-symbols-outlined text-lg">logout</span>
                                                Sign Out
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={() => openAuthModal("login")}
                                className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-blue-500 hover:from-blue-600 hover:to-blue-400 text-white font-semibold text-sm rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
                            >
                                <span className="material-symbols-outlined text-lg">login</span>
                                Sign In
                            </button>
                        )}

                        <button className="lg:hidden flex items-center justify-center rounded-lg h-10 w-10 hover:bg-border-dark transition-all duration-300 icon-hover" style={{ color: "var(--text-primary)" }}>
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Search Modal */}
            <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </>
    );
}

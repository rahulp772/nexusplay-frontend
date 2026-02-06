"use client";

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function AuthModal() {
    const { isAuthModalOpen, authModalMode, closeAuthModal, login, signup, openAuthModal } = useAuth();
    const [mode, setMode] = useState<"login" | "signup">(authModalMode);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    // Form fields
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    // Sync mode with context
    useState(() => {
        setMode(authModalMode);
    });

    if (!isAuthModalOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            let success = false;
            if (mode === "login") {
                success = await login(email, password);
            } else {
                success = await signup(name, email, password);
            }

            if (!success) {
                setError(mode === "login" ? "Invalid credentials" : "Signup failed");
            }
        } catch {
            setError("An error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleDemoLogin = async () => {
        setIsLoading(true);
        await login("alex@demo.com", "demo1234");
        setIsLoading(false);
    };

    const switchMode = () => {
        setMode(mode === "login" ? "signup" : "login");
        setError("");
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] transition-opacity"
                onClick={closeAuthModal}
            />

            {/* Modal */}
            <div className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md">
                <div className="bg-card-dark rounded-2xl border border-border-dark shadow-2xl shadow-primary/10 overflow-hidden animate-fadeInUp">
                    {/* Header */}
                    <div className="relative p-6 pb-0">
                        <button
                            onClick={closeAuthModal}
                            className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-background-dark text-gray-400 hover:text-white hover:bg-red-500/20 flex items-center justify-center transition-all"
                        >
                            <span className="material-symbols-outlined">close</span>
                        </button>

                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                                <span className="material-symbols-outlined text-primary">
                                    {mode === "login" ? "login" : "person_add"}
                                </span>
                            </div>
                            <h2 className="text-2xl font-bold text-white">
                                {mode === "login" ? "Welcome Back" : "Create Account"}
                            </h2>
                        </div>
                        <p className="text-gray-400 text-sm">
                            {mode === "login"
                                ? "Sign in to access your wishlist and cart"
                                : "Join NexusPlay for the best gaming experience"}
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        {mode === "signup" && (
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                    Name
                                </label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                    required
                                />
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full px-4 py-3 bg-background-dark border border-border-dark rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                                required
                                minLength={4}
                            />
                        </div>

                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-primary hover:bg-blue-600 disabled:bg-gray-600 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                            {isLoading ? (
                                <span className="material-symbols-outlined animate-spin">progress_activity</span>
                            ) : (
                                <>
                                    <span className="material-symbols-outlined">
                                        {mode === "login" ? "login" : "person_add"}
                                    </span>
                                    {mode === "login" ? "Sign In" : "Create Account"}
                                </>
                            )}
                        </button>

                        {/* Divider */}
                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border-dark"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-4 bg-card-dark text-gray-500">or</span>
                            </div>
                        </div>

                        {/* Demo Login */}
                        <button
                            type="button"
                            onClick={handleDemoLogin}
                            disabled={isLoading}
                            className="w-full py-4 bg-gradient-to-r from-purple-600/20 to-blue-600/20 hover:from-purple-600/30 hover:to-blue-600/30 border border-purple-500/30 text-white font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                            <span className="material-symbols-outlined">play_arrow</span>
                            Try Demo Account
                        </button>

                        {/* Switch Mode */}
                        <div className="text-center pt-4">
                            <span className="text-gray-400">
                                {mode === "login" ? "Don't have an account? " : "Already have an account? "}
                            </span>
                            <button
                                type="button"
                                onClick={switchMode}
                                className="text-primary hover:text-blue-400 font-bold transition-colors"
                            >
                                {mode === "login" ? "Sign Up" : "Sign In"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

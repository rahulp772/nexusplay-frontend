"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isAuthModalOpen: boolean;
    authModalMode: "login" | "signup";
    login: (email: string, password: string) => Promise<boolean>;
    signup: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
    openAuthModal: (mode?: "login" | "signup") => void;
    closeAuthModal: () => void;
    requireAuth: (callback?: () => void) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for testing
const DEMO_USERS: User[] = [
    {
        id: "1",
        name: "Alex Gamer",
        email: "alex@demo.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSAlvWmA3B_vUDWw9DxGpdDTOUVVho_nBgGzj0_bWWyBMUl_R2r9o53Bl1Hpw-LEKf0H_ia9FkiqWvCi3MOC8j6iLJqxY8OMW9pT5OP4v-cJcro2Dph8zwA97ewAbBZ5SSw0JTxr9me_SIC2T-xv8bvXMqg5_KGx2nFnQk_OUkGkpiNzh0aO9XZrF2yGMBKOW1wsgeDuEtTQWJXtKWQYGuI1uUAdEHp94rGp9yI8vWWM5S_HcvAn4K8fWCGWI9yycsahjEQrSBAFpX",
    },
];

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
    const [authModalMode, setAuthModalMode] = useState<"login" | "signup">("login");
    const [pendingCallback, setPendingCallback] = useState<(() => void) | null>(null);

    // Load user from localStorage on mount
    useEffect(() => {
        const savedUser = localStorage.getItem("nexusplay-user");
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                console.error("Failed to parse user from localStorage", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save user to localStorage whenever it changes
    useEffect(() => {
        if (isLoaded) {
            if (user) {
                localStorage.setItem("nexusplay-user", JSON.stringify(user));
            } else {
                localStorage.removeItem("nexusplay-user");
            }
        }
    }, [user, isLoaded]);

    // Execute pending callback after successful login
    useEffect(() => {
        if (user && pendingCallback) {
            pendingCallback();
            setPendingCallback(null);
        }
    }, [user, pendingCallback]);

    const isAuthenticated = !!user;

    const login = async (email: string, password: string): Promise<boolean> => {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Demo login - accept any email/password for demo
        const demoUser = DEMO_USERS.find(u => u.email === email);
        if (demoUser) {
            setUser(demoUser);
            setIsAuthModalOpen(false);
            return true;
        }

        // For any other email, create a new user (demo purposes)
        if (email && password.length >= 4) {
            const newUser: User = {
                id: Date.now().toString(),
                name: email.split("@")[0],
                email,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
            };
            setUser(newUser);
            setIsAuthModalOpen(false);
            return true;
        }

        return false;
    };

    const signup = async (name: string, email: string, password: string): Promise<boolean> => {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));

        if (name && email && password.length >= 4) {
            const newUser: User = {
                id: Date.now().toString(),
                name,
                email,
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
            };
            setUser(newUser);
            setIsAuthModalOpen(false);
            return true;
        }

        return false;
    };

    const logout = () => {
        setUser(null);
    };

    const openAuthModal = (mode: "login" | "signup" = "login") => {
        setAuthModalMode(mode);
        setIsAuthModalOpen(true);
    };

    const closeAuthModal = () => {
        setIsAuthModalOpen(false);
        setPendingCallback(null);
    };

    const requireAuth = (callback?: () => void): boolean => {
        if (isAuthenticated) {
            return true;
        }
        if (callback) {
            setPendingCallback(() => callback);
        }
        openAuthModal("login");
        return false;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                isAuthModalOpen,
                authModalMode,
                login,
                signup,
                logout,
                openAuthModal,
                closeAuthModal,
                requireAuth,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

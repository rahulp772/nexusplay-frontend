"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface WishlistItem {
    id: string;
    title: string;
    image: string;
    genre?: string;
    genres?: string[];
    releaseInfo?: string;
    price: number;
    originalPrice?: number;
    discount?: number;
    isFree?: boolean;
    type?: "game" | "bundle";
    bundleGames?: { title: string; image: string }[];
}

interface WishlistContextType {
    items: WishlistItem[];
    itemCount: number;
    addItem: (item: WishlistItem) => void;
    removeItem: (id: string) => void;
    isInWishlist: (id: string) => boolean;
    toggleItem: (item: WishlistItem) => void;
    clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<WishlistItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load wishlist from localStorage on mount
    useEffect(() => {
        const savedWishlist = localStorage.getItem("nexusplay-wishlist");
        if (savedWishlist) {
            try {
                setItems(JSON.parse(savedWishlist));
            } catch (e) {
                console.error("Failed to parse wishlist from localStorage", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save wishlist to localStorage whenever items change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("nexusplay-wishlist", JSON.stringify(items));
        }
    }, [items, isLoaded]);

    const itemCount = items.length;

    const addItem = (newItem: WishlistItem) => {
        setItems((currentItems) => {
            // Don't add if already exists
            if (currentItems.some((item) => item.id === newItem.id)) {
                return currentItems;
            }
            return [...currentItems, newItem];
        });
    };

    const removeItem = (id: string) => {
        setItems((currentItems) => currentItems.filter((item) => item.id !== id));
    };

    const isInWishlist = (id: string): boolean => {
        return items.some((item) => item.id === id);
    };

    const toggleItem = (item: WishlistItem) => {
        if (isInWishlist(item.id)) {
            removeItem(item.id);
        } else {
            addItem(item);
        }
    };

    const clearWishlist = () => {
        setItems([]);
    };

    return (
        <WishlistContext.Provider
            value={{
                items,
                itemCount,
                addItem,
                removeItem,
                isInWishlist,
                toggleItem,
                clearWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

export function useWishlist() {
    const context = useContext(WishlistContext);
    if (context === undefined) {
        throw new Error("useWishlist must be used within a WishlistProvider");
    }
    return context;
}

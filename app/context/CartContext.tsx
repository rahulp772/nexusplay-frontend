"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface CartItem {
    id: string;
    title: string;
    image: string;
    price: number;
    originalPrice?: number;
    type?: "game" | "bundle";
    bundleGames?: { title: string; image: string }[];
}

interface CartContextType {
    items: CartItem[];
    isOpen: boolean;
    itemCount: number;
    total: number;
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    isInCart: (id: string) => boolean;
    clearCart: () => void;
    openCart: () => void;
    closeCart: () => void;
    toggleCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load cart from localStorage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem("nexusplay-cart");
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart from localStorage", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save cart to localStorage whenever items change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("nexusplay-cart", JSON.stringify(items));
        }
    }, [items, isLoaded]);

    const itemCount = items.length;
    const total = items.reduce((sum, item) => sum + item.price, 0);

    const addItem = (newItem: CartItem) => {
        setItems((currentItems) => {
            const existingItem = currentItems.find((item) => item.id === newItem.id);
            if (existingItem) {
                // Already in cart, just open the cart
                return currentItems;
            }
            return [...currentItems, newItem];
        });
        setIsOpen(true);
    };

    const removeItem = (id: string) => {
        setItems((currentItems) => currentItems.filter((item) => item.id !== id));
    };

    const isInCart = (id: string) => {
        return items.some((item) => item.id === id);
    };

    const clearCart = () => {
        setItems([]);
    };

    const openCart = () => setIsOpen(true);
    const closeCart = () => setIsOpen(false);
    const toggleCart = () => setIsOpen(!isOpen);

    return (
        <CartContext.Provider
            value={{
                items,
                isOpen,
                itemCount,
                total,
                addItem,
                removeItem,
                isInCart,
                clearCart,
                openCart,
                closeCart,
                toggleCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}

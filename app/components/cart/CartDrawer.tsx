"use client";

import { useState } from "react";
import { useCart, CartItem } from "../../context/CartContext";
import Link from "next/link";

function CartItemCard({ item, onRemove }: {
    item: CartItem;
    onRemove: (id: string) => void;
}) {
    const [showGames, setShowGames] = useState(false);
    const isBundle = item.type === "bundle";

    return (
        <div className="py-4 border-b border-border-dark">
            <div className="flex gap-4">
                {/* Image */}
                <div
                    className="w-20 h-20 rounded-lg bg-cover bg-center shrink-0 relative"
                    style={{ backgroundImage: `url('${item.image}')` }}
                >
                    {isBundle && (
                        <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-xs">inventory_2</span>
                        </span>
                    )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                    <div className="flex items-center gap-2">
                        {isBundle && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-400 uppercase">Bundle</span>
                        )}
                        <h4 className="text-white font-bold text-sm truncate">{item.title}</h4>
                    </div>
                    {isBundle && item.bundleGames && (
                        <p className="text-gray-400 text-xs mt-0.5">{item.bundleGames.length} games included</p>
                    )}
                    <div className="flex items-center gap-2 mt-1">
                        {item.originalPrice && (
                            <span className="text-gray-400 line-through text-xs">${item.originalPrice.toFixed(2)}</span>
                        )}
                        <span className="text-primary font-bold">${item.price.toFixed(2)}</span>
                        {item.originalPrice && (
                            <span className="text-green-400 text-xs font-semibold">
                                Save ${(item.originalPrice - item.price).toFixed(2)}
                            </span>
                        )}
                    </div>
                </div>

                {/* Remove Button */}
                <button
                    onClick={() => onRemove(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors self-center"
                >
                    <span className="material-symbols-outlined text-lg">delete</span>
                </button>
            </div>

            {/* Bundle Games List */}
            {isBundle && item.bundleGames && item.bundleGames.length > 0 && (
                <div className="mt-3">
                    <button
                        onClick={() => setShowGames(!showGames)}
                        className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                        <span className="material-symbols-outlined text-sm">
                            {showGames ? "expand_less" : "expand_more"}
                        </span>
                        {showGames ? "Hide games" : "Show included games"}
                    </button>

                    {showGames && (
                        <div className="mt-2 pl-2 border-l-2 border-purple-500/30 space-y-2">
                            {item.bundleGames.map((game, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <div
                                        className="w-8 h-10 rounded bg-cover bg-center shrink-0"
                                        style={{ backgroundImage: `url('${game.image}')` }}
                                    />
                                    <span className="text-xs text-gray-300 truncate">{game.title}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default function CartDrawer() {
    const { items, isOpen, closeCart, itemCount, total, removeItem, clearCart } = useCart();

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
                onClick={closeCart}
            />

            {/* Drawer */}
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-background-dark border-l border-border-dark z-50 flex flex-col shadow-2xl animate-slide-in">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-border-dark">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-2xl">shopping_cart</span>
                        <h2 className="text-xl font-bold text-white">Your Cart</h2>
                        <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                            {itemCount}
                        </span>
                    </div>
                    <button
                        onClick={closeCart}
                        className="w-10 h-10 rounded-lg bg-[#282e39] text-white flex items-center justify-center hover:bg-red-500 transition-colors"
                    >
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto px-6">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <span className="material-symbols-outlined text-6xl text-gray-600 mb-4">shopping_cart</span>
                            <h3 className="text-white text-lg font-bold mb-2">Your cart is empty</h3>
                            <p className="text-gray-400 text-sm mb-6">Add some games to get started!</p>
                            <button
                                onClick={closeCart}
                                className="bg-primary text-white font-bold px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                            >
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="py-2">
                            {items.map((item) => (
                                <CartItemCard
                                    key={item.id}
                                    item={item}
                                    onRemove={removeItem}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer with Totals */}
                {items.length > 0 && (
                    <div className="p-6 border-t border-border-dark bg-card-dark">
                        {/* Summary */}
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-400">Subtotal</span>
                            <span className="text-white font-bold">${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-gray-400">Estimated Tax</span>
                            <span className="text-white font-bold">${(total * 0.08).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center mb-6 pt-4 border-t border-border-dark">
                            <span className="text-white font-bold text-lg">Total</span>
                            <span className="text-primary font-bold text-2xl">${(total * 1.08).toFixed(2)}</span>
                        </div>

                        {/* Actions */}
                        <button className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 mb-3">
                            <span className="material-symbols-outlined">lock</span>
                            Proceed to Checkout
                        </button>
                        <div className="flex gap-3">
                            <button
                                onClick={clearCart}
                                className="flex-1 border border-border-dark text-gray-400 font-bold py-3 rounded-lg hover:bg-[#282e39] hover:text-white transition-colors"
                            >
                                Clear Cart
                            </button>
                            <Link
                                href="/games"
                                onClick={closeCart}
                                className="flex-1 border border-border-dark text-gray-400 font-bold py-3 rounded-lg hover:bg-[#282e39] hover:text-white transition-colors text-center"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

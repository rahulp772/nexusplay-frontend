"use client";

interface WishlistHeaderProps {
    itemCount: number;
    walletBalance: number;
}

export default function WishlistHeader({ itemCount, walletBalance }: WishlistHeaderProps) {
    return (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-800 pb-6">
            <div className="flex flex-col gap-2">
                <h1 className="text-4xl md:text-5xl font-black leading-tight tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-white">
                    Your Wishlist
                </h1>
                <p className="text-[#9ca6ba] text-lg font-medium">
                    {itemCount} Items Saved
                </p>
            </div>
            <div className="flex items-center gap-3">
                <div className="text-right hidden md:block">
                    <p className="text-sm font-medium uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>Wallet Balance</p>
                    <p className="text-xl font-bold">${walletBalance.toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
}

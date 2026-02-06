"use client";

export default function CustomizePromo() {
    return (
        <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl p-6 border border-primary/20 relative overflow-hidden group cursor-pointer">
            <div className="absolute -right-4 -top-4 bg-primary/20 rounded-full h-24 w-24 blur-xl group-hover:bg-primary/30 transition-colors" />
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                    <span className="material-symbols-outlined text-primary text-2xl">palette</span>
                    <h4 className="text-white font-bold text-lg">Customize Profile</h4>
                </div>
                <p className="text-[#9ca6ba] text-sm mb-4">
                    Unlock new backgrounds, avatars, and color themes.
                </p>
                <button className="bg-white text-background-dark font-bold text-sm px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                    Go to Shop
                </button>
            </div>
        </div>
    );
}

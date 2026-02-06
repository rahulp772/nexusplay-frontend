"use client";

interface ProfileHeroProps {
    username: string;
    bannerImage: string;
    avatarImage: string;
    badge: string;
    location: string;
    joinYear: number;
    level: number;
    currentXp: number;
    maxXp: number;
    isOnline?: boolean;
}

export default function ProfileHero({
    username,
    bannerImage,
    avatarImage,
    badge,
    location,
    joinYear,
    level,
    currentXp,
    maxXp,
    isOnline = true,
}: ProfileHeroProps) {
    const xpPercentage = Math.round((currentXp / maxXp) * 100);

    return (
        <div className="relative w-full scanline">
            {/* Cinematic Banner */}
            <div
                className="h-[320px] w-full bg-cover bg-center relative group"
                style={{ backgroundImage: `url('${bannerImage}')` }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/50 to-transparent"></div>
                {/* Edit Cover Button */}
                <button className="absolute top-6 right-6 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all opacity-0 group-hover:opacity-100">
                    <span className="material-symbols-outlined text-sm">photo_camera</span>
                    Change Cover
                </button>
            </div>

            {/* Profile Info Card */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative -mt-24 z-10 pb-6">
                <div className="flex flex-col md:flex-row items-end md:items-center gap-6">
                    {/* Avatar */}
                    <div className="relative">
                        <div
                            className="h-36 w-36 md:h-44 md:w-44 rounded-2xl border-4 border-background-dark bg-cover bg-center shadow-2xl"
                            style={{ backgroundImage: `url('${avatarImage}')` }}
                        />
                        {isOnline && (
                            <div className="absolute -bottom-3 -right-3 bg-background-dark p-1.5 rounded-full">
                                <div className="h-8 w-8 bg-green-500 rounded-full border-4 border-background-dark flex items-center justify-center">
                                    <span className="sr-only">Online</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* User Details */}
                    <div className="flex-1 w-full md:w-auto mb-2 md:mb-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div>
                                <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-2">
                                    {username}
                                </h1>
                                <div className="flex items-center gap-3 text-[#9ca6ba] text-sm md:text-base mb-3">
                                    <span className="flex items-center gap-1 text-primary font-bold">
                                        <span className="material-symbols-outlined text-lg">verified</span>
                                        {badge}
                                    </span>
                                    <span>•</span>
                                    <span>{location}</span>
                                    <span>•</span>
                                    <span>Joined {joinYear}</span>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button className="bg-[#282e39] hover:bg-[#353c4a] text-white px-6 py-2.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-2">
                                    <span className="material-symbols-outlined text-lg">edit</span>
                                    Edit Profile
                                </button>
                                <button className="bg-[#282e39] hover:bg-[#353c4a] text-white p-2.5 rounded-xl transition-colors">
                                    <span className="material-symbols-outlined text-lg">share</span>
                                </button>
                            </div>
                        </div>

                        {/* Level & XP Bar */}
                        <div className="w-full max-w-2xl mt-1">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-white font-bold text-lg">Level {level}</span>
                                <span className="text-[#9ca6ba] text-xs uppercase tracking-wider font-bold">
                                    {currentXp.toLocaleString()} / {maxXp.toLocaleString()} XP
                                </span>
                            </div>
                            <div className="h-3 w-full bg-[#282e39] rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary rounded-full shadow-[0_0_15px_rgba(13,89,242,0.6)]"
                                    style={{ width: `${xpPercentage}%` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

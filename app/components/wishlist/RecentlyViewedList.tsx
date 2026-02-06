"use client";

import Link from "next/link";

interface RecentlyViewedGame {
    id: string;
    title: string;
    image: string;
    genre: string;
    year: number;
    price: number;
}

interface RecentlyViewedListProps {
    games: RecentlyViewedGame[];
}

export default function RecentlyViewedList({ games }: RecentlyViewedListProps) {
    return (
        <div className="mt-12 flex flex-col gap-6">
            <h2 className="text-2xl font-bold uppercase tracking-tight text-white">Recently Viewed</h2>
            <div className="flex flex-col gap-3">
                {games.map((game) => (
                    <div
                        key={game.id}
                        className="flex gap-4 bg-[#1a1d26] p-3 rounded-2xl justify-between group hover:ring-1 hover:ring-primary/50 transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <div
                                className="bg-center bg-no-repeat aspect-[16/9] h-[80px] bg-cover rounded-lg"
                                style={{ backgroundImage: `url("${game.image}")` }}
                            />
                            <div className="flex flex-col justify-center">
                                <Link href={`/games/${game.id}`}>
                                    <p className="text-white text-lg font-bold leading-none mb-1 group-hover:text-primary transition-colors">
                                        {game.title}
                                    </p>
                                </Link>
                                <p className="text-[#9ca6ba] text-sm font-normal">
                                    {game.genre} • {game.year}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 pr-4">
                            <div className="text-right hidden sm:block">
                                <span className="block text-white font-bold">${game.price.toFixed(2)}</span>
                            </div>
                            <div className="shrink-0 flex gap-2">
                                <button className="flex size-10 items-center justify-center rounded-lg bg-[#282e39] text-white hover:bg-[#323945]">
                                    <span className="material-symbols-outlined">delete</span>
                                </button>
                                <Link
                                    href={`/games/${game.id}`}
                                    className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-[#282e39] hover:bg-primary text-white text-sm font-bold transition-colors"
                                >
                                    <span className="truncate">View</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

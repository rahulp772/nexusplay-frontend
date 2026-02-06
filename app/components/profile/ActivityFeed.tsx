"use client";

interface Activity {
    id: string;
    type: "achievement" | "screenshot" | "review";
    gameIcon: string;
    gameName: string;
    achievementName?: string;
    screenshotUrl?: string;
    timeAgo: string;
}

interface ActivityFeedProps {
    activities: Activity[];
    username: string;
}

export default function ActivityFeed({ activities, username }: ActivityFeedProps) {
    return (
        <section>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">feed</span>
                    Activity Feed
                </h3>
            </div>

            <div className="bg-card-dark rounded-xl border border-border-dark divide-y divide-border-dark">
                {activities.map((activity) => (
                    <div
                        key={activity.id}
                        className="p-4 flex gap-4 hover:bg-[#282e39]/50 transition-colors cursor-pointer"
                    >
                        <div
                            className="h-12 w-12 rounded-lg bg-cover bg-center shrink-0"
                            style={{ backgroundImage: `url('${activity.gameIcon}')` }}
                        />
                        <div className="flex-1">
                            {activity.type === "achievement" && (
                                <p className="text-white text-sm">
                                    <span className="font-bold">{username}</span> unlocked{" "}
                                    <span className="text-primary font-bold">{activity.achievementName}</span> in{" "}
                                    <span className="text-white font-bold">{activity.gameName}</span>
                                </p>
                            )}
                            {activity.type === "screenshot" && (
                                <>
                                    <p className="text-white text-sm">
                                        <span className="font-bold">{username}</span> posted a screenshot in{" "}
                                        <span className="text-white font-bold">{activity.gameName}</span>
                                    </p>
                                    {activity.screenshotUrl && (
                                        <div
                                            className="mt-2 h-32 w-56 rounded-lg bg-cover bg-center"
                                            style={{ backgroundImage: `url('${activity.screenshotUrl}')` }}
                                        />
                                    )}
                                </>
                            )}
                            <p className="text-[#9ca6ba] text-xs mt-1">{activity.timeAgo}</p>
                        </div>
                        <button className="text-[#9ca6ba] hover:text-white transition-colors">
                            <span className="material-symbols-outlined">thumb_up</span>
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

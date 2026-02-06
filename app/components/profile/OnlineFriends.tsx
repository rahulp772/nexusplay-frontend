"use client";

interface Friend {
    id: string;
    name: string;
    avatar: string;
    status: "online" | "away" | "in-game" | "streaming";
    statusText: string;
}

interface OnlineFriendsProps {
    friends: Friend[];
    totalOnline: number;
}

export default function OnlineFriends({ friends, totalOnline }: OnlineFriendsProps) {
    const getStatusColor = (status: Friend["status"]) => {
        switch (status) {
            case "online":
                return "bg-green-500";
            case "away":
                return "bg-yellow-500";
            case "in-game":
                return "bg-green-500";
            case "streaming":
                return "bg-primary";
            default:
                return "bg-gray-500";
        }
    };

    return (
        <div className="bg-card-dark rounded-xl p-6 border border-border-dark shadow-lg">
            <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-bold flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500">group</span>
                    Online Friends
                </h4>
                <span className="bg-[#282e39] text-white text-xs px-2 py-0.5 rounded font-bold">
                    {totalOnline}
                </span>
            </div>

            <div className="flex flex-col gap-4">
                {friends.map((friend) => (
                    <div key={friend.id} className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative">
                            <div
                                className="h-10 w-10 rounded-full bg-cover bg-center"
                                style={{ backgroundImage: `url('${friend.avatar}')` }}
                            />
                            <div
                                className={`absolute bottom-0 right-0 h-2.5 w-2.5 ${getStatusColor(friend.status)} border-2 border-card-dark rounded-full`}
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-white font-medium text-sm truncate group-hover:text-primary transition-colors">
                                {friend.name}
                            </p>
                            <p className={`text-xs truncate ${friend.status === "streaming" ? "text-primary font-medium" : "text-[#9ca6ba]"}`}>
                                {friend.statusText}
                            </p>
                        </div>
                        <button className="h-8 w-8 rounded-full bg-[#282e39] hover:bg-primary text-white flex items-center justify-center transition-colors">
                            <span className="material-symbols-outlined text-sm">chat_bubble</span>
                        </button>
                    </div>
                ))}
            </div>

            <button className="w-full mt-4 py-2 text-sm text-[#9ca6ba] hover:text-white border border-border-dark rounded-lg hover:bg-[#282e39] transition-colors">
                View All Friends
            </button>
        </div>
    );
}

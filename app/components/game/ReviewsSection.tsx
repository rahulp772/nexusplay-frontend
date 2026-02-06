"use client";

interface Review {
    id: string;
    username: string;
    avatar: string;
    hoursPlayed: number;
    isPositive: boolean;
    text: string;
}

interface ReviewsSectionProps {
    reviews: Review[];
}

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold uppercase tracking-tight border-l-4 border-primary pl-4">
                    Player Reviews
                </h3>
                <button className="text-primary text-sm font-bold hover:underline">View All</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviews.map((review) => (
                    <div
                        key={review.id}
                        className="bg-card-dark p-6 rounded-lg border border-border-dark flex flex-col gap-4"
                    >
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-3">
                                <div
                                    className="size-10 rounded-full bg-gray-600 bg-cover bg-center"
                                    style={{ backgroundImage: `url('${review.avatar}')` }}
                                />
                                <div>
                                    <p className="font-bold text-white text-sm">{review.username}</p>
                                    <p className="text-xs text-[#9ca6ba]">Played {review.hoursPlayed}h</p>
                                </div>
                            </div>
                            <div className={`flex ${review.isPositive ? "text-[#0bda5e]" : "text-red-400"}`}>
                                <span className="material-symbols-outlined text-sm">
                                    {review.isPositive ? "thumb_up" : "thumb_down"}
                                </span>
                            </div>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">&ldquo;{review.text}&rdquo;</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

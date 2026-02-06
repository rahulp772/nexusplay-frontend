"use client";

interface Stat {
    label: string;
    value: string | number;
}

interface CareerStatsProps {
    stats: Stat[];
}

export default function CareerStats({ stats }: CareerStatsProps) {
    return (
        <div className="bg-card-dark rounded-xl p-6 border border-border-dark shadow-lg">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">bar_chart</span>
                Career Stats
            </h4>
            <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-background-dark p-4 rounded-lg text-center">
                        <p className="text-[#9ca6ba] text-xs font-bold uppercase">{stat.label}</p>
                        <p className="text-white text-2xl font-bold mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

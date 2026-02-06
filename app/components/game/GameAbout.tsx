"use client";

interface Feature {
    icon: string;
    title: string;
    description: string;
}

interface GameAboutProps {
    description: string[];
    features: Feature[];
}

export default function GameAbout({ description, features }: GameAboutProps) {
    return (
        <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold uppercase tracking-tight border-l-4 border-primary pl-4">
                About The Game
            </h3>

            {/* Description Paragraphs */}
            {description.map((paragraph, index) => (
                <p key={index} className="text-[#9ca6ba] leading-relaxed text-lg font-light">
                    {paragraph}
                </p>
            ))}

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {features.map((feature) => (
                    <div
                        key={feature.title}
                        className="p-4 bg-card-dark border border-border-dark rounded-lg flex items-start gap-4"
                    >
                        <div className="p-2 bg-[#282e39] rounded text-primary">
                            <span className="material-symbols-outlined">{feature.icon}</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-white">{feature.title}</h4>
                            <p className="text-sm text-[#9ca6ba] mt-1">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

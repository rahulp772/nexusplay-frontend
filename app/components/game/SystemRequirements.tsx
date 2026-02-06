"use client";

import { useState } from "react";

interface Requirement {
    label: string;
    value: string;
}

interface Requirements {
    minimum: Requirement[];
    recommended: Requirement[];
}

interface SystemRequirementsProps {
    windows: Requirements;
    macos?: Requirements;
    steamos?: Requirements;
}

export default function SystemRequirements({ windows, macos, steamos }: SystemRequirementsProps) {
    const [activeTab, setActiveTab] = useState<"windows" | "macos" | "steamos">("windows");

    const getRequirements = () => {
        switch (activeTab) {
            case "macos":
                return macos || windows;
            case "steamos":
                return steamos || windows;
            default:
                return windows;
        }
    };

    const requirements = getRequirements();

    return (
        <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold uppercase tracking-tight border-l-4 border-primary pl-4">
                System Requirements
            </h3>

            {/* Tabs */}
            <div className="flex border-b border-border-dark">
                <button
                    onClick={() => setActiveTab("windows")}
                    className={`px-6 py-3 font-medium transition-colors ${activeTab === "windows"
                            ? "text-white border-b-2 border-primary font-bold"
                            : "text-[#9ca6ba] hover:text-white"
                        }`}
                >
                    Windows
                </button>
                {macos && (
                    <button
                        onClick={() => setActiveTab("macos")}
                        className={`px-6 py-3 font-medium transition-colors ${activeTab === "macos"
                                ? "text-white border-b-2 border-primary font-bold"
                                : "text-[#9ca6ba] hover:text-white"
                            }`}
                    >
                        macOS
                    </button>
                )}
                {steamos && (
                    <button
                        onClick={() => setActiveTab("steamos")}
                        className={`px-6 py-3 font-medium transition-colors ${activeTab === "steamos"
                                ? "text-white border-b-2 border-primary font-bold"
                                : "text-[#9ca6ba] hover:text-white"
                            }`}
                    >
                        SteamOS
                    </button>
                )}
            </div>

            {/* Requirements Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
                {/* Minimum */}
                <div className="flex flex-col gap-4">
                    <h4 className="text-white font-bold text-lg">Minimum</h4>
                    <div className="flex flex-col gap-3 text-[#9ca6ba]">
                        {requirements.minimum.map((req) => (
                            <div key={req.label} className="flex justify-between border-b border-border-dark pb-2">
                                <span>{req.label}</span>
                                <span className="text-white text-right">{req.value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recommended */}
                <div className="flex flex-col gap-4">
                    <h4 className="text-primary font-bold text-lg">Recommended</h4>
                    <div className="flex flex-col gap-3 text-[#9ca6ba]">
                        {requirements.recommended.map((req) => (
                            <div key={req.label} className="flex justify-between border-b border-border-dark pb-2">
                                <span>{req.label}</span>
                                <span className="text-white text-right">{req.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

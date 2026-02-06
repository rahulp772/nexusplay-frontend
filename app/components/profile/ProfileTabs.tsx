"use client";

import { useState } from "react";

const tabs = [
    { id: "overview", label: "Overview" },
    { id: "library", label: "Games Library" },
    { id: "achievements", label: "Achievements" },
    { id: "friends", label: "Friends (24)" },
    { id: "inventory", label: "Inventory" },
    { id: "settings", label: "Settings" },
];

interface ProfileTabsProps {
    activeTab?: string;
    onTabChange?: (tabId: string) => void;
}

export default function ProfileTabs({ activeTab = "overview", onTabChange }: ProfileTabsProps) {
    const [currentTab, setCurrentTab] = useState(activeTab);

    const handleTabClick = (tabId: string) => {
        setCurrentTab(tabId);
        onTabChange?.(tabId);
    };

    return (
        <div className="sticky top-16 z-40 bg-background-dark/95 backdrop-blur border-b border-border-dark shadow-sm">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex gap-8 overflow-x-auto scrollbar-hide">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabClick(tab.id)}
                            className={`py-4 border-b-[3px] whitespace-nowrap text-sm tracking-wide transition-colors ${currentTab === tab.id
                                    ? "border-primary text-white font-bold"
                                    : "border-transparent text-[#9ca6ba] hover:text-white font-medium"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

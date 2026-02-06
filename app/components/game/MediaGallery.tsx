"use client";

import { useState } from "react";

interface MediaGalleryProps {
    mainImage: string;
    thumbnails: string[];
}

export default function MediaGallery({ mainImage, thumbnails }: MediaGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const allMedia = [mainImage, ...thumbnails];

    return (
        <div className="bg-card-dark border border-border-dark rounded-xl overflow-hidden shadow-2xl">
            {/* Main Preview */}
            <div className="aspect-video w-full bg-black relative group cursor-pointer">
                <img
                    src={allMedia[selectedIndex]}
                    alt="Game preview"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="size-16 rounded-full bg-primary/90 flex items-center justify-center pl-1 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(13,89,242,0.5)]">
                        <span className="material-symbols-outlined text-white text-3xl">play_arrow</span>
                    </div>
                </div>
            </div>

            {/* Thumbnails */}
            <div className="flex overflow-x-auto p-2 gap-2 scrollbar-hide">
                {allMedia.map((image, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedIndex(index)}
                        className={`flex-shrink-0 w-32 aspect-video rounded-lg overflow-hidden border-2 transition-all ${selectedIndex === index
                                ? "border-primary relative"
                                : "border-transparent opacity-60 hover:opacity-100 hover:border-white/50"
                            }`}
                    >
                        <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                        {selectedIndex === index && (
                            <div className="absolute inset-0 bg-primary/20"></div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
}

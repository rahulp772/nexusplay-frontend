"use client";

import { useEffect, useState } from "react";
import { flashSaleEndTime } from "../../data/store";

export default function FlashSaleTimer() {
    const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const diff = flashSaleEndTime.getTime() - Date.now();
            if (diff <= 0) {
                return { hours: 0, minutes: 0, seconds: 0 };
            }
            return {
                hours: Math.floor(diff / (1000 * 60 * 60)),
                minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((diff % (1000 * 60)) / 1000),
            };
        };

        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const TimeBox = ({ value, label }: { value: number; label: string }) => (
        <div className="flex flex-col items-center">
            <div className="bg-gradient-to-b from-orange-500 to-red-600 rounded-lg px-3 py-2 min-w-[50px] text-center shadow-lg shadow-orange-500/20">
                <span className="text-2xl font-bold text-white font-mono">
                    {String(value).padStart(2, "0")}
                </span>
            </div>
            <span className="text-xs text-gray-400 mt-1 uppercase">{label}</span>
        </div>
    );

    return (
        <div className="flex items-center gap-3">
            <TimeBox value={timeLeft.hours} label="Hours" />
            <span className="text-2xl font-bold text-orange-500">:</span>
            <TimeBox value={timeLeft.minutes} label="Mins" />
            <span className="text-2xl font-bold text-orange-500">:</span>
            <TimeBox value={timeLeft.seconds} label="Secs" />
        </div>
    );
}

"use client";

import React, { useState } from "react";
import { TravelMode } from "@/types/travel";
import { Compass, Sparkles, ArrowRightLeft, X } from "lucide-react";

interface FloatingModePillProps {
  currentMode: TravelMode;
  onModeChange: (mode: TravelMode) => void;
}

export const FloatingModePill: React.FC<FloatingModePillProps> = ({
  currentMode,
  onModeChange,
}) => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="bg-stone-900/95 text-white p-1.5 pl-2.5 rounded-full shadow-2xl border border-stone-700/80 backdrop-blur-md flex items-center gap-3">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-6 h-6 rounded-full bg-stone-950 flex items-center justify-center border border-stone-800">
            <img src="/panchi-bird.png" alt="Panchi" className="w-4 h-4 object-contain" />
          </div>
          <span className="text-[11px] text-stone-300 hidden sm:inline">
            Active UI:
          </span>
          <span className="font-bold text-amber-300">
            {currentMode === "traditional" ? "Traditional Club" : "AI Planner"}
          </span>
        </div>

        <button
          onClick={() => onModeChange(currentMode === "traditional" ? "ai" : "traditional")}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-serif uppercase tracking-wider font-bold transition-all shadow-sm cursor-pointer ${
            currentMode === "traditional"
              ? "bg-[#967417] hover:bg-[#805e10] text-white"
              : "bg-white text-stone-950 hover:bg-stone-100"
          }`}
        >
          <ArrowRightLeft className="w-3.5 h-3.5" />
          <span>Switch to {currentMode === "traditional" ? "AI Studio" : "Flock Trips"}</span>
        </button>

        <button
          onClick={() => setIsDismissed(true)}
          className="p-1 text-stone-400 hover:text-stone-200 transition-colors rounded-full"
          aria-label="Dismiss floating switcher"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

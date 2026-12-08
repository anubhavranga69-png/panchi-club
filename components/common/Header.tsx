"use client";

import React, { useState } from "react";
import { TravelMode } from "@/types/travel";
import { 
  Compass, 
  Sparkles, 
  Bookmark, 
  Menu, 
  X, 
  PhoneCall, 
  ArrowRight,
  MessageCircle
} from "lucide-react";

interface HeaderProps {
  currentMode: TravelMode;
  onModeChange: (mode: TravelMode) => void;
  savedTripsCount: number;
  onOpenSavedTrips: () => void;
  onOpenEnquiry: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentMode,
  onModeChange,
  savedTripsCount,
  onOpenSavedTrips,
  onOpenEnquiry,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    if (currentMode !== "traditional") {
      onModeChange("traditional");
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#faf7f2]/95 backdrop-blur-md border-b border-[#e8ded1] transition-all duration-200">
      {/* Top Warm Band */}
      <div className="bg-[#967417] text-white text-[11px] py-1.5 px-4 font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-200 animate-pulse"></span>
            <span>Where wandering feels like home • Small group expeditions & AI planning</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-amber-100">
            <a
              href="https://wa.me/919871234567"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              <MessageCircle className="w-3 h-3 text-amber-200" />
              <span>Talk to a Panchi: +91 98712 34567</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo with Circular Emblem */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-stone-950 border border-stone-800 flex items-center justify-center p-2 shadow-md group-hover:scale-105 transition-transform">
              <img
                src="/panchi-bird.png"
                alt="Panchi Club Logo"
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-stone-900 group-hover:text-[#967417] transition-colors block leading-none">
                Panchi<span className="text-[#967417]">.club</span>
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-stone-600 block pt-1">
                Be a Panchi
              </span>
            </div>
          </a>
        </div>

        {/* Center: Warm Navigation Links (for Traditional mode) */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-serif tracking-widest uppercase text-stone-700">
          <button
            onClick={() => scrollToSection("india-showcase")}
            className="hover:text-[#967417] transition-colors cursor-pointer"
          >
            India
          </button>
          <button
            onClick={() => scrollToSection("india-showcase")}
            className="hover:text-[#967417] transition-colors cursor-pointer"
          >
            World
          </button>
          <button
            onClick={() => scrollToSection("manifesto")}
            className="hover:text-[#967417] transition-colors cursor-pointer"
          >
            Destinations
          </button>
          <button
            onClick={() => {
              if (currentMode !== "traditional") onModeChange("traditional");
              setTimeout(() => {
                const el = document.getElementById("diary");
                el?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="hover:text-[#967417] transition-colors cursor-pointer"
          >
            The Diary
          </button>
          <button
            onClick={() => {
              if (currentMode !== "traditional") onModeChange("traditional");
              setTimeout(() => {
                const el = document.getElementById("flock-team");
                el?.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="hover:text-[#967417] transition-colors cursor-pointer"
          >
            The Flock
          </button>
        </nav>

        {/* Right: DUAL EXPERIENCE SWITCHER & BOOKMARKS */}
        <div className="flex items-center gap-3">
          {/* Dual Experience Switcher */}
          <div className="hidden sm:flex items-center bg-[#ede4d6] p-1 rounded-full border border-[#ded2c1]">
            <button
              onClick={() => onModeChange("traditional")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                currentMode === "traditional"
                  ? "bg-white text-stone-900 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Compass className={`w-3.5 h-3.5 ${currentMode === "traditional" ? "text-[#967417]" : "text-stone-400"}`} />
              <span>Flock Trips</span>
            </button>

            <button
              onClick={() => onModeChange("ai")}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                currentMode === "ai"
                  ? "bg-[#967417] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Sparkles className={`w-3.5 h-3.5 ${currentMode === "ai" ? "text-amber-200" : "text-[#967417]"}`} />
              <span>AI Studio</span>
            </button>
          </div>

          {/* Saved Trips Bookmark */}
          <button
            onClick={onOpenSavedTrips}
            aria-label="View Saved Trips"
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full text-stone-700 hover:text-stone-900 hover:bg-[#ede4d6] transition-colors border border-transparent cursor-pointer"
          >
            <Bookmark className="w-4 h-4" />
            <span className="hidden md:inline">Saved</span>
            {savedTripsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#967417] text-white text-[10px] font-bold flex items-center justify-center">
                {savedTripsCount}
              </span>
            )}
          </button>

          {/* Quick CTA */}
          <button
            onClick={onOpenEnquiry}
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-stone-950 hover:bg-black text-white transition-all cursor-pointer"
          >
            <span>Talk to a Panchi</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-700 hover:text-stone-900 rounded-lg cursor-pointer"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#faf7f2] border-b border-[#e8ded1] px-5 pt-3 pb-6 space-y-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-stone-500 mb-1">
            Choose Experience
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onModeChange("traditional");
                setMobileMenuOpen(false);
              }}
              className={`p-3 rounded-xl border text-left text-xs font-bold flex flex-col gap-1 transition-all cursor-pointer ${
                currentMode === "traditional"
                  ? "border-[#967417] bg-[#fbf5ec] text-stone-900"
                  : "border-stone-200 bg-white text-stone-700"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#967417]" />
                <span>Flock Trips</span>
              </div>
              <span className="text-[10px] text-stone-500 font-normal">Curated group departures</span>
            </button>

            <button
              onClick={() => {
                onModeChange("ai");
                setMobileMenuOpen(false);
              }}
              className={`p-3 rounded-xl border text-left text-xs font-bold flex flex-col gap-1 transition-all cursor-pointer ${
                currentMode === "ai"
                  ? "border-[#967417] bg-[#967417] text-white"
                  : "border-stone-200 bg-white text-stone-700"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>AI Planner</span>
              </div>
              <span className={`text-[10px] font-normal ${currentMode === "ai" ? "text-amber-100" : "text-stone-500"}`}>
                Personalized itineraries
              </span>
            </button>
          </div>

          <div className="pt-2 border-t border-[#e8ded1] flex flex-col gap-2.5 text-xs font-serif tracking-widest uppercase text-stone-800">
            <button
              onClick={() => {
                scrollToSection("india-showcase");
                setMobileMenuOpen(false);
              }}
              className="py-1.5 text-left hover:text-[#967417]"
            >
              India Expeditions
            </button>
            <button
              onClick={() => {
                scrollToSection("india-showcase");
                setMobileMenuOpen(false);
              }}
              className="py-1.5 text-left hover:text-[#967417]"
            >
              World Expeditions
            </button>
            <button
              onClick={() => {
                scrollToSection("flock-team");
                setMobileMenuOpen(false);
              }}
              className="py-1.5 text-left hover:text-[#967417]"
            >
              Meet the Panchi Flock
            </button>
            <button
              onClick={() => {
                onOpenEnquiry();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 mt-2 bg-stone-950 text-white rounded-full text-center text-xs font-bold uppercase tracking-wider"
            >
              Talk to a Panchi
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

"use client";

import React, { useState } from "react";
import { TravelMode } from "@/types/travel";
import { Compass, Sparkles, MessageCircle } from "lucide-react";

interface FooterProps {
  currentMode: TravelMode;
  onModeChange: (mode: TravelMode) => void;
  onOpenEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ currentMode, onModeChange, onOpenEnquiry }) => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="border-t border-[#ded2c1]">
      {/* 1. Dual Mode Quick Bar */}
      <div className="bg-[#f5ecde] py-6 px-4 text-center border-b border-[#e8ded1]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left space-y-0.5">
            <span className="text-[11px] uppercase tracking-widest text-[#967417] font-bold block">
              Panchi.club Experience Switcher
            </span>
            <p className="text-xs text-stone-700">
              {currentMode === "traditional"
                ? "Want a personalized day-by-day plan crafted for your exact dates and budget?"
                : "Looking for our verified fixed group departures and mountain captains?"}
            </p>
          </div>
          <button
            onClick={() => onModeChange(currentMode === "traditional" ? "ai" : "traditional")}
            className="px-5 py-2.5 rounded-full bg-stone-950 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer flex items-center gap-1.5"
          >
            {currentMode === "traditional" ? (
              <>
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Switch to AI Trip Studio</span>
              </>
            ) : (
              <>
                <Compass className="w-3.5 h-3.5 text-amber-300" />
                <span>Switch to Flock Expeditions</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. Warm Mustard Subscribe Band (Exact match to reference screenshot) */}
      <div className="bg-[#967417] text-white py-14 px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Social Icons */}
        <div className="flex items-center justify-center gap-5 text-amber-100">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Panchi Club on Instagram"
            className="w-10 h-10 rounded-full border border-amber-200/40 hover:bg-white hover:text-[#967417] transition-all flex items-center justify-center cursor-pointer"
          >
            <span className="font-serif font-bold text-xs">IG</span>
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Panchi Club on Facebook"
            className="w-10 h-10 rounded-full border border-amber-200/40 hover:bg-white hover:text-[#967417] transition-all flex items-center justify-center cursor-pointer"
          >
            <span className="font-serif font-bold text-xs">FB</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Panchi Club on LinkedIn"
            className="w-10 h-10 rounded-full border border-amber-200/40 hover:bg-white hover:text-[#967417] transition-all flex items-center justify-center cursor-pointer"
          >
            <span className="font-serif font-bold text-xs">IN</span>
          </a>
          <a
            href="https://wa.me/919871234567"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="w-10 h-10 rounded-full border border-amber-200/40 hover:bg-white hover:text-[#967417] transition-all flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>

        <div className="max-w-md mx-auto space-y-3">
          <h4 className="text-2xl font-serif tracking-wide text-white">
            Subscribe
          </h4>
          <p className="text-xs text-amber-100 font-light leading-relaxed">
            Get 10% off your first trip and stories delivered to your inbox.
          </p>

          {subscribed ? (
            <div className="p-3 rounded-full bg-white/20 text-white text-xs font-bold">
              ✓ You are part of the flock! We will be in touch soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm mx-auto pt-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter address"
                className="flex-1 px-4 py-2.5 rounded-full bg-white/20 border border-amber-200/40 text-xs text-white placeholder:text-amber-200/70 focus:outline-none focus:bg-white/30"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-stone-950 hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Sign Up
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 3. Very Bottom Cream Bar (Reference screenshot: Warm Cream footer) */}
      <div className="bg-[#fef2e4] text-stone-700 py-6 px-4 text-center text-[11px] space-y-2 border-t border-[#f2deca]">
        <div className="flex flex-wrap items-center justify-center gap-4 font-semibold uppercase tracking-wider">
          <span>Panchi Club Private Limited</span>
          <span>•</span>
          <span>Be a Panchi</span>
          <span>•</span>
          <button onClick={onOpenEnquiry} className="hover:text-[#967417] cursor-pointer">
            Travel Concierge
          </button>
          <span>•</span>
          <a href="#" className="hover:text-[#967417]">Privacy Policy</a>
          <span>•</span>
          <a href="#" className="hover:text-[#967417]">Terms of Travel</a>
        </div>
        <p className="text-stone-500 text-[10px] tracking-widest uppercase">
          POWERED BY PANCHI CLUB • ALL RIGHTS RESERVED
        </p>
      </div>
    </footer>
  );
};

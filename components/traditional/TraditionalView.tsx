"use client";

import React, { useState } from "react";
import { TravelPackage } from "@/types/travel";
import { TRAVEL_PACKAGES } from "@/data/packages";
import { PANCHI_TEAM, PANCHI_DIARY } from "@/data/destinations";
import { 
  Sparkles, 
  MapPin, 
  Clock, 
  Users, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight,
  Bookmark, 
  Phone, 
  Send,
  Calendar,
  MessageCircle,
  Feather
} from "lucide-react";

interface TraditionalViewProps {
  onSelectPackage: (pkg: TravelPackage) => void;
  onBookPackage: (pkg: TravelPackage, batchDate?: string) => void;
  onCustomizeWithAi: (pkg: TravelPackage) => void;
  onSwitchToAi: () => void;
  savedPackageIds: string[];
  onToggleSave: (pkg: TravelPackage) => void;
}

export const TraditionalView: React.FC<TraditionalViewProps> = ({
  onSelectPackage,
  onBookPackage,
  onCustomizeWithAi,
  onSwitchToAi,
  savedPackageIds,
  onToggleSave,
}) => {
  // Separate packages into Domestic (India) and International (World)
  const indiaPackages = TRAVEL_PACKAGES.filter((p) => p.region !== "International Escapes");
  const worldPackages = TRAVEL_PACKAGES.filter((p) => p.region === "International Escapes");

  // Carousel active indices
  const [activeIndiaIdx, setActiveIndiaIdx] = useState(0);
  const [activeWorldIdx, setActiveWorldIdx] = useState(0);

  // Active items
  const activeIndiaPkg = indiaPackages[activeIndiaIdx] || indiaPackages[0];
  const activeWorldPkg = worldPackages[activeWorldIdx] || worldPackages[0];

  // Diary active modal/drawer or read state
  const [expandedDiary, setExpandedDiary] = useState<string | null>(null);

  // Newsletter state
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subscriberEmail.trim()) {
      setIsSubscribed(true);
      setSubscriberEmail("");
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="space-y-0 text-stone-900 selection:bg-[#967417] selection:text-white">
      {/* 1. HERO SECTION (Reference: Topmost full-bleed photo with "Be a Panchi") */}
      <section className="relative min-h-[92vh] flex flex-col justify-between items-center text-center text-white overflow-hidden bg-stone-950">
        {/* Full-bleed Immersive Photography */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop"
            alt="Panchi Club Explorer overlooking ocean cliff"
            className="w-full h-full object-cover object-center brightness-95"
          />
          {/* Subtle gradient scrim */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/75" />
        </div>

        {/* Top Header / Emblem */}
        <div className="relative z-10 pt-8 sm:pt-12 flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-stone-950/90 border border-stone-800 p-2.5 shadow-2xl backdrop-blur-md flex items-center justify-center">
            <img
              src="/panchi-bird.png"
              alt="Panchi Club Mascot"
              className="w-11 h-11 object-contain"
            />
          </div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-white/90 font-bold">
            PANCHI . CLUB
          </span>
        </div>

        {/* Center Hero Typography */}
        <div className="relative z-10 max-w-3xl mx-auto px-4 py-12 space-y-4">
          <p className="text-xs sm:text-sm uppercase tracking-[0.3em] font-semibold text-amber-200/90">
            Adventures for the Open Mind
          </p>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif font-normal tracking-tight text-white drop-shadow-md">
            Be a Panchi
          </h1>

          <p className="text-sm sm:text-lg font-light text-white/90 max-w-lg mx-auto leading-relaxed">
            Where wandering feels like home. Curated small-group journeys for kindred spirits & free thinkers.
          </p>

          {/* Action buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => scrollToSection("india-showcase")}
              className="px-6 py-3 rounded-full border border-white/80 bg-white/10 hover:bg-white hover:text-stone-900 text-white text-xs font-bold tracking-widest uppercase transition-all backdrop-blur-xs cursor-pointer"
            >
              Explore With The Flock
            </button>

            <button
              onClick={onSwitchToAi}
              className="px-6 py-3 rounded-full bg-[#967417] hover:bg-[#825f12] text-white text-xs font-bold tracking-widest uppercase transition-all shadow-lg flex items-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>AI Trip Studio</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 pb-6 text-white/70 text-xs flex flex-col items-center gap-1 cursor-pointer" onClick={() => scrollToSection("manifesto")}>
          <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll to explore</span>
          <div className="w-4 h-7 rounded-full border border-white/50 flex items-start justify-center p-1">
            <span className="w-1 h-2 rounded-full bg-white animate-bounce" />
          </div>
        </div>
      </section>

      {/* 2. WARM MUSTARD / OCHRE BAND (Reference: "Explore Exotic Destinations") */}
      <section id="manifesto" className="bg-[#967417] text-white py-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="text-lg sm:text-xl font-serif tracking-widest uppercase font-bold text-amber-100">
            Explore Exotic Destinations
          </h2>
          <p className="text-xs sm:text-sm font-light leading-relaxed text-amber-50/95 max-w-2xl mx-auto">
            Panchi.club is an intimate community of wanderers, storytellers, and explorers dedicated to unlocking the soul of travel. We move beyond generic tourist trails to curate authentic, slow-paced journeys that connect you with fellow free spirits and real local cultures.
          </p>
          <div className="pt-2">
            <button
              onClick={() => scrollToSection("india-showcase")}
              className="px-6 py-2.5 rounded-full border border-amber-100/70 hover:bg-white hover:text-[#967417] text-white text-[11px] font-bold tracking-widest uppercase transition-all cursor-pointer"
            >
              Explore Destinations
            </button>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE SHOWCASE 1: EXPLORE INDIA WITH THE PANCHI FLOCK (Reference screenshot section) */}
      <section id="india-showcase" className="py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#967417] font-bold">
            CURATED DOMESTIC EXPEDITIONS
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif text-stone-900 tracking-wide font-normal">
            Explore India with the Panchi Flock
          </h3>
        </div>

        {/* Large Landscape Slide Frame */}
        {activeIndiaPkg && (
          <div className="relative rounded-2xl overflow-hidden bg-stone-900 shadow-2xl border border-stone-200">
            <div className="relative h-[340px] sm:h-[460px] md:h-[520px]">
              <img
                src={activeIndiaPkg.heroImage}
                alt={activeIndiaPkg.title}
                className="w-full h-full object-cover transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30" />

              {/* Title & Persona Overlay (matching the screenshot) */}
              <div className="absolute top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-950/80 border border-white/20 p-1 flex items-center justify-center">
                  <img src="/panchi-bird.png" alt="Bird" className="w-7 h-7 object-contain" />
                </div>
                <div>
                  <h4 className="text-lg sm:text-2xl md:text-3xl font-serif font-bold text-white drop-shadow">
                    {activeIndiaPkg.title}
                  </h4>
                  <p className="text-xs text-amber-200/90 font-medium">
                    Travel the skies of {activeIndiaPkg.destination}
                  </p>
                </div>
              </div>

              {/* Floating Carousel Arrows */}
              <button
                onClick={() => setActiveIndiaIdx((prev) => (prev > 0 ? prev - 1 : indiaPackages.length - 1))}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                aria-label="Previous India adventure"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveIndiaIdx((prev) => (prev < indiaPackages.length - 1 ? prev + 1 : 0))}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                aria-label="Next India adventure"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Bottom Details Bar */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-3 text-xs text-stone-300">
                    <span className="flex items-center gap-1 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {activeIndiaPkg.durationDays}D / {activeIndiaPkg.durationNights}N
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 font-semibold">
                      <Users className="w-3.5 h-3.5 text-amber-400" />
                      {activeIndiaPkg.groupSize}
                    </span>
                    <span>•</span>
                    <span className="font-bold text-amber-300">
                      ₹{activeIndiaPkg.pricePerPerson.toLocaleString("en-IN")} / person
                    </span>
                  </div>
                  <p className="text-xs text-stone-200 font-light line-clamp-2">
                    {activeIndiaPkg.overview}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onCustomizeWithAi(activeIndiaPkg)}
                    className="px-3.5 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-all flex items-center gap-1.5 backdrop-blur-xs cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>Tweak with AI</span>
                  </button>
                  <button
                    onClick={() => onSelectPackage(activeIndiaPkg)}
                    className="px-4 py-2 rounded-xl border border-white/60 hover:bg-white hover:text-stone-900 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    View Itinerary
                  </button>
                  <button
                    onClick={() => onBookPackage(activeIndiaPkg)}
                    className="px-5 py-2 rounded-xl bg-[#967417] hover:bg-[#805e10] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
                  >
                    Book Batch
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip (matching original screenshot) */}
            <div className="p-3 bg-stone-900 border-t border-stone-800 flex items-center gap-2.5 overflow-x-auto">
              {indiaPackages.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  onClick={() => setActiveIndiaIdx(idx)}
                  className={`relative rounded-lg overflow-hidden shrink-0 transition-all cursor-pointer ${
                    activeIndiaIdx === idx
                      ? "ring-2 ring-amber-400 scale-105 opacity-100"
                      : "opacity-60 hover:opacity-90"
                  }`}
                  style={{ width: "90px", height: "55px" }}
                >
                  <img
                    src={pkg.heroImage}
                    alt={pkg.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                  <span className="absolute bottom-1 left-1 right-1 text-[8px] text-white font-bold truncate leading-tight">
                    {pkg.birdPersona || pkg.title.split(" ")[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 4. SIGNATURE SHOWCASE 2: EXPLORE THE WORLD WITH THE PANCHI FLOCK (Reference screenshot dark section) */}
      <section className="bg-[#141414] text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#c99c30] font-bold">
              BEYOND BORDERS
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-white tracking-wide font-normal">
              Explore the World with the Panchi Flock
            </h3>
          </div>

          {/* Large Landscape Slide Frame for World */}
          {activeWorldPkg && (
            <div className="relative rounded-2xl overflow-hidden bg-stone-950 shadow-2xl border border-stone-800">
              <div className="relative h-[340px] sm:h-[460px] md:h-[520px]">
                <img
                  src={activeWorldPkg.heroImage}
                  alt={activeWorldPkg.title}
                  className="w-full h-full object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/30" />

                {/* Title & Persona Overlay */}
                <div className="absolute top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-stone-900/80 border border-white/20 p-1 flex items-center justify-center">
                    <img src="/panchi-bird.png" alt="Bird" className="w-7 h-7 object-contain" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-2xl md:text-3xl font-serif font-bold text-white drop-shadow">
                      {activeWorldPkg.title}
                    </h4>
                    <p className="text-xs text-amber-300 font-medium">
                      Travel the skies of {activeWorldPkg.destination}
                    </p>
                  </div>
                </div>

                {/* Floating Carousel Arrows */}
                <button
                  onClick={() => setActiveWorldIdx((prev) => (prev > 0 ? prev - 1 : worldPackages.length - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                  aria-label="Previous international adventure"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setActiveWorldIdx((prev) => (prev < worldPackages.length - 1 ? prev + 1 : 0))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-xs transition-colors cursor-pointer"
                  aria-label="Next international adventure"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Bottom Details Bar */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 bg-gradient-to-t from-black via-black/85 to-transparent flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
                  <div className="space-y-1 max-w-xl">
                    <div className="flex items-center gap-3 text-xs text-stone-300">
                      <span className="flex items-center gap-1 font-semibold">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        {activeWorldPkg.durationDays}D / {activeWorldPkg.durationNights}N
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 font-semibold">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                        {activeWorldPkg.groupSize}
                      </span>
                      <span>•</span>
                      <span className="font-bold text-amber-300">
                        ₹{activeWorldPkg.pricePerPerson.toLocaleString("en-IN")} / person
                      </span>
                    </div>
                    <p className="text-xs text-stone-300 font-light line-clamp-2">
                      {activeWorldPkg.overview}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => onCustomizeWithAi(activeWorldPkg)}
                      className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-1.5 backdrop-blur-xs cursor-pointer border border-white/20"
                    >
                      <Sparkles className="w-3 h-3 text-amber-300" />
                      <span>Tweak with AI</span>
                    </button>
                    <button
                      onClick={() => onSelectPackage(activeWorldPkg)}
                      className="px-4 py-2 rounded-xl border border-white/60 hover:bg-white hover:text-stone-900 text-white text-xs font-bold transition-all cursor-pointer"
                    >
                      View Itinerary
                    </button>
                    <button
                      onClick={() => onBookPackage(activeWorldPkg)}
                      className="px-5 py-2 rounded-xl bg-[#c99c30] hover:bg-[#b58b26] text-stone-950 font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      Book Batch
                    </button>
                  </div>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div className="p-3 bg-stone-950 border-t border-stone-800 flex items-center gap-2.5 overflow-x-auto">
                {worldPackages.map((pkg, idx) => (
                  <button
                    key={pkg.id}
                    onClick={() => setActiveWorldIdx(idx)}
                    className={`relative rounded-lg overflow-hidden shrink-0 transition-all cursor-pointer ${
                      activeWorldIdx === idx
                        ? "ring-2 ring-amber-400 scale-105 opacity-100"
                        : "opacity-60 hover:opacity-90"
                    }`}
                    style={{ width: "90px", height: "55px" }}
                  >
                    <img
                      src={pkg.heroImage}
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30" />
                    <span className="absolute bottom-1 left-1 right-1 text-[8px] text-white font-bold truncate leading-tight">
                      {pkg.birdPersona || pkg.title.split(" ")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. THE PANCHI DIARY SECTION (Reference: Warm Ochre Band with white story cards) */}
      <section className="bg-[#967417] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="text-center space-y-1">
            <span className="text-[11px] uppercase tracking-[0.25em] text-amber-200 font-bold">
              REFLECTIONS & ESSAYS
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-white tracking-wide font-normal">
              The Panchi Diary
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PANCHI_DIARY.map((story) => (
              <div
                key={story.id}
                className="bg-white rounded-2xl overflow-hidden shadow-xl text-stone-900 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={story.image}
                      alt={story.title}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      {story.category.split("•")[1] || "Guide"}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h4 className="font-serif font-bold text-base text-stone-900 leading-snug line-clamp-2">
                      {story.title}
                    </h4>
                    <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                      {story.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-stone-100 flex items-center justify-between mt-3 text-xs">
                  <span className="text-[11px] text-stone-600 font-medium">{story.readTime}</span>
                  <button
                    onClick={() => alert(`Enjoy reading: "${story.title}"!\n\n${story.excerpt}\n\nFull essay coming up in the Panchi Journal blog.`)}
                    className="text-[11px] font-bold text-[#967417] hover:text-[#7d5e0f] uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                  >
                    <span>Continue Reading</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MEET THE PANCHI FLOCK (Reference screenshot: 4 cream team cards with bird titles) */}
      <section className="bg-[#faf7f2] py-20 px-4 sm:px-6 lg:px-8 border-b border-stone-200">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#967417] font-bold">
              THE SOUL OF THE CLUB
            </span>
            <h3 className="text-3xl sm:text-4xl font-serif text-stone-900 tracking-wide font-normal">
              Meet the Panchi Flock
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 max-w-lg mx-auto">
              The passionate wanderers, mountaineers, and storytellers curating your adventures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PANCHI_TEAM.map((member) => (
              <div
                key={member.id}
                className="bg-[#fdf3ea] rounded-2xl p-5 border border-[#edd5c0] shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
              >
                <div className="space-y-4">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-200">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <Feather className="w-3.5 h-3.5 text-[#967417]" />
                      <h4 className="font-serif font-bold text-base text-stone-900">
                        {member.birdPersona}
                      </h4>
                    </div>
                    <span className="text-[11px] font-semibold text-[#967417] uppercase tracking-wider block">
                      {member.name} • {member.role}
                    </span>
                    <p className="text-xs text-stone-700 leading-relaxed pt-1">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#edd5c0]/60 flex items-center justify-between text-[11px] text-stone-500 font-semibold">
                  <span>Panchi Lead</span>
                  <span className="text-[#967417]">★ Verified Host</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT ME / TALK TO A PANCHI (Reference screenshot: Dreamy dunes background with white floating card) */}
      <section className="relative min-h-[500px] flex items-center justify-center p-4 sm:p-8 bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop"
            alt="Panchi Travel Sands"
            className="w-full h-full object-cover object-center filter brightness-90"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Floating White Card */}
        <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl p-8 sm:p-10 shadow-2xl text-center space-y-5 border border-stone-100">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#967417] font-bold">
              GET IN TOUCH
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-stone-900">
              Talk to a Panchi
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed max-w-md mx-auto">
              Got a question, dream destination, or want to host a private trip with your flock? Share your thoughts and let&apos;s start a conversation.
            </p>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <a
              href="https://wa.me/919871234567?text=Hi%20Panchi%20Club!%20I'd%20love%20to%20know%20more%20about%20your%20upcoming%20trips."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Message on WhatsApp</span>
            </a>

            <button
              onClick={() => onBookPackage(activeIndiaPkg)}
              className="w-full py-3 px-6 rounded-full border border-stone-300 hover:bg-stone-50 text-stone-800 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              THE TRAVEL CONCIERGE
            </button>
          </div>

          <span className="text-[10px] text-stone-600 font-semibold uppercase tracking-widest block pt-2">
            PANCHI CLUB • FLY FREE
          </span>
        </div>
      </section>

      {/* 8. SUBSCRIBE & SOCIAL BAND (Reference screenshot: Mustard footer) */}
      <section className="bg-[#967417] text-white py-14 px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="max-w-md mx-auto space-y-3">
          <h4 className="text-xl sm:text-2xl font-serif tracking-wide text-white">
            Subscribe
          </h4>
          <p className="text-xs text-amber-100 font-light">
            Get 10% off your first trip and stories delivered to your inbox.
          </p>

          {isSubscribed ? (
            <div className="p-3 rounded-full bg-white/20 text-white text-xs font-bold">
              ✓ Welcome to the Flock! Check your email soon.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm mx-auto pt-1">
              <input
                type="email"
                required
                value={subscriberEmail}
                onChange={(e) => setSubscriberEmail(e.target.value)}
                placeholder="Enter address"
                className="flex-1 px-4 py-2.5 rounded-full bg-white/20 border border-amber-200/50 text-xs text-white placeholder:text-amber-200/70 focus:outline-none focus:bg-white/30"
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
      </section>
    </div>
  );
};

"use client";

import React, { useState } from "react";
import { AiGeneratedItinerary, AiTripRequest, TravelPackage } from "@/types/travel";
import { TRAVEL_PACKAGES } from "@/data/packages";
import { 
  Sparkles, 
  Send, 
  Compass, 
  Calendar, 
  Users, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Bookmark, 
  Printer, 
  RotateCcw, 
  Lightbulb, 
  ShieldAlert, 
  Sun, 
  Coffee, 
  Moon, 
  ArrowRight, 
  MessageSquare,
  Layers,
  Feather
} from "lucide-react";

interface AiViewProps {
  onSwitchToTraditional: () => void;
  onBookAiPlan: (plan: AiGeneratedItinerary) => void;
  onSaveAiPlan: (plan: AiGeneratedItinerary) => void;
  isPlanSaved: boolean;
  preloadedPrompt?: string | null;
  onSelectMatchingPackage: (pkg: TravelPackage) => void;
}

export const AiView: React.FC<AiViewProps> = ({
  onSwitchToTraditional,
  onBookAiPlan,
  onSaveAiPlan,
  isPlanSaved,
  preloadedPrompt,
  onSelectMatchingPackage,
}) => {
  // Wizard state
  const [destination, setDestination] = useState<string>("Spiti Valley, Himachal Pradesh");
  const [customDestination, setCustomDestination] = useState<string>("");
  const [durationDays, setDurationDays] = useState<number>(6);
  const [groupType, setGroupType] = useState<AiTripRequest["groupType"]>("Squad of Friends");
  const [budgetTier, setBudgetTier] = useState<AiTripRequest["budgetTier"]>("Comfort Explorer");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Mountains", "Stargazing", "Offbeat Homestays", "Photography"
  ]);
  const [pace, setPace] = useState<AiTripRequest["pace"]>("Balanced");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  // Natural language prompt state
  const [freeformPrompt, setFreeformPrompt] = useState<string>(preloadedPrompt || "");
  const [inputMode, setInputMode] = useState<"wizard" | "chat">("wizard");

  // Output generation state
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>("");
  const [generatedPlan, setGeneratedPlan] = useState<AiGeneratedItinerary | null>(null);
  const [activeDayTab, setActiveDayTab] = useState<number>(1);
  const [showAllDays, setShowAllDays] = useState<boolean>(true);

  // Interest choices
  const availableInterests = [
    "High Passes", "Quiet Homestays", "Stargazing", "Rainforests", 
    "Living Root Bridges", "Cliff Sunsets", "Desert Dunes", 
    "Local Food & Cafes", "Monasteries", "Coastal Trails"
  ];

  const quickPrompts = [
    {
      title: "Spiti Winter & Stargazing",
      prompt: "Plan a 6-day offbeat winter road trip in Spiti Valley with stargazing and monastery homestays for 3 friends with ₹35,000 budget each"
    },
    {
      title: "Meghalaya Living Roots & Waterfalls",
      prompt: "Plan a 5-day nature and adventure trip in Meghalaya living roots, crystal clear Dawki river and waterfalls under ₹25k each"
    },
    {
      title: "Varkala Cliff & Backwaters Retreat",
      prompt: "Plan a 4-day romantic slow travel retreat in Kerala backwaters and Varkala cliffs for a couple with quiet cafes and sunsets"
    },
    {
      title: "Rajasthan Forts & Thar Desert Dunes",
      prompt: "Plan a 6-day cultural desert caravan in Jodhpur & Jaisalmer with Thar dunes camping, havelis and Rajasthani cuisine"
    }
  ];

  const handleToggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const executePlanGeneration = async (reqPayload: AiTripRequest) => {
    setIsGenerating(true);
    setGeneratedPlan(null);

    setGenerationStep("Consulting Panchi flock route archives & local weather...");
    await new Promise((r) => setTimeout(r, 600));

    setGenerationStep("Matching offbeat homestays, campfires & local storytellers...");
    await new Promise((r) => setTimeout(r, 700));

    setGenerationStep("Structuring slow, authentic morning, afternoon & evening pacing...");
    await new Promise((r) => setTimeout(r, 600));

    setGenerationStep("Calculating transparent budget allocation & captain tips...");

    try {
      const response = await fetch("/api/ai-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reqPayload)
      });
      const data = await response.json();
      if (data.success && data.itinerary) {
        setGeneratedPlan(data.itinerary);
        setActiveDayTab(1);
      }
    } catch {
      // Fallback
    } finally {
      setIsGenerating(false);
      setGenerationStep("");
    }
  };

  const handleGenerateFromWizard = () => {
    const finalDest = customDestination.trim() !== "" ? customDestination : destination;
    const req: AiTripRequest = {
      destination: finalDest,
      durationDays,
      groupType,
      budgetTier,
      interests: selectedInterests,
      pace,
      specialRequests
    };
    executePlanGeneration(req);
  };

  const handleGenerateFromChat = (customText?: string) => {
    const text = customText || freeformPrompt;
    if (!text.trim()) return;

    let detectedDest = "Spiti Valley";
    const lower = text.toLowerCase();
    if (lower.includes("meghalaya") || lower.includes("shillong") || lower.includes("cherrapunji")) {
      detectedDest = "Meghalaya";
    } else if (lower.includes("kerala") || lower.includes("varkala") || lower.includes("alleppey")) {
      detectedDest = "Kerala";
    } else if (lower.includes("rajasthan") || lower.includes("jodhpur") || lower.includes("jaisalmer")) {
      detectedDest = "Rajasthan";
    } else if (lower.includes("bali") || lower.includes("ubud")) {
      detectedDest = "Bali";
    } else if (lower.includes("spiti") || lower.includes("ladakh") || lower.includes("himachal")) {
      detectedDest = "Spiti Valley";
    }

    let detectedDays = 5;
    const dayMatch = text.match(/(\d+)\s*(-|\s)?(day|days|d\b)/i);
    if (dayMatch && dayMatch[1]) {
      detectedDays = parseInt(dayMatch[1], 10);
    }

    let detectedGroup: AiTripRequest["groupType"] = "Squad of Friends";
    if (lower.includes("solo")) detectedGroup = "Solo Explorer";
    else if (lower.includes("couple") || lower.includes("romantic")) detectedGroup = "Couple / Romantic";
    else if (lower.includes("family")) detectedGroup = "Family Adventure";

    let detectedBudget: AiTripRequest["budgetTier"] = "Comfort Explorer";
    if (lower.includes("budget") || lower.includes("backpack")) {
      detectedBudget = "Backpacker / Budget";
    } else if (lower.includes("luxury") || lower.includes("boutique")) {
      detectedBudget = "Boutique & Luxury";
    }

    const req: AiTripRequest = {
      destination: detectedDest,
      durationDays: detectedDays,
      groupType: detectedGroup,
      budgetTier: detectedBudget,
      interests: ["Scenic Vistas", "Offbeat Stays", "Local Culture"],
      pace: "Balanced",
      specialRequests: text
    };

    executePlanGeneration(req);
  };

  const handleTweakPlan = (action: string) => {
    if (!generatedPlan) return;
    let newDays = generatedPlan.durationDays;
    let newBudget = budgetTier;
    const newInterests = [...selectedInterests];

    if (action === "add-day") {
      newDays = Math.min(10, newDays + 1);
    } else if (action === "budget") {
      newBudget = "Backpacker / Budget";
    } else if (action === "adventure") {
      if (!newInterests.includes("High Passes")) newInterests.push("High Passes");
    } else if (action === "cafes") {
      if (!newInterests.includes("Local Food & Cafes")) newInterests.push("Local Food & Cafes");
    }

    const req: AiTripRequest = {
      destination: generatedPlan.destination,
      durationDays: newDays,
      groupType: generatedPlan.groupType as AiTripRequest["groupType"],
      budgetTier: newBudget,
      interests: newInterests,
      pace,
      specialRequests: `Tweak applied: ${action}`
    };
    executePlanGeneration(req);
  };

  const matchingPackage = generatedPlan?.recommendedPanchiClubDeparture
    ? TRAVEL_PACKAGES.find((p) => p.id === generatedPlan.recommendedPanchiClubDeparture)
    : null;

  return (
    <div className="space-y-12 pb-24 text-stone-900 bg-[#faf7f2]">
      {/* 1. EDITORIAL AI STUDIO HEADER */}
      <section className="bg-[#faf7f2] border-b border-[#e8ded1] pt-12 pb-14 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="w-14 h-14 rounded-full bg-stone-950 border border-stone-800 p-2 shadow-xl mx-auto flex items-center justify-center">
            <img src="/panchi-bird.png" alt="Panchi Logo" className="w-9 h-9 object-contain" />
          </div>

          <span className="text-[11px] uppercase tracking-[0.25em] text-[#967417] font-bold block">
            PANCHI AI CO-PILOT • BE A PANCHI
          </span>

          <h1 className="text-4xl sm:text-5xl font-serif font-normal tracking-tight text-stone-900">
            Intelligent Travel Planning
          </h1>

          <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto leading-relaxed">
            Tell us where your wandering heart wants to go. Our travel AI designs an authentic, slow-paced itinerary with handpicked stays, real budget breakdowns, and insider tips from the Panchi flock.
          </p>

          <div className="pt-2">
            <button
              onClick={onSwitchToTraditional}
              className="px-5 py-2 rounded-full border border-stone-300 hover:bg-[#ede4d6] text-stone-700 text-xs font-serif uppercase tracking-widest transition-colors cursor-pointer"
            >
              ← Or browse verified group departures
            </button>
          </div>
        </div>
      </section>

      {/* 2. JOURNEY DESIGNER CONTAINER */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#e8ded1] shadow-xl overflow-hidden">
          {/* Top Mode Tabs */}
          <div className="flex border-b border-[#e8ded1] bg-[#f8f2e7] p-2 gap-2 text-xs font-serif tracking-widest uppercase">
            <button
              onClick={() => setInputMode("wizard")}
              className={`flex-1 py-3 px-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                inputMode === "wizard"
                  ? "bg-white text-stone-900 shadow-xs border border-[#ded2c1]"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Feather className="w-3.5 h-3.5 text-[#967417]" />
              <span>Step-by-Step Journey Designer</span>
            </button>

            <button
              onClick={() => setInputMode("chat")}
              className={`flex-1 py-3 px-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                inputMode === "chat"
                  ? "bg-white text-stone-900 shadow-xs border border-[#ded2c1]"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#967417]" />
              <span>Conversational Prompt Bar</span>
            </button>
          </div>

          {/* Wizard Interface */}
          {inputMode === "wizard" && (
            <div className="p-6 sm:p-8 space-y-6">
              {/* Destination */}
              <div className="space-y-3">
                <label className="text-xs font-serif uppercase tracking-widest text-stone-700 font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#967417]" />
                  <span>1. Destination or Region</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 text-xs">
                  {[
                    "Spiti Valley, Himachal",
                    "Meghalaya (Rainforest)",
                    "Kerala Backwaters & Varkala",
                    "Rajasthan (Jaisalmer & Dunes)",
                    "Georgia & Caucasus"
                  ].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => {
                        setDestination(d);
                        setCustomDestination("");
                      }}
                      className={`p-3 rounded-xl border text-left font-medium transition-all cursor-pointer ${
                        destination === d && !customDestination
                          ? "border-[#967417] bg-[#fbf5ec] text-[#967417] font-bold shadow-2xs"
                          : "border-stone-200 hover:border-stone-300 text-stone-700"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={customDestination}
                  onChange={(e) => setCustomDestination(e.target.value)}
                  placeholder="Or enter any destination (e.g. Ladakh, Gokarna, Vietnam, Bali)..."
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#967417]"
                />
              </div>

              {/* Duration & Pacing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-stone-100">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-serif uppercase tracking-widest text-stone-700 font-bold flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#967417]" />
                      <span>2. Duration</span>
                    </label>
                    <span className="text-xs font-bold text-[#967417]">
                      {durationDays} Days / {durationDays - 1} Nights
                    </span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={10}
                    value={durationDays}
                    onChange={(e) => setDurationDays(parseInt(e.target.value, 10))}
                    className="w-full accent-[#967417] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-stone-500">
                    <span>3 Days (Weekend)</span>
                    <span>5-6 Days (Ideal)</span>
                    <span>10 Days (Extended)</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-serif uppercase tracking-widest text-stone-700 font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#967417]" />
                    <span>Travel Pacing</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {(["Relaxed & Slow", "Balanced", "Action-Packed"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPace(p)}
                        className={`p-2.5 rounded-xl border font-medium transition-all cursor-pointer ${
                          pace === p
                            ? "border-[#967417] bg-[#fbf5ec] text-[#967417] font-bold"
                            : "border-stone-200 text-stone-600 hover:border-stone-300"
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Squad & Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-stone-100">
                <div className="space-y-2">
                  <label className="text-xs font-serif uppercase tracking-widest text-stone-700 font-bold flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#967417]" />
                    <span>3. Squad Type</span>
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {(["Solo Explorer", "Couple / Romantic", "Squad of Friends", "Family Adventure"] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGroupType(g)}
                        className={`p-2.5 rounded-xl border font-medium transition-all cursor-pointer text-left ${
                          groupType === g
                            ? "border-[#967417] bg-[#fbf5ec] text-[#967417] font-bold"
                            : "border-stone-200 text-stone-600 hover:border-stone-300"
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-serif uppercase tracking-widest text-stone-700 font-bold flex items-center gap-1.5">
                    <Feather className="w-3.5 h-3.5 text-[#967417]" />
                    <span>4. Budget Tier</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {[
                      { tier: "Backpacker / Budget", desc: "Homestays" },
                      { tier: "Comfort Explorer", desc: "Boutique lodges" },
                      { tier: "Boutique & Luxury", desc: "Glamping" }
                    ].map((b) => (
                      <button
                        key={b.tier}
                        type="button"
                        onClick={() => setBudgetTier(b.tier as AiTripRequest["budgetTier"])}
                        className={`p-2 rounded-xl border font-medium transition-all cursor-pointer text-left ${
                          budgetTier === b.tier
                            ? "border-[#967417] bg-[#fbf5ec] text-[#967417] font-bold"
                            : "border-stone-200 text-stone-600 hover:border-stone-300"
                        }`}
                      >
                        <span className="block font-bold text-[11px]">{b.tier.split("/")[0]}</span>
                        <span className="text-[10px] text-stone-500">{b.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <label className="text-xs font-serif uppercase tracking-widest text-stone-700 font-bold">
                  5. Travel Style & Experiences
                </label>
                <div className="flex flex-wrap gap-2 text-xs">
                  {availableInterests.map((interest) => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => handleToggleInterest(interest)}
                        className={`px-3 py-1.5 rounded-full font-medium transition-all cursor-pointer ${
                          isSelected
                            ? "bg-[#967417] text-white shadow-2xs"
                            : "bg-[#f5ecde] hover:bg-[#ede0ce] text-stone-800"
                        }`}
                      >
                        {interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleGenerateFromWizard}
                  className="w-full py-3.5 rounded-full bg-[#967417] hover:bg-[#805e10] text-white font-serif tracking-widest uppercase text-xs font-bold shadow-lg transition-all cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-200" />
                  <span>Generate Personalized Travel Itinerary</span>
                </button>
              </div>
            </div>
          )}

          {/* Conversational Prompt Interface */}
          {inputMode === "chat" && (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-serif uppercase tracking-widest text-stone-700 font-bold">
                  Describe Your Dream Trip
                </label>
                <div className="relative">
                  <textarea
                    rows={4}
                    value={freeformPrompt}
                    onChange={(e) => setFreeformPrompt(e.target.value)}
                    placeholder="e.g. Plan a 6-day offbeat winter journey in Spiti Valley for 3 friends with monastery stays, stargazing, and ₹35,000 budget each..."
                    className="w-full p-4 rounded-2xl border border-stone-300 text-xs sm:text-sm font-medium focus:outline-none focus:ring-1 focus:ring-[#967417]"
                  />
                  <button
                    disabled={isGenerating || !freeformPrompt.trim()}
                    onClick={() => handleGenerateFromChat()}
                    className="absolute bottom-3.5 right-3.5 px-5 py-2 rounded-full bg-[#967417] hover:bg-[#805e10] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md transition-all cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Plan Trip</span>
                  </button>
                </div>
              </div>

              {/* Inspiring Presets */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <span className="text-[11px] font-serif uppercase tracking-widest text-stone-500 font-bold">
                  Or pick an inspiring prompt:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {quickPrompts.map((qp, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setFreeformPrompt(qp.prompt);
                        handleGenerateFromChat(qp.prompt);
                      }}
                      className="p-3.5 rounded-xl border border-[#ded2c1] bg-[#faf7f2] hover:bg-[#f5ecde] transition-all cursor-pointer text-left space-y-1"
                    >
                      <h4 className="text-xs font-serif font-bold text-stone-900">
                        {qp.title}
                      </h4>
                      <p className="text-[11px] text-stone-600 line-clamp-2">
                        {qp.prompt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. GENERATING LOADING INDICATOR */}
      {isGenerating && (
        <section className="max-w-md mx-auto px-4 text-center py-16 space-y-4">
          <div className="w-16 h-16 rounded-full bg-stone-950 border border-stone-800 p-2.5 mx-auto flex items-center justify-center animate-bounce shadow-xl">
            <img src="/panchi-bird.png" alt="Panchi AI" className="w-10 h-10 object-contain" />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-stone-900">
              Panchi AI is crafting your journey...
            </h3>
            <p className="text-xs text-[#967417] font-semibold bg-[#f5ecde] px-4 py-1.5 rounded-full inline-block">
              {generationStep}
            </p>
          </div>
        </section>
      )}

      {/* 4. GENERATED ITINERARY DASHBOARD (EDITORIAL STYLE) */}
      {generatedPlan && !isGenerating && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl border border-[#ded2c1] shadow-xl overflow-hidden">
            {/* Header Band */}
            <div className="bg-[#967417] text-white p-6 sm:p-8 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200/40 pb-3">
                <span className="text-xs uppercase tracking-widest font-serif text-amber-200 font-bold">
                  ★ {generatedPlan.matchScore}% Match • {generatedPlan.groupType}
                </span>
                <span className="text-xs text-amber-100 font-medium">
                  {generatedPlan.durationDays} Days / {generatedPlan.durationDays - 1} Nights
                </span>
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-serif text-white">
                  {generatedPlan.tripTitle}
                </h2>
                <p className="text-xs sm:text-sm text-amber-100/90 font-light leading-relaxed">
                  {generatedPlan.vibeSummary}
                </p>
              </div>

              <div className="pt-2 flex items-baseline gap-2">
                <span className="text-xs uppercase tracking-wider text-amber-200">
                  Estimated Total:
                </span>
                <span className="text-2xl font-bold font-serif text-white">
                  ₹{generatedPlan.estimatedBudget.totalPerPerson.toLocaleString("en-IN")}
                </span>
                <span className="text-xs text-amber-200">/ person</span>
              </div>
            </div>

            {/* Weather & Seasonality Advisory */}
            <div className="bg-[#faf5ec] border-b border-[#e8ded1] p-4 px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-700">
              <div className="flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-[#967417]" />
                <span><strong>Best Season:</strong> {generatedPlan.bestTimeToTravel}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5 text-[#967417]" />
                <span><strong>Advisory:</strong> {generatedPlan.weatherAdvisory}</span>
              </div>
            </div>

            {/* Transparent Budget Allocation */}
            <div className="p-6 border-b border-[#ded2c1] space-y-3">
              <span className="text-[11px] font-serif uppercase tracking-widest text-[#967417] font-bold block">
                Estimated Budget Allocation Per Explorer
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-[#faf7f2] border border-[#e8ded1]">
                  <span className="text-stone-500 block text-[10px]">Stays & Camps</span>
                  <span className="font-bold text-stone-900">
                    ₹{generatedPlan.estimatedBudget.breakdown.stays.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#faf7f2] border border-[#e8ded1]">
                  <span className="text-stone-500 block text-[10px]">Local Transit</span>
                  <span className="font-bold text-stone-900">
                    ₹{generatedPlan.estimatedBudget.breakdown.transit.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#faf7f2] border border-[#e8ded1]">
                  <span className="text-stone-500 block text-[10px]">Food & Meals</span>
                  <span className="font-bold text-stone-900">
                    ₹{generatedPlan.estimatedBudget.breakdown.foodAndDrinks.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#faf7f2] border border-[#e8ded1]">
                  <span className="text-stone-500 block text-[10px]">Permits & Activities</span>
                  <span className="font-bold text-stone-900">
                    ₹{generatedPlan.estimatedBudget.breakdown.activitiesAndPermits.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#faf7f2] border border-[#e8ded1]">
                  <span className="text-stone-500 block text-[10px]">Contingency Cushion</span>
                  <span className="font-bold text-stone-900">
                    ₹{generatedPlan.estimatedBudget.breakdown.contingency.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Day-by-Day Schedule */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#ded2c1] pb-3">
                <h3 className="text-lg font-serif font-bold text-stone-900">
                  Day-by-Day Journey Schedule
                </h3>
                <button
                  onClick={() => setShowAllDays(!showAllDays)}
                  className="text-xs text-[#967417] font-serif uppercase tracking-wider font-bold cursor-pointer"
                >
                  {showAllDays ? "Single Day View" : "Full Itinerary Stack"}
                </button>
              </div>

              {!showAllDays && (
                <div className="flex overflow-x-auto gap-2 pb-1">
                  {generatedPlan.days.map((d) => (
                    <button
                      key={d.day}
                      onClick={() => setActiveDayTab(d.day)}
                      className={`px-4 py-1.5 rounded-full text-xs font-serif uppercase font-bold shrink-0 transition-all cursor-pointer ${
                        activeDayTab === d.day
                          ? "bg-[#967417] text-white"
                          : "bg-[#faf7f2] text-stone-700 hover:bg-[#ede4d6]"
                      }`}
                    >
                      Day {d.day}
                    </button>
                  ))}
                </div>
              )}

              <div className="space-y-4">
                {generatedPlan.days
                  .filter((d) => showAllDays || d.day === activeDayTab)
                  .map((day) => (
                    <div
                      key={day.day}
                      className="border border-[#ded2c1] rounded-2xl p-5 bg-[#faf7f2] space-y-3.5 text-xs"
                    >
                      <div className="flex items-center justify-between border-b border-[#ded2c1]/60 pb-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="w-7 h-7 rounded-full bg-[#967417] text-white font-serif font-bold text-xs flex items-center justify-center">
                            {day.day}
                          </span>
                          <h4 className="font-serif font-bold text-sm text-stone-900">
                            {day.title}
                          </h4>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3 rounded-xl bg-white border border-[#e8ded1] space-y-1">
                          <span className="text-[10px] uppercase font-bold text-[#967417] block flex items-center gap-1">
                            <Sun className="w-3 h-3" /> Morning ({day.morning.time})
                          </span>
                          <p className="text-stone-700 leading-relaxed font-light">
                            {day.morning.plan}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-white border border-[#e8ded1] space-y-1">
                          <span className="text-[10px] uppercase font-bold text-amber-700 block flex items-center gap-1">
                            <Coffee className="w-3 h-3" /> Afternoon ({day.afternoon.time})
                          </span>
                          <p className="text-stone-700 leading-relaxed font-light">
                            {day.afternoon.plan}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-white border border-[#e8ded1] space-y-1">
                          <span className="text-[10px] uppercase font-bold text-stone-700 block flex items-center gap-1">
                            <Moon className="w-3 h-3" /> Evening ({day.evening.time})
                          </span>
                          <p className="text-stone-700 leading-relaxed font-light">
                            {day.evening.plan}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-stone-600">
                        <div><strong>Stay:</strong> {day.recommendedStay}</div>
                        <div><strong>Food Gem:</strong> {day.foodRecommendation}</div>
                      </div>

                      {day.insiderSecret && (
                        <div className="p-2.5 rounded-xl bg-[#f5ecde] text-[#805e10] flex items-start gap-1.5">
                          <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span><strong>Flock Secret:</strong> {day.insiderSecret}</span>
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            {/* Checklist */}
            <div className="p-6 bg-[#faf5ec] border-t border-[#ded2c1] space-y-2 text-xs">
              <span className="font-serif uppercase tracking-widest text-[#967417] font-bold block">
                Essential Packing Advice
              </span>
              <div className="flex flex-wrap gap-1.5">
                {generatedPlan.packingChecklist.map((item, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-full bg-white border border-[#ded2c1] text-stone-700 text-[11px]">
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Matching Club Departure Bridge */}
            {matchingPackage && (
              <div className="p-6 bg-[#967417]/10 border-t border-[#ded2c1] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-0.5 text-center sm:text-left">
                  <span className="text-[10px] font-serif uppercase tracking-widest text-[#967417] font-bold block">
                    Verified Club Departure Available
                  </span>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">
                    {matchingPackage.title}
                  </h4>
                  <p className="text-xs text-stone-600">
                    We organize fixed group departures for this exact route with verified companions.
                  </p>
                </div>
                <button
                  onClick={() => onSelectMatchingPackage(matchingPackage)}
                  className="px-5 py-2.5 rounded-full bg-stone-950 hover:bg-black text-white text-xs font-bold uppercase tracking-wider shrink-0 cursor-pointer"
                >
                  View in Traditional UI
                </button>
              </div>
            )}

            {/* Bottom Actions */}
            <div className="p-6 bg-[#f8f2e7] border-t border-[#ded2c1] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onSaveAiPlan(generatedPlan)}
                  className="px-4 py-2.5 rounded-full border border-stone-300 bg-white hover:bg-[#ede4d6] text-stone-800 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>{isPlanSaved ? "Saved!" : "Save Plan"}</span>
                </button>
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-full border border-stone-300 bg-white hover:bg-[#ede4d6] text-stone-800 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Plan</span>
                </button>
              </div>

              <button
                onClick={() => onBookAiPlan(generatedPlan)}
                className="px-6 py-2.5 rounded-full bg-[#967417] hover:bg-[#805e10] text-white text-xs font-serif uppercase tracking-widest font-bold shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Talk to a Panchi to Book This</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Refine Chips */}
            <div className="p-3.5 px-6 bg-[#faf7f2] border-t border-[#ded2c1] flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-stone-600 text-[11px] uppercase tracking-wider">
                Refine:
              </span>
              <button
                onClick={() => handleTweakPlan("add-day")}
                className="px-3 py-1 rounded-full bg-white border border-[#ded2c1] hover:border-[#967417] text-stone-700 text-[11px] cursor-pointer"
              >
                + Add 1 Day
              </button>
              <button
                onClick={() => handleTweakPlan("budget")}
                className="px-3 py-1 rounded-full bg-white border border-[#ded2c1] hover:border-[#967417] text-stone-700 text-[11px] cursor-pointer"
              >
                Lower Budget
              </button>
              <button
                onClick={() => handleTweakPlan("adventure")}
                className="px-3 py-1 rounded-full bg-white border border-[#ded2c1] hover:border-[#967417] text-stone-700 text-[11px] cursor-pointer"
              >
                More Passes & Hikes
              </button>
              <button
                onClick={() => handleTweakPlan("cafes")}
                className="px-3 py-1 rounded-full bg-white border border-[#ded2c1] hover:border-[#967417] text-stone-700 text-[11px] cursor-pointer"
              >
                Cozy Cafes
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

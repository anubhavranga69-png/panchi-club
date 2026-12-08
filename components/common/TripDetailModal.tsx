"use client";

import React, { useState } from "react";
import { TravelPackage } from "@/types/travel";
import { 
  X, 
  MapPin, 
  Clock, 
  Users, 
  Sparkles, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  Bookmark, 
  Share2, 
  ShieldCheck, 
  Calendar,
  AlertCircle,
  Lightbulb,
  ArrowRight
} from "lucide-react";

interface TripDetailModalProps {
  packageData: TravelPackage | null;
  isOpen: boolean;
  onClose: () => void;
  onBookNow: (pkg: TravelPackage, batchDate?: string) => void;
  onCustomizeWithAi: (pkg: TravelPackage) => void;
  isSaved: boolean;
  onToggleSave: (pkg: TravelPackage) => void;
}

export const TripDetailModal: React.FC<TripDetailModalProps> = ({
  packageData,
  isOpen,
  onClose,
  onBookNow,
  onCustomizeWithAi,
  isSaved,
  onToggleSave,
}) => {
  const [activeTab, setActiveTab] = useState<"itinerary" | "inclusions" | "batches">("itinerary");
  const [expandedDays, setExpandedDays] = useState<number[]>([1, 2]); // Expand first 2 days by default
  const [selectedBatch, setSelectedBatch] = useState<string>("");

  if (!isOpen || !packageData) return null;

  const toggleDay = (dayNum: number) => {
    if (expandedDays.includes(dayNum)) {
      setExpandedDays(expandedDays.filter((d) => d !== dayNum));
    } else {
      setExpandedDays([...expandedDays, dayNum]);
    }
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      alert("Trip link copied to clipboard!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/80 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-4 sm:my-8 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Close & Actions Bar */}
        <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
          <button
            onClick={() => onToggleSave(packageData)}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all cursor-pointer ${
              isSaved 
                ? "bg-amber-500 text-white shadow-md" 
                : "bg-white/80 hover:bg-white text-stone-700 shadow-sm"
            }`}
            aria-label="Save trip"
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>
          <button
            onClick={handleCopyLink}
            className="p-2.5 rounded-full bg-white/80 hover:bg-white text-stone-700 backdrop-blur-md transition-all shadow-sm cursor-pointer"
            aria-label="Share trip"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-stone-900/80 hover:bg-stone-900 text-white backdrop-blur-md transition-all shadow-sm cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hero Image Section */}
        <div className="relative h-64 sm:h-80 shrink-0">
          <img
            src={packageData.heroImage}
            alt={packageData.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-stone-950 uppercase tracking-wider">
                {packageData.region}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/20 backdrop-blur-md text-white">
                {packageData.difficulty}
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/20 backdrop-blur-md text-white">
                ⭐ {packageData.rating} ({packageData.reviewCount} reviews)
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white max-w-2xl">
              {packageData.title}
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-xl">
              {packageData.tagline}
            </p>
          </div>
        </div>

        {/* Quick Facts Bar */}
        <div className="bg-stone-50 border-y border-stone-200 px-6 py-3.5 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-stone-700">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>{packageData.durationDays} Days / {packageData.durationNights} Nights</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-stone-700">
            <Users className="w-4 h-4 text-amber-600" />
            <span>{packageData.groupSize}</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-stone-700">
            <MapPin className="w-4 h-4 text-amber-600" />
            <span>{packageData.destination}</span>
          </div>
          <div className="flex items-center gap-2 font-bold text-stone-900 ml-auto">
            <span className="text-stone-400 text-xs line-through">
              ₹{packageData.originalPrice?.toLocaleString("en-IN")}
            </span>
            <span className="text-lg text-amber-600">
              ₹{packageData.pricePerPerson.toLocaleString("en-IN")}
            </span>
            <span className="text-[10px] text-stone-500 font-normal">/ person</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-200 px-6 bg-white shrink-0">
          <button
            onClick={() => setActiveTab("itinerary")}
            className={`py-3 px-4 text-xs font-serif uppercase tracking-wider font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === "itinerary"
                ? "border-[#967417] text-[#967417]"
                : "border-transparent text-stone-500 hover:text-stone-900"
            }`}
          >
            Day-by-Day Itinerary ({packageData.itinerary.length} Days)
          </button>
          <button
            onClick={() => setActiveTab("inclusions")}
            className={`py-3 px-4 text-xs font-serif uppercase tracking-wider font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === "inclusions"
                ? "border-[#967417] text-[#967417]"
                : "border-transparent text-stone-500 hover:text-stone-900"
            }`}
          >
            Inclusions & Exclusions
          </button>
          <button
            onClick={() => setActiveTab("batches")}
            className={`py-3 px-4 text-xs font-serif uppercase tracking-wider font-bold border-b-2 transition-colors cursor-pointer ${
              activeTab === "batches"
                ? "border-[#967417] text-[#967417]"
                : "border-transparent text-stone-500 hover:text-stone-900"
            }`}
          >
            Batches & Dates ({packageData.upcomingBatches.length})
          </button>
        </div>

        {/* Scrollable Tab Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeTab === "itinerary" && (
            <div className="space-y-6">
              {/* Overview & Key Highlights */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                  Trip Overview
                </h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {packageData.overview}
                </p>

                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60 mt-3">
                  <h5 className="text-xs font-bold text-amber-950 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Signature Panchi Club Highlights</span>
                  </h5>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-amber-900">
                    {packageData.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Day-by-Day Accordion */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                    Detailed Itinerary
                  </h4>
                  <button
                    onClick={() => {
                      if (expandedDays.length === packageData.itinerary.length) {
                        setExpandedDays([]);
                      } else {
                        setExpandedDays(packageData.itinerary.map((d) => d.day));
                      }
                    }}
                    className="text-xs font-bold text-amber-600 hover:text-amber-700 cursor-pointer"
                  >
                    {expandedDays.length === packageData.itinerary.length ? "Collapse All" : "Expand All"}
                  </button>
                </div>

                <div className="space-y-2.5">
                  {packageData.itinerary.map((day) => {
                    const isExpanded = expandedDays.includes(day.day);
                    return (
                      <div
                        key={day.day}
                        className="border border-stone-200 rounded-2xl overflow-hidden transition-all duration-200"
                      >
                        <button
                          onClick={() => toggleDay(day.day)}
                          className="w-full p-4 text-left flex items-center justify-between bg-stone-50/50 hover:bg-stone-50 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-bold text-xs flex items-center justify-center shrink-0">
                              D{day.day}
                            </span>
                            <div>
                              <h5 className="text-xs sm:text-sm font-bold text-stone-900">
                                {day.title}
                              </h5>
                              <span className="text-[11px] text-stone-500 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-stone-400" />
                                {day.location}
                              </span>
                            </div>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-stone-400" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-stone-400" />
                          )}
                        </button>

                        {isExpanded && (
                          <div className="p-4 pt-2 border-t border-stone-100 space-y-3 bg-white text-xs">
                            <div className="space-y-1.5 pl-2">
                              {day.activities.map((act, actIdx) => (
                                <div key={actIdx} className="flex items-start gap-2 text-stone-700">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                                  <span>{act}</span>
                                </div>
                              ))}
                            </div>

                            {/* Details meta */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-stone-100 text-[11px]">
                              <div className="p-2 rounded-xl bg-stone-50 text-stone-600">
                                <span className="font-bold text-stone-900 block">Stay Type</span>
                                {day.stayType}
                              </div>
                              <div className="p-2 rounded-xl bg-stone-50 text-stone-600">
                                <span className="font-bold text-stone-900 block">Meals Included</span>
                                {day.mealsIncluded.join(", ") || "Self-arranged"}
                              </div>
                            </div>

                            {day.insiderTip && (
                              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-900 flex items-start gap-2 border border-emerald-100">
                                <Lightbulb className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                  <span className="font-bold block text-[11px]">Panchi Captain&apos;s Tip:</span>
                                  <span className="text-[11px]">{day.insiderTip}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "inclusions" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Inclusions */}
                <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/60 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span>What&apos;s Included</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-emerald-950">
                    {packageData.inclusions.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exclusions */}
                <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-stone-400" />
                    <span>What&apos;s Excluded</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-stone-600">
                    {packageData.exclusions.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-stone-400 mt-1.5 shrink-0" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Logistics & Fitness info */}
              <div className="p-4 rounded-2xl bg-stone-100/70 border border-stone-200 text-xs space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-amber-600" />
                  <span className="font-bold text-stone-900">Meeting Point:</span>
                  <span className="text-stone-700">{packageData.meetingPoint}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="font-bold text-stone-900">Fitness / Activity:</span>
                  <span className="text-stone-700">{packageData.fitnessLevel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span className="font-bold text-stone-900">Best Season:</span>
                  <span className="text-stone-700">{packageData.bestTimeToVisit}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "batches" && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900">
                Upcoming Group Departures
              </h4>
              <p className="text-xs text-stone-600">
                All Panchi Club departures are curated with maximum 10-14 travelers to ensure personal bonding, zero commercial rush, and authentic local experiences.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {packageData.upcomingBatches.map((b, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedBatch(b.startDate)}
                    className={`p-4 rounded-2xl border text-xs cursor-pointer transition-all ${
                      selectedBatch === b.startDate
                        ? "border-amber-500 bg-amber-50/50 shadow-sm"
                        : "border-stone-200 bg-white hover:border-stone-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold text-sm text-stone-900">
                        {b.startDate} - {b.endDate}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        b.status === "Almost Full"
                          ? "bg-rose-100 text-rose-700"
                          : b.status === "Filling Fast"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {b.spotsRemaining} spots left
                      </span>
                    </div>
                    <div className="text-[11px] text-stone-500 flex items-center justify-between">
                      <span>Status: {b.status}</span>
                      <span className="font-bold text-stone-800">
                        ₹{packageData.pricePerPerson.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="bg-[#faf7f2] border-t border-[#ded2c1] p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          {/* Bridge button to AI Planner */}
          <button
            onClick={() => onCustomizeWithAi(packageData)}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full border border-[#ded2c1] bg-white hover:bg-[#f5ecde] text-[#967417] text-xs font-serif uppercase tracking-wider font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#967417]" />
            <span>Customize with AI Co-Pilot</span>
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={() => onBookNow(packageData, selectedBatch || packageData.upcomingBatches[0]?.startDate)}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#967417] hover:bg-[#805e10] text-white text-xs font-serif uppercase tracking-widest font-bold shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Talk to a Panchi to Reserve</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

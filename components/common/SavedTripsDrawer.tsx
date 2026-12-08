"use client";

import React from "react";
import { TravelPackage, AiGeneratedItinerary } from "@/types/travel";
import { X, Trash2, Calendar, MapPin, Sparkles, Compass, ArrowRight } from "lucide-react";

interface SavedTripsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedPackages: TravelPackage[];
  savedAiPlans: AiGeneratedItinerary[];
  onRemovePackage: (id: string) => void;
  onRemoveAiPlan: (id: string) => void;
  onSelectPackage: (pkg: TravelPackage) => void;
  onSelectAiPlan: (plan: AiGeneratedItinerary) => void;
}

export const SavedTripsDrawer: React.FC<SavedTripsDrawerProps> = ({
  isOpen,
  onClose,
  savedPackages,
  savedAiPlans,
  onRemovePackage,
  onRemoveAiPlan,
  onSelectPackage,
  onSelectAiPlan,
}) => {
  if (!isOpen) return null;

  const totalCount = savedPackages.length + savedAiPlans.length;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-xs flex justify-end">
      <div 
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-stone-200 animate-in slide-in-from-right duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div>
            <h3 className="font-bold text-base text-stone-900">
              Saved Trips & Plans
            </h3>
            <p className="text-xs text-stone-500">
              {totalCount} item{totalCount === 1 ? "" : "s"} bookmarked in your session
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
            aria-label="Close saved trips drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {totalCount === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
                <Compass className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-stone-700">No saved trips yet</p>
              <p className="text-xs text-stone-400 max-w-xs mx-auto">
                Explore our verified club packages or generate personalized itineraries with the AI Planner and save them here!
              </p>
            </div>
          ) : (
            <>
              {/* Saved Packages */}
              {savedPackages.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-serif uppercase tracking-widest text-[#967417] font-bold">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Flock Expeditions ({savedPackages.length})</span>
                  </div>
                  <div className="space-y-2.5">
                    {savedPackages.map((pkg) => (
                      <div
                        key={pkg.id}
                        className="p-3 rounded-2xl border border-stone-200 bg-stone-50/50 hover:bg-stone-50 transition-colors flex gap-3 group relative"
                      >
                        <img
                          src={pkg.heroImage}
                          alt={pkg.title}
                          className="w-16 h-16 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 
                            onClick={() => {
                              onSelectPackage(pkg);
                              onClose();
                            }}
                            className="text-xs font-bold text-stone-900 truncate hover:text-[#967417] cursor-pointer"
                          >
                            {pkg.title}
                          </h4>
                          <span className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-stone-400" />
                            {pkg.destination}
                          </span>
                          <div className="flex items-center justify-between mt-2 text-[11px]">
                            <span className="font-bold text-[#967417]">
                              ₹{pkg.pricePerPerson.toLocaleString("en-IN")}
                            </span>
                            <button
                              onClick={() => {
                                onSelectPackage(pkg);
                                onClose();
                              }}
                              className="text-[10px] font-bold text-stone-700 hover:text-stone-900 flex items-center gap-0.5 cursor-pointer"
                            >
                              <span>View</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemovePackage(pkg.id)}
                          className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer self-start"
                          aria-label={`Remove ${pkg.title} from saved trips`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Saved AI Itineraries */}
              {savedAiPlans.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Generated Plans ({savedAiPlans.length})</span>
                  </div>
                  <div className="space-y-2.5">
                    {savedAiPlans.map((plan) => (
                      <div
                        key={plan.id}
                        className="p-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50 transition-colors flex gap-3 group relative"
                      >
                        <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 
                            onClick={() => {
                              onSelectAiPlan(plan);
                              onClose();
                            }}
                            className="text-xs font-bold text-stone-900 truncate hover:text-emerald-700 cursor-pointer"
                          >
                            {plan.tripTitle}
                          </h4>
                          <span className="text-[11px] text-stone-500 flex items-center gap-1 mt-0.5">
                            <Calendar className="w-3 h-3 text-stone-400" />
                            {plan.durationDays} Days • {plan.groupType}
                          </span>
                          <div className="flex items-center justify-between mt-2 text-[11px]">
                            <span className="font-bold text-emerald-700">
                              Est. ₹{plan.estimatedBudget.totalPerPerson.toLocaleString("en-IN")}
                            </span>
                            <button
                              onClick={() => {
                                onSelectAiPlan(plan);
                                onClose();
                              }}
                              className="text-[10px] font-bold text-emerald-900 hover:text-emerald-950 flex items-center gap-0.5 cursor-pointer"
                            >
                              <span>Open Plan</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <button
                          onClick={() => onRemoveAiPlan(plan.id)}
                          className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer self-start"
                          aria-label={`Remove ${plan.tripTitle} from saved trips`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

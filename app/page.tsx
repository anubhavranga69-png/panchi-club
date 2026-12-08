"use client";

import React, { useState, useEffect } from "react";
import { TravelMode, TravelPackage, AiGeneratedItinerary } from "@/types/travel";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { TraditionalView } from "@/components/traditional/TraditionalView";
import { AiView } from "@/components/ai/AiView";
import { TripDetailModal } from "@/components/common/TripDetailModal";
import { BookingModal } from "@/components/common/BookingModal";
import { SavedTripsDrawer } from "@/components/common/SavedTripsDrawer";
import { FloatingModePill } from "@/components/common/FloatingModePill";
import { TRAVEL_PACKAGES } from "@/data/packages";

export default function HomePage() {
  const [currentMode, setCurrentMode] = useState<TravelMode>("traditional");
  
  // Modals & drawers state
  const [detailPackage, setDetailPackage] = useState<TravelPackage | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const [bookingPackage, setBookingPackage] = useState<TravelPackage | null>(null);
  const [bookingAiPlan, setBookingAiPlan] = useState<AiGeneratedItinerary | null>(null);
  const [preselectedBatch, setPreselectedBatch] = useState<string>("");
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);

  // Saved items (in memory & localStorage)
  const [savedPackageIds, setSavedPackageIds] = useState<string[]>([]);
  const [savedAiPlans, setSavedAiPlans] = useState<AiGeneratedItinerary[]>([]);

  // AI prompt bridge
  const [aiPrefilledPrompt, setAiPrefilledPrompt] = useState<string | null>(null);

  // Load saved items from localStorage on mount
  useEffect(() => {
    try {
      const storedPackages = localStorage.getItem("panchi_saved_packages");
      if (storedPackages) {
        setSavedPackageIds(JSON.parse(storedPackages));
      }
      const storedAiPlans = localStorage.getItem("panchi_saved_ai_plans");
      if (storedAiPlans) {
        setSavedAiPlans(JSON.parse(storedAiPlans));
      }
      // Check query param e.g. ?mode=ai
      if (typeof window !== "undefined") {
        const urlParams = new URLSearchParams(window.location.search);
        const modeParam = urlParams.get("mode");
        if (modeParam === "ai" || modeParam === "traditional") {
          setCurrentMode(modeParam as TravelMode);
        }
      }
    } catch {
      // LocalStorage access fallback
    }
  }, []);

  // Update mode with smooth scroll to top if needed
  const handleModeChange = (newMode: TravelMode) => {
    setCurrentMode(newMode);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Toggle saving a traditional package
  const handleToggleSavePackage = (pkg: TravelPackage) => {
    let updated: string[];
    if (savedPackageIds.includes(pkg.id)) {
      updated = savedPackageIds.filter((id) => id !== pkg.id);
    } else {
      updated = [...savedPackageIds, pkg.id];
    }
    setSavedPackageIds(updated);
    try {
      localStorage.setItem("panchi_saved_packages", JSON.stringify(updated));
    } catch {
      // Fallback
    }
  };

  // Save an AI generated plan
  const handleSaveAiPlan = (plan: AiGeneratedItinerary) => {
    const exists = savedAiPlans.some((p) => p.id === plan.id);
    let updated: AiGeneratedItinerary[];
    if (exists) {
      updated = savedAiPlans.filter((p) => p.id !== plan.id);
    } else {
      updated = [plan, ...savedAiPlans];
    }
    setSavedAiPlans(updated);
    try {
      localStorage.setItem("panchi_saved_ai_plans", JSON.stringify(updated));
    } catch {
      // Fallback
    }
  };

  // Bridge from Traditional Package to AI Mode
  const handleCustomizePackageWithAi = (pkg: TravelPackage) => {
    setIsDetailOpen(false);
    const promptText = `Plan a custom ${pkg.durationDays}-day trip inspired by ${pkg.title} in ${pkg.destination} with similar high altitude/coastal highlights but tailored for a private group with flexible dates.`;
    setAiPrefilledPrompt(promptText);
    setCurrentMode("ai");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Bridge from AI mode to matching Traditional Package
  const handleSelectMatchingPackage = (pkg: TravelPackage) => {
    setCurrentMode("traditional");
    setDetailPackage(pkg);
    setIsDetailOpen(true);
  };

  // Open booking modal for package
  const handleBookPackage = (pkg: TravelPackage, batchDate?: string) => {
    setBookingPackage(pkg);
    setBookingAiPlan(null);
    setPreselectedBatch(batchDate || pkg.upcomingBatches[0]?.startDate || "");
    setIsBookingOpen(true);
  };

  // Open booking modal for AI plan
  const handleBookAiPlan = (plan: AiGeneratedItinerary) => {
    setBookingPackage(null);
    setBookingAiPlan(plan);
    setPreselectedBatch("Flexible / Soon");
    setIsBookingOpen(true);
  };

  // Generic Enquiry
  const handleOpenGeneralEnquiry = () => {
    setBookingPackage(null);
    setBookingAiPlan(null);
    setPreselectedBatch("Flexible");
    setIsBookingOpen(true);
  };

  // Look up full package objects for saved list
  const fullSavedPackages = TRAVEL_PACKAGES.filter((p) => savedPackageIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-900 font-sans selection:bg-amber-500 selection:text-white">
      {/* Global Header */}
      <Header
        currentMode={currentMode}
        onModeChange={handleModeChange}
        savedTripsCount={savedPackageIds.length + savedAiPlans.length}
        onOpenSavedTrips={() => setIsSavedDrawerOpen(true)}
        onOpenEnquiry={handleOpenGeneralEnquiry}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentMode === "traditional" ? (
          <TraditionalView
            onSelectPackage={(pkg) => {
              setDetailPackage(pkg);
              setIsDetailOpen(true);
            }}
            onBookPackage={handleBookPackage}
            onCustomizeWithAi={handleCustomizePackageWithAi}
            onSwitchToAi={() => handleModeChange("ai")}
            savedPackageIds={savedPackageIds}
            onToggleSave={handleToggleSavePackage}
          />
        ) : (
          <AiView
            onSwitchToTraditional={() => handleModeChange("traditional")}
            onBookAiPlan={handleBookAiPlan}
            onSaveAiPlan={handleSaveAiPlan}
            isPlanSaved={false}
            preloadedPrompt={aiPrefilledPrompt}
            onSelectMatchingPackage={handleSelectMatchingPackage}
          />
        )}
      </main>

      {/* Floating Experience Switcher Pill */}
      <FloatingModePill
        currentMode={currentMode}
        onModeChange={handleModeChange}
      />

      {/* Package Detail Modal */}
      <TripDetailModal
        packageData={detailPackage}
        isOpen={isDetailOpen}
        onClose={() => {
          setIsDetailOpen(false);
          setDetailPackage(null);
        }}
        onBookNow={handleBookPackage}
        onCustomizeWithAi={handleCustomizePackageWithAi}
        isSaved={detailPackage ? savedPackageIds.includes(detailPackage.id) : false}
        onToggleSave={handleToggleSavePackage}
      />

      {/* Booking / Enquiry Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setBookingPackage(null);
          setBookingAiPlan(null);
        }}
        selectedPackage={bookingPackage}
        aiItinerary={bookingAiPlan}
        preselectedBatch={preselectedBatch}
      />

      {/* Saved Trips Slide-out Drawer */}
      <SavedTripsDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedPackages={fullSavedPackages}
        savedAiPlans={savedAiPlans}
        onRemovePackage={(id) => {
          const updated = savedPackageIds.filter((pId) => pId !== id);
          setSavedPackageIds(updated);
          try {
            localStorage.setItem("panchi_saved_packages", JSON.stringify(updated));
          } catch {
            // Fallback
          }
        }}
        onRemoveAiPlan={(id) => {
          const updated = savedAiPlans.filter((p) => p.id !== id);
          setSavedAiPlans(updated);
          try {
            localStorage.setItem("panchi_saved_ai_plans", JSON.stringify(updated));
          } catch {
            // Fallback
          }
        }}
        onSelectPackage={(pkg) => {
          setCurrentMode("traditional");
          setDetailPackage(pkg);
          setIsDetailOpen(true);
        }}
        onSelectAiPlan={(_plan) => {
          setCurrentMode("ai");
          setAiPrefilledPrompt(`Open saved custom itinerary for ${_plan.destination}`);
        }}
      />

      {/* Global Footer */}
      <Footer
        currentMode={currentMode}
        onModeChange={handleModeChange}
        onOpenEnquiry={handleOpenGeneralEnquiry}
      />
    </div>
  );
}

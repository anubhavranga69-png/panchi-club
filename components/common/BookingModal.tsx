"use client";

import React, { useState } from "react";
import { TravelPackage, AiGeneratedItinerary } from "@/types/travel";
import confetti from "canvas-confetti";
import { 
  X, 
  Calendar, 
  Users, 
  CheckCircle2, 
  Phone, 
  Mail, 
  User, 
  MessageSquare, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  Send
} from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage?: TravelPackage | null;
  aiItinerary?: AiGeneratedItinerary | null;
  preselectedBatch?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedPackage,
  aiItinerary,
  preselectedBatch,
}) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [departureCity, setDepartureCity] = useState("Delhi NCR");
  const [travelersCount, setTravelersCount] = useState(1);
  const [selectedBatchDate, setSelectedBatchDate] = useState(
    preselectedBatch || selectedPackage?.upcomingBatches[0]?.startDate || "Flexible / Next Month"
  );
  const [specialNotes, setSpecialNotes] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState("");

  if (!isOpen) return null;

  const isAiPlan = !selectedPackage && !!aiItinerary;
  const title = selectedPackage?.title || aiItinerary?.tripTitle || "Panchi Club Custom Travel";
  const costPerPerson = selectedPackage?.pricePerPerson || aiItinerary?.estimatedBudget.totalPerPerson || 25000;
  const totalCost = costPerPerson * travelersCount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = `PANCHI-${Math.floor(1000 + Math.random() * 9000)}-${isAiPlan ? "AI" : "EXP"}`;
    setReferenceCode(randomCode);
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {
      // Confetti fallback
    }
  };

  const handleWhatsAppChat = () => {
    const text = encodeURIComponent(
      `Hi Panchi Club! I've placed a booking enquiry for *${title}*.\nRef Code: ${referenceCode || "Pending"}\nTravelers: ${travelersCount}\nPreferred Date: ${selectedBatchDate}\nMy Name: ${fullName || "Traveler"}`
    );
    window.open(`https://wa.me/919871234567?text=${text}`, "_blank");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="p-6 text-white relative bg-stone-950 border-b border-stone-800">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-center p-1 shrink-0 shadow-md">
              <img src="/panchi-bird.png" alt="Panchi Logo" className="w-8 h-8 object-contain" />
            </div>
            <div>
              {isAiPlan ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#967417]/40 text-amber-200 border border-amber-300/30">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  Custom AI Plan Enquiry
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#967417]/40 text-amber-200 border border-amber-300/30">
                  <Users className="w-3 h-3 text-amber-300" />
                  Panchi Flock Verified Package
                </span>
              )}
            </div>
          </div>

          <h3 className="text-xl font-serif font-bold tracking-tight text-white pr-8">
            {title}
          </h3>
          <p className="text-xs text-stone-300 mt-1 font-light">
            {isAiPlan ? "Our travel leads will review your bespoke plan and confirm stays & cruisers." : "Reserve your spot with the flock. Zero advance required today."}
          </p>
        </div>

        {/* Content Body */}
        {isSubmitted ? (
          <div className="p-8 text-center space-y-6">
            <div className="relative w-20 h-20 mx-auto">
              <div className="w-20 h-20 rounded-3xl bg-stone-950 border border-stone-800 flex items-center justify-center p-2.5 shadow-xl">
                <img src="/panchi-bird.png" alt="Panchi Mascot" className="w-14 h-14 object-contain" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-2xl font-bold text-stone-900">
                Enquiry Confirmed!
              </h4>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-stone-900">{fullName}</span>! Your trip request has been recorded. Your trip coordinator will connect with you shortly on WhatsApp.
              </p>
            </div>

            {/* Reference Box */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 inline-block text-left max-w-sm w-full mx-auto">
              <div className="text-[11px] uppercase tracking-wider text-stone-500 font-bold mb-1">
                Booking Reference Code
              </div>
              <div className="text-xl font-mono font-bold text-amber-600">
                {referenceCode}
              </div>
              <div className="text-xs text-stone-500 mt-2 flex items-center justify-between border-t border-stone-200 pt-2">
                <span>{travelersCount} Traveler{travelersCount > 1 ? "s" : ""}</span>
                <span className="font-bold text-stone-800">Est. ₹{totalCost.toLocaleString("en-IN")}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={handleWhatsAppChat}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>Chat Instantly on WhatsApp</span>
              </button>
              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Batch / Date selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  <span>Travel Date / Batch</span>
                </label>
                {selectedPackage && selectedPackage.upcomingBatches?.length > 0 ? (
                  <select
                    value={selectedBatchDate}
                    onChange={(e) => setSelectedBatchDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  >
                    {selectedPackage.upcomingBatches.map((b, idx) => (
                      <option key={idx} value={b.startDate}>
                        {b.startDate} - {b.endDate} ({b.spotsRemaining} spots left)
                      </option>
                    ))}
                    <option value="Flexible / Other month">Custom / Flexible dates</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    required
                    value={selectedBatchDate}
                    onChange={(e) => setSelectedBatchDate(e.target.value)}
                    placeholder="e.g. Dec 20-25 or Flexible"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-xs font-semibold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1.5 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-amber-600" />
                  <span>Travelers Count</span>
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setTravelersCount(Math.max(1, travelersCount - 1))}
                    className="w-9 h-9 rounded-xl border border-stone-300 bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-sm font-bold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-sm font-bold text-stone-900 w-8 text-center">
                    {travelersCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTravelersCount(travelersCount + 1)}
                    className="w-9 h-9 rounded-xl border border-stone-300 bg-stone-50 hover:bg-stone-100 flex items-center justify-center text-sm font-bold cursor-pointer"
                  >
                    +
                  </button>
                  <span className="text-xs text-stone-500 font-medium ml-auto">
                    ₹{costPerPerson.toLocaleString("en-IN")}/person
                  </span>
                </div>
              </div>
            </div>

            {/* Traveler info inputs */}
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-stone-400" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aditi Roy"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-stone-400" />
                    <span>WhatsApp Number</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-stone-400" />
                    <span>Email Address</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aditi@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1">
                    Departure City
                  </label>
                  <input
                    type="text"
                    value={departureCity}
                    onChange={(e) => setDepartureCity(e.target.value)}
                    placeholder="Delhi, Mumbai, Bengaluru, etc."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600 mb-1 flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-stone-400" />
                    <span>Special Requests / Notes</span>
                  </label>
                  <input
                    type="text"
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="Dietary, room preference, etc."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Total Cost Calculation Summary */}
            <div className="p-3.5 rounded-2xl bg-[#faf5ec] border border-[#ded2c1] flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#805e10] uppercase tracking-wider block font-serif">
                  Estimated Total ({travelersCount} Explorer{travelersCount > 1 ? "s" : ""})
                </span>
                <span className="text-xs text-stone-600">
                  Zero advance needed to submit enquiry
                </span>
              </div>
              <div className="text-right">
                <span className="text-xl font-bold font-serif text-stone-900">
                  ₹{totalCost.toLocaleString("en-IN")}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#967417] hover:bg-[#805e10] text-white font-serif tracking-widest text-xs uppercase font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <Send className="w-4 h-4 text-amber-200" />
                <span>Talk to a Panchi to Reserve</span>
              </button>
              <div className="flex items-center justify-center gap-2 text-[11px] text-stone-500 mt-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#967417]" />
                <span>Small verified flock (8-14 explorers) & 100% transparent pricing.</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

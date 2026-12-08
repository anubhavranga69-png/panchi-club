export type TravelMode = "traditional" | "ai";

export interface DayItinerary {
  day: number;
  title: string;
  location: string;
  activities: string[];
  mealsIncluded: string[]; // e.g. ["Breakfast", "Dinner"]
  stayType: string; // e.g. "Riverside Swiss Tents", "Heritage Haveli"
  insiderTip?: string;
  image?: string;
}

export interface TravelPackage {
  id: string;
  slug: string;
  title: string;
  birdPersona?: string; // e.g. "Himalayan Monal", "Shikra", "Blyth's Tragopan"
  tagline: string;
  destination: string;
  region: "Himalayas" | "Coastal & Islands" | "Northeast & Forests" | "Heritage & Deserts" | "International Escapes";
  durationDays: number;
  durationNights: number;
  pricePerPerson: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  groupSize: string; // e.g. "8-14 Explorers"
  difficulty: "Easy / Leisure" | "Moderate" | "Challenging / Active";
  vibe: string[]; // e.g. ["Stargazing", "Campfire", "Offbeat", "Road Trip"]
  heroImage: string;
  galleryImages: string[];
  overview: string;
  highlights: string[];
  itinerary: DayItinerary[];
  inclusions: string[];
  exclusions: string[];
  upcomingBatches: {
    startDate: string;
    endDate: string;
    spotsRemaining: number;
    status: "Filling Fast" | "Available" | "Almost Full";
  }[];
  meetingPoint: string;
  fitnessLevel: string;
  bestTimeToVisit: string;
}

export interface DestinationInfo {
  id: string;
  name: string;
  stateOrCountry: string;
  region: string;
  tagline: string;
  image: string;
  bestMonths: string;
  avgCostPerDay: number;
  popularFor: string[];
  featuredPackagesCount: number;
}

export interface AiTripRequest {
  destination?: string;
  origin?: string;
  durationDays: number;
  travelDates?: string;
  groupType: "Solo Explorer" | "Couple / Romantic" | "Squad of Friends" | "Family Adventure" | "Small Community Group";
  budgetTier: "Backpacker / Budget" | "Comfort Explorer" | "Boutique & Luxury";
  budgetAmount?: number;
  interests: string[]; // e.g. ["Mountains", "Cafes", "Photography", "Adventure", "Heritage", "Nightlife", "Quiet Escapes"]
  pace: "Relaxed & Slow" | "Balanced" | "Action-Packed";
  specialRequests?: string;
}

export interface AiGeneratedItinerary {
  id: string;
  createdAt: string;
  tripTitle: string;
  destination: string;
  vibeSummary: string;
  matchScore: number;
  estimatedBudget: {
    totalPerPerson: number;
    breakdown: {
      stays: number;
      transit: number;
      foodAndDrinks: number;
      activitiesAndPermits: number;
      contingency: number;
    };
  };
  durationDays: number;
  groupType: string;
  bestTimeToTravel: string;
  weatherAdvisory: string;
  highlights: string[];
  days: {
    day: number;
    title: string;
    morning: { time: string; plan: string; highlightSpot?: string };
    afternoon: { time: string; plan: string; highlightSpot?: string };
    evening: { time: string; plan: string; highlightSpot?: string };
    recommendedStay: string;
    foodRecommendation: string;
    insiderSecret: string;
  }[];
  essentialTips: string[];
  packingChecklist: string[];
  recommendedPanchiClubDeparture?: string; // Match with existing package if applicable
}

export interface BookingSubmission {
  tripId: string;
  tripTitle: string;
  isAiCustomPlan: boolean;
  fullName: string;
  email: string;
  phone: string;
  travelDate: string;
  travelersCount: number;
  specialNotes?: string;
  estimatedCostTotal: number;
}

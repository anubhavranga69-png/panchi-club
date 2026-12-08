import { DestinationInfo } from "@/types/travel";

export interface TeamMember {
  id: string;
  role: string;
  birdPersona: string;
  name: string;
  avatar: string;
  bio: string;
}

export interface JournalStory {
  id: string;
  slug: string;
  title: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
  excerpt: string;
}

export const PANCHI_TEAM: TeamMember[] = [
  {
    id: "chief-panchi",
    role: "Founder & Chief Explorer",
    birdPersona: "The Chief Panchi",
    name: "Anubh",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    bio: "The visionary behind Panchi.club. An avid backpacker and community builder who believes the best journeys aren't about ticking off sights, but about the conversations around campfires where strangers become kindred spirits."
  },
  {
    id: "the-falcon",
    role: "Expedition Lead & Mountaineer",
    birdPersona: "The Falcon",
    name: "Vikram",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    bio: "Our high-altitude mountain captain. Has crossed dozens of Himalayan passes, knows every hidden dhaba from Kinnaur to Spiti and Ladakh, and ensures every explorer in the flock feels safe, confident, and exhilarated."
  },
  {
    id: "the-phoenix",
    role: "Community & Culture Keeper",
    birdPersona: "The Phoenix",
    name: "Arjun",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    bio: "Storyteller, dog lover, and keeper of the flock. Curates our authentic village homestays, acoustic storytelling circles, local culinary experiences, and fosters a welcoming home for first-time solo travelers."
  },
  {
    id: "the-hawk",
    role: "Logistics & Experience Architect",
    birdPersona: "The Hawk",
    name: "Rishi",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop",
    bio: "The master of seamless journeys. Coordinates mountain cruiser logistics, permits, emergency backups, and merges human exploration craft with our intelligent AI trip planning engine."
  }
];

export const PANCHI_DIARY: JournalStory[] = [
  {
    id: "vietnam-guide",
    slug: "vietnam-destination-for-every-traveler",
    title: "Vietnam: A Destination For Every Kind of Traveler",
    category: "The Panchi Diary • Destination Guide",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800&auto=format&fit=crop",
    date: "October 2026",
    readTime: "5 min read",
    excerpt: "From the misty karst peaks of Ha Long Bay to the glowing lantern alleys of Hoi An and the vibrant coffee culture of Hanoi, Vietnam offers a sensory journey where heritage meets modern rhythm."
  },
  {
    id: "spiti-stargazing",
    slug: "spiti-valley-silence-and-starlight",
    title: "Spiti Valley: The Middle Land Where Silence Speaks",
    category: "The Panchi Diary • Himalayan Escapes",
    image: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?q=80&w=800&auto=format&fit=crop",
    date: "November 2026",
    readTime: "6 min read",
    excerpt: "Sitting on the cliff of Dhankar Gompa overlooking the meeting of the Pin and Spiti rivers, you understand why travelers call this place medicine for the overworked modern soul."
  },
  {
    id: "meghalaya-roots",
    slug: "walking-bridges-of-living-roots",
    title: "Meghalaya: Walking on Bridges Grown of Living Roots",
    category: "The Panchi Diary • Indigenous Wisdom",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop",
    date: "September 2026",
    readTime: "4 min read",
    excerpt: "Bio-engineered over centuries by Khasi tribes from the roots of the Ficus elastica tree, these living bridges become stronger with age, offering lessons in harmony with nature."
  }
];

export const FEATURED_DESTINATIONS: DestinationInfo[] = [
  {
    id: "spiti",
    name: "Spiti Valley",
    stateOrCountry: "Himachal Pradesh",
    region: "Himalayas",
    tagline: "The Middle Land between Tibet & India with thousand-year-old gompas.",
    image: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?q=80&w=800&auto=format&fit=crop",
    bestMonths: "May to October (Roads open) / Dec-Feb (Snow leopard expedition)",
    avgCostPerDay: 3500,
    popularFor: ["Key Monastery", "Chandratal Lake", "Hikkim Post Office", "Langza Fossils", "Stargazing"],
    featuredPackagesCount: 3
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    stateOrCountry: "Northeast India",
    region: "Northeast & Forests",
    tagline: "Lush cloud-wrapped canyons, crystal rivers & living root marvels.",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop",
    bestMonths: "Oct to April (Glass clear water) / July to Sept (Monsoon waterfalls)",
    avgCostPerDay: 3200,
    popularFor: ["Living Root Bridges", "Umngot River Dawki", "Nohkalikai Falls", "Caving", "Khasi Culture"],
    featuredPackagesCount: 2
  },
  {
    id: "kerala",
    name: "Kerala Backwaters & Varkala",
    stateOrCountry: "Kerala",
    region: "Coastal & Islands",
    tagline: "Serene mangrove waterways, coconut groves & cliffside sunset vibes.",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop",
    bestMonths: "November to March",
    avgCostPerDay: 3800,
    popularFor: ["Alleppey Houseboat", "Munroe Island Canoeing", "Varkala Cliff Cafes", "Ayurveda", "Surfing"],
    featuredPackagesCount: 2
  },
  {
    id: "rajasthan",
    name: "Rajasthan Deserts & Havelis",
    stateOrCountry: "Rajasthan",
    region: "Heritage & Deserts",
    tagline: "Royal fortresses, shimmering Thar dunes & soul-stirring folk melodies.",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800&auto=format&fit=crop",
    bestMonths: "October to March",
    avgCostPerDay: 3000,
    popularFor: ["Mehrangarh Fort", "Jaisalmer Sonar Qila", "Thar Desert Camp", "Stepwells", "Rajasthani Cuisine"],
    featuredPackagesCount: 3
  },
  {
    id: "bali",
    name: "Bali & Nusa Islands",
    stateOrCountry: "Indonesia",
    region: "International Escapes",
    tagline: "Tropical jungle waterfalls, sacred volcanic peaks & clifftop sunsets.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop",
    bestMonths: "April to October (Dry) / Nov to March (Lush green waterfalls)",
    avgCostPerDay: 5500,
    popularFor: ["Mount Batur Sunrise", "Sekumpul Waterfalls", "Tirta Empul", "Uluwatu Cliffs", "Ubud Cafes"],
    featuredPackagesCount: 2
  },
  {
    id: "gokarna",
    name: "Gokarna & coastal Karnataka",
    stateOrCountry: "Karnataka",
    region: "Coastal & Islands",
    tagline: "Cliff trails between golden beaches, dolphin coves & relaxed shacks.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
    bestMonths: "October to March",
    avgCostPerDay: 2200,
    popularFor: ["5-Beach Trek", "Om Beach", "Honnavar Mangroves", "Paradise Beach Camping", "Bioluminescence"],
    featuredPackagesCount: 2
  }
];

export const TESTIMONIALS = [
  {
    id: "1",
    author: "Rohan & Devika",
    trip: "Adventures of Himalayan Monal",
    badge: "Verified Member",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    quote: "Traveling with Panchi Club didn't feel like a commercial tour at all — it was like exploring the mountains with 10 kindred spirits. Our trip captain knew every offbeat trail and local cafe. Watching the Milky Way over Chandratal changed something in us.",
    rating: 5,
    date: "October 2026"
  },
  {
    id: "2",
    author: "Tanvi Sharma",
    trip: "Adventures of Blyth's Tragopan",
    badge: "Solo Explorer",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    quote: "As a solo female traveler, safety and real local connection were my top priorities. The Panchi team made me feel completely at home from minute one. Kayaking on the glass river of Shnongpdeng was surreal!",
    rating: 5,
    date: "September 2026"
  },
  {
    id: "3",
    author: "Kabir Mehta",
    trip: "Adventures of Shikra (Caucasus)",
    badge: "AI Trip Planner User",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    quote: "I tested the Panchi AI planner for our squad. It generated a detailed day-by-day plan with exact fuel stops, homestays, and pacing that even agencies struggle with. Then the Panchi team helped us book the exact homestays seamlessly!",
    rating: 5,
    date: "August 2026"
  }
];

export const CLUB_PERKS = [
  {
    title: "Vetted Wanderer Community",
    description: "Every trip brings together curious, respectful, adventurous individuals. Zero awkward crowds, 100% good vibes.",
    icon: "Users"
  },
  {
    title: "Handpicked Offbeat Stays",
    description: "No cookie-cutter hotel chains. We stay in heritage havelis, family-run apple orchard cottages, and cliffside eco-villas.",
    icon: "Home"
  },
  {
    title: "Storyteller Expedition Captains",
    description: "Led by passionate mountaineers, photographers, and local culture keepers who unlock places normal tourists never see.",
    icon: "Compass"
  },
  {
    title: "Dual AI & Human Concierge",
    description: "Plan instant bespoke itineraries with our AI, then have our on-ground club captains verify and manage seamless bookings.",
    icon: "Sparkles"
  }
];

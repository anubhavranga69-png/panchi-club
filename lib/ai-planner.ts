import { AiGeneratedItinerary, AiTripRequest } from "@/types/travel";

// Known destination knowledge base for rich, accurate generation
interface DestinationKnowledge {
  name: string;
  region: string;
  bestMonths: string;
  weatherAdvisory: string;
  stayTypes: { budget: string; comfort: string; luxury: string };
  avgDailyStay: { budget: number; comfort: number; luxury: number };
  transitDaily: number;
  foodDaily: { budget: number; comfort: number; luxury: number };
  activitiesDaily: number;
  highlightSpots: string[];
  sampleDays: {
    title: string;
    morning: { time: string; plan: string; highlightSpot: string };
    afternoon: { time: string; plan: string; highlightSpot: string };
    evening: { time: string; plan: string; highlightSpot: string };
    stay: string;
    food: string;
    insiderSecret: string;
  }[];
  essentialTips: string[];
  packing: string[];
  matchingPackageId?: string;
}

const DESTINATION_KNOWLEDGE: Record<string, DestinationKnowledge> = {
  spiti: {
    name: "Spiti Valley, Himachal Pradesh",
    region: "Himalayas",
    bestMonths: "May to October (Road Circuit) / Dec to Feb (White Spiti Snow)",
    weatherAdvisory: "Sub-zero nights, strong UV rays at high altitude (12,000+ ft), dry cold winds. Stay hydrated.",
    stayTypes: {
      budget: "Spitian Traditional Homestays with Bukhari heaters",
      comfort: "Boutique Stone & Pine Mountain Lodges",
      luxury: "Luxury Geodesic Domes & High-Altitude Glamping"
    },
    avgDailyStay: { budget: 1200, comfort: 2800, luxury: 6000 },
    transitDaily: 1400,
    foodDaily: { budget: 600, comfort: 1100, luxury: 1800 },
    activitiesDaily: 500,
    highlightSpots: ["Key Monastery", "Chandratal Lake", "Hikkim Post Office", "Langza Buddha Statue", "Dhankar Gompa", "Chicham Bridge", "Kibber Village", "Pin Valley"],
    sampleDays: [
      {
        title: "Ascend to the Cold Desert: Kalpa & Khab Confluence",
        morning: { time: "07:30 AM", plan: "Drive along the dramatic Hindustan-Tibet road carved into vertical granite cliffs.", highlightSpot: "Kinnaur Mountain Highway" },
        afternoon: { time: "01:30 PM", plan: "Halt at Khab to witness the emerald Spiti river merge into the roaring muddy Sutlej.", highlightSpot: "Khab Confluence & Nako Lake" },
        evening: { time: "06:00 PM", plan: "Arrive at Tabo village; enjoy hot thukpa and butter tea with our host family.", highlightSpot: "Ancient Tabo Village" },
        stay: "Traditional Spitian mud-brick guesthouse",
        food: "Freshly made Tibetan Tingmo with wild mushroom garlic stew",
        insiderSecret: "Drink 4-5 liters of water daily with oral rehydration salts to beat altitude sickness."
      },
      {
        title: "The 1000-Year Gompas & Dhankar Cliff Trail",
        morning: { time: "08:00 AM", plan: "Explore the ancient UNESCO frescoes of Tabo Monastery, preserved since 996 AD.", highlightSpot: "Tabo Golden Temple" },
        afternoon: { time: "01:00 PM", plan: "Hike the ridge above Dhankar Monastery overlooking the Spiti and Pin river meeting.", highlightSpot: "Dhankar Cliff Gompa" },
        evening: { time: "05:30 PM", plan: "Drive into Kaza; visit local artisan craft shops and eco-cafes.", highlightSpot: "Kaza Market & The Himalayan Cafe" },
        stay: "Boutique Stone Lodge in Kaza",
        food: "Spitian Seabuckthorn herbal tea and wood-fired yak cheese pizza",
        insiderSecret: "The 40-minute hike up to Dhankar Lake is steep, but the mirror reflections of peaks are unmatched."
      },
      {
        title: "Highest In The World: Hikkim, Komic & Langza",
        morning: { time: "08:30 AM", plan: "Send handwritten postcards from the World's Highest Post Office in Hikkim (14,567 ft).", highlightSpot: "Hikkim Post Office" },
        afternoon: { time: "12:30 PM", plan: "Visit Komic (highest motorable village at 15,027 ft) and search for million-year-old ocean fossils in Langza.", highlightSpot: "Langza Golden Buddha & Fossil Valley" },
        evening: { time: "06:30 PM", plan: "Rooftop stargazing session watching the Milky Way core emerge above Mt. Chau Chau Kang Nilda.", highlightSpot: "Langza Dark Sky Reserve" },
        stay: "Traditional village homestay with panoramic mountain window",
        food: "Steamed vegetable momos with spicy tomato garlic chutney",
        insiderSecret: "Do not buy fossils taken by hawkers; look gently in the stream beds and leave them in nature."
      },
      {
        title: "Key Monastery & The Thrilling Chicham Bridge",
        morning: { time: "07:00 AM", plan: "Early morning meditation with the monks at Key Monastery perched dramatically on a conical hill.", highlightSpot: "Key Monastery" },
        afternoon: { time: "01:00 PM", plan: "Drive across Asia's highest suspension bridge (Chicham Gorge at 13,596 ft) looking 1,000 ft down.", highlightSpot: "Chicham Bridge & Kibber Wildlife Sanctuary" },
        evening: { time: "06:00 PM", plan: "Storytelling session on Himalayan snow leopards with local wildlife tracker.", highlightSpot: "Kibber Village" },
        stay: "Cozy Eco-stay in Kibber",
        food: "Warm barley porridge (Tsampa) and spicy potato momos",
        insiderSecret: "Ask the monks at Key to show you the ancient prayer chamber on the highest terrace."
      },
      {
        title: "Crossing Kunzum Pass to the Moon Lake (Chandratal)",
        morning: { time: "07:30 AM", plan: "Drive up the switchbacks to Kunzum Pass (14,931 ft) and circumambulate the Kunzum Mata shrine.", highlightSpot: "Kunzum Pass" },
        afternoon: { time: "01:30 PM", plan: "Trek the gentle 2 km trail to the crescent turquoise waters of Chandratal Lake.", highlightSpot: "Chandratal (The Moon Lake)" },
        evening: { time: "06:30 PM", plan: "Camp at high altitude glamping tents; bonfire and naked-eye planet watching.", highlightSpot: "Chandratal Alpine Campsite" },
        stay: "Luxury Alpine Swiss Glamping Tents",
        food: "Hot Dal Makhani, Jeera Rice, and Gulab Jamun by the campsite chef",
        insiderSecret: "Temperatures drop below freezing even in summer at Chandratal; keep thermals on before sunset."
      },
      {
        title: "The Wild Batal-Gramphu Rally & Cedar Groves of Manali",
        morning: { time: "07:00 AM", plan: "Cross the legendary rocky water crossings along the Chandra river past Chacha Chachi Dhaba at Batal.", highlightSpot: "Batal River Crossing" },
        afternoon: { time: "02:00 PM", plan: "Cross through the engineering marvel of Atal Tunnel emerging into lush green pine forests of Solang.", highlightSpot: "Atal Tunnel & Solang Valley" },
        evening: { time: "06:30 PM", plan: "Celebrate the epic mountain expedition with live acoustic indie music in Old Manali.", highlightSpot: "Old Manali Cafes" },
        stay: "Riverside Cedar Cottage in Old Manali",
        food: "Fresh Himalayan rainbow trout and wood-fired thin-crust pizza",
        insiderSecret: "Halt at Chacha-Chachi dhaba for warm hugs, piping hot kadhi chawal and endless sweet ginger chai."
      },
      {
        title: "Old Manali Artisans & Departure Memories",
        morning: { time: "09:00 AM", plan: "Leisurely brunch overlooking cedar forests and river streams in Old Manali.", highlightSpot: "Lazy Dog or Cafe 1947" },
        afternoon: { time: "01:00 PM", plan: "Pick up hand-knitted woolen caps, apple cider vinegar, and local wildflower honey.", highlightSpot: "Manali Mall & Artisan Guild" },
        evening: { time: "05:00 PM", plan: "Overnight Volvo bus or private cruiser departure towards Chandigarh / Delhi.", highlightSpot: "Departure Terminal" },
        stay: "Return Journey Home",
        food: "Fresh walnut brownie with espresso coffee",
        insiderSecret: "Stock up on fresh Himachali apples and rhododendron squash directly from orchard stalls."
      }
    ],
    essentialTips: [
      "Carry at least ₹10,000 cash per person as ATMs in Kaza often run dry.",
      "BSNL and Jio postpaid have the only working connectivity in Kaza; expect digital detox elsewhere.",
      "Acclimatize for 24-48 hours before doing any strenuous uphill hiking."
    ],
    packing: ["Thermal inners (2-3 pairs)", "Windproof and waterproof down jacket (-10°C rated)", "Polarized UV sunglasses", "Sunscreen SPF 50+", "High ankle hiking boots", "Power bank 20,000 mAh"],
    matchingPackageId: "spiti-circuit"
  },
  meghalaya: {
    name: "Meghalaya (Shillong, Sohra & Dawki)",
    region: "Northeast & Forests",
    bestMonths: "October to April (Crystal Blue Rivers) / June to Sept (Monsoon Waterfalls)",
    weatherAdvisory: "High humidity, pleasant days (18-24°C), cool nights. Occasional rain showers even in dry season.",
    stayTypes: {
      budget: "Charming Khasi Village Homestays & Bamboo Huts",
      comfort: "Pine Forest Resorts & Riverside Safari Tents",
      luxury: "Cliff-edge Boutique Eco-Lodges with Canyon Balconies"
    },
    avgDailyStay: { budget: 1100, comfort: 2500, luxury: 5500 },
    transitDaily: 1200,
    foodDaily: { budget: 500, comfort: 950, luxury: 1600 },
    activitiesDaily: 600,
    highlightSpots: ["Double Decker Living Root Bridge", "Umngot River Shnongpdeng", "Nohkalikai Falls", "Wei Sawdong Three-Tier Falls", "Arwah Cave", "Laitlum Canyons", "Mawlynnong", "Umiam Lake"],
    sampleDays: [
      {
        title: "Guwahati to the Abode of Clouds: Shillong & Umiam",
        morning: { time: "09:30 AM", plan: "Meet at Guwahati and drive up through pine-scented hills towards Meghalaya.", highlightSpot: "Guwahati-Shillong Highway" },
        afternoon: { time: "01:30 PM", plan: "Pause at the serene turquoise waters of Umiam Lake (Barapani) for lakefront snacks.", highlightSpot: "Umiam Lake Viewpoint" },
        evening: { time: "06:00 PM", plan: "Explore Shillong's vibrant live music scene and Police Bazaar street food.", highlightSpot: "Shillong Cafe Circuit" },
        stay: "Pine Forest Heritage Cottage in Upper Shillong",
        food: "Khasi smoked pork with bamboo shoot, steamed rice and dohlei",
        insiderSecret: "Shillong is the rock music capital of India — catch live indie acoustic bands at Dylan's Cafe."
      },
      {
        title: "Canyons & Thundering Waterfalls of Sohra (Cherrapunji)",
        morning: { time: "08:00 AM", plan: "Drive across misty canyon ridges to the thunderous plunge of Nohkalikai Falls.", highlightSpot: "Nohkalikai Waterfall" },
        afternoon: { time: "01:00 PM", plan: "Hike down to the jade-green natural tiered pools of Wei Sawdong waterfall.", highlightSpot: "Wei Sawdong Emerald Falls" },
        evening: { time: "05:00 PM", plan: "Venture inside Arwah Cave with natural limestone stalactites and marine fossils.", highlightSpot: "Arwah Cave Exploration" },
        stay: "Canyon View Eco-Resort in Cherrapunji",
        food: "Authentic Khasi chicken curry with fermented soybean chutney",
        insiderSecret: "Arwah cave has secret fossilized crustacean shells on ceiling — shine your phone torch upward!"
      },
      {
        title: "Descent to the Ancient Double Decker Living Root Bridge",
        morning: { time: "07:00 AM", plan: "Start early down the 3,500 historic stone steps into the subtropical rainforest gorge.", highlightSpot: "Nongriat Trail & Iron Bridges" },
        afternoon: { time: "12:00 PM", plan: "Marvel at the bio-engineered Double Decker Living Root Bridge crafted across generations.", highlightSpot: "Double Decker Root Bridge" },
        evening: { time: "04:30 PM", plan: "Swim in the azure natural plunge pool beneath Rainbow Falls surrounded by butterflies.", highlightSpot: "Rainbow Falls" },
        stay: "Cozy Khasi Homestay deep in Nongriat village",
        food: "Homecooked rice, dal, fresh garden vegetables and village eggs",
        insiderSecret: "Pack very light for Nongriat; leaving your heavy trolley in Sohra saves your knees."
      },
      {
        title: "Glass Waters of the Umngot River at Shnongpdeng",
        morning: { time: "07:30 AM", plan: "Ascend from Nongriat and drive past border plains towards the Dawki river basin.", highlightSpot: "Border Drive to Dawki" },
        afternoon: { time: "01:30 PM", plan: "Check into riverside pebble beach camp at Shnongpdeng; boat on transparent glass waters.", highlightSpot: "Umngot River Shnongpdeng" },
        evening: { time: "06:00 PM", plan: "Riverside bonfire, grilled fish/paneer skewers, and guitar strumming under starry skies.", highlightSpot: "Shnongpdeng Pebble Beach" },
        stay: "Riverside Luxury Glamping Tents on the riverbank",
        food: "Smoked river fish with local wild herbs and spicy mint salad",
        insiderSecret: "The river is so transparent you can clearly see pebble stones 20 feet below the boat."
      },
      {
        title: "Cliff Jumping, Cleanest Village & Laitlum Canyons",
        morning: { time: "08:00 AM", plan: "Morning cliff jumping, snorkeling, and stand-up paddling in Umngot river.", highlightSpot: "Shnongpdeng Water Sports" },
        afternoon: { time: "01:00 PM", plan: "Visit Mawlynnong (Asia's Cleanest Village) and walk on the Riwai single root bridge.", highlightSpot: "Mawlynnong Village & Riwai Bridge" },
        evening: { time: "05:30 PM", plan: "Catch the sunset over the dramatic sheer precipice of Laitlum Canyons.", highlightSpot: "Laitlum Grand Canyons" },
        stay: "Boutique Pine Retreat in Shillong",
        food: "Hot Khasi style momos with fiery red chili broth",
        insiderSecret: "Laitlum means 'End of the World' in Khasi — the sunset drop into the canyon is breathtaking."
      },
      {
        title: "Shillong Handicrafts & Journey Back from Guwahati",
        morning: { time: "08:30 AM", plan: "Shop for organic Meghalaya Lakadong turmeric, handwoven bamboo crafts, and wild orange jam.", highlightSpot: "Shillong Craft Markets" },
        afternoon: { time: "01:30 PM", plan: "Scenic descent to Guwahati Airport with heartfelt memories of the wettest place on Earth.", highlightSpot: "Guwahati Airport Drop-off" },
        evening: { time: "06:00 PM", plan: "Board return flight with camera rolls full of living bridges and emerald pools.", highlightSpot: "Flight Journey Home" },
        stay: "Return Journey Home",
        food: "Assamese Thali with Khar and pitika before departure",
        insiderSecret: "Lakadong turmeric from Meghalaya has the world's highest natural curcumin content (7-12%)."
      }
    ],
    essentialTips: [
      "Carry waterproof phone pouches and quick-dry microfiber towels.",
      "Wear sports shoes with good rubber traction for mossy wet stairs.",
      "Respect local Khasi matrilineal traditions and sacred forest rules (never take even a pebble from Sacred Groves)."
    ],
    packing: ["Quick-dry t-shirts & shorts", "Sturdy trekking shoes with grip", "Lightweight raincoat / poncho", "Natural insect repellent", "Waterproof dry bag"],
    matchingPackageId: "meghalaya-roots"
  },
  kerala: {
    name: "Kerala (Alleppey, Munroe Island & Varkala)",
    region: "Coastal & Islands",
    bestMonths: "October to March (Gentle breeze & dry days)",
    weatherAdvisory: "Tropical warmth (26-32°C), pleasant sea breeze, high humidity. Great for swimming and surfing.",
    stayTypes: {
      budget: "Heritage Backwater Homestays & Backpacker Beach Hostels",
      comfort: "Boutique Lagoon Cottages & Clifftop Resorts with Pool",
      luxury: "Private Houseboat Villas & 5-Star Ayurvedic Wellness Sanctuaries"
    },
    avgDailyStay: { budget: 1000, comfort: 2400, luxury: 6000 },
    transitDaily: 1100,
    foodDaily: { budget: 500, comfort: 1000, luxury: 1800 },
    activitiesDaily: 700,
    highlightSpots: ["Alleppey Backwaters", "Munroe Island Mangrove Canals", "Varkala Red Sandstone Cliff", "Papanasam Holy Beach", "Kappil Lake Estuary", "Fort Kochi Colonial Streets", "Jatayu Earth Center"],
    sampleDays: [
      {
        title: "Kochi to the Secret Canals of Munroe Island",
        morning: { time: "10:00 AM", plan: "Meet in Kochi and drive south through quiet coastal backwater roads.", highlightSpot: "Kochi-Kollam Coastal Highway" },
        afternoon: { time: "02:00 PM", plan: "Check in to a family-run heritage home on the edge of the Munroe Island lagoon.", highlightSpot: "Munroe Island Waterfront" },
        evening: { time: "06:00 PM", plan: "Sunset village stroll witnessing local coir-spinning and coconut toddy tapping.", highlightSpot: "Village Palm Groves" },
        stay: "Heritage wooden waterfront homestay",
        food: "Freshly made Appam with rich vegetable stew and Malabar fish curry",
        insiderSecret: "Munroe Island is peaceful and far less commercialized than Alleppey main jetty."
      },
      {
        title: "Silent Sunrise Shikara & Alleppey Houseboat Sail",
        morning: { time: "05:45 AM", plan: "Silent canoe paddling through narrow mangrove tunnels as migratory kingfishers awaken.", highlightSpot: "Munroe Mangrove Canals" },
        afternoon: { time: "01:00 PM", plan: "Board an authentic Kerala Kettuvallam wooden houseboat across Vembanad Lake.", highlightSpot: "Vembanad Lake Houseboat" },
        evening: { time: "06:30 PM", plan: "Watch fishermen cast Chinese fishing nets into the sunset glow.", highlightSpot: "Alleppey Sunset Lake Point" },
        stay: "Lagoon View Boutique Resort in Alleppey",
        food: "Traditional Kerala Sadhya served on fresh green banana leaf",
        insiderSecret: "Sunrise canoe paddling in narrow canals gives access where large houseboats cannot physically enter."
      },
      {
        title: "Varkala's Dramatic Red Laterite Cliffs & Sunset Shacks",
        morning: { time: "09:00 AM", plan: "Scenic coastal train or cruiser drive to Varkala's cliffline overlooking the Arabian Sea.", highlightSpot: "Varkala North Cliff" },
        afternoon: { time: "02:30 PM", plan: "Descend the cliff stairs to swim in the warm turquoise waves of Papanasam Beach.", highlightSpot: "Papanasam Beach" },
        evening: { time: "06:00 PM", plan: "Sip fresh dragonfruit coolers while watching the sun sink into the Arabian horizon.", highlightSpot: "North Cliff Cafe Promenade" },
        stay: "Boutique Clifftop Ocean Resort with Pool",
        food: "Wood-fired coastal pizza and fresh grilled calamari with garlic herb butter",
        insiderSecret: "Walk 15 minutes north along the cliff towards Odayam beach to find uncrowded golden sands."
      },
      {
        title: "Beginner Surfing Coaching & Ayurvedic Healing",
        morning: { time: "07:30 AM", plan: "Catch your first ocean waves with certified ISA surf instructors at Black Sand Beach.", highlightSpot: "Edava Surf Break" },
        afternoon: { time: "01:30 PM", plan: "Unwind with an authentic Ayurvedic Abhyanga herbal oil massage and steam bath.", highlightSpot: "Varkala Ayurvedic Sanctuary" },
        evening: { time: "05:30 PM", plan: "Rent scooters to ride along the scenic strip where Kappil Lake meets the roaring sea.", highlightSpot: "Kappil Lake Sandbar" },
        stay: "Boutique Clifftop Ocean Resort",
        food: "Kerala coconut prawn roast with flaky Malabar parottas",
        insiderSecret: "Morning surf coaching is calmest with gentle rolling beach-break waves perfect for first-timers."
      },
      {
        title: "Jatayu Earth's Center & Departures from Trivandrum",
        morning: { time: "08:30 AM", plan: "Take the cable car up to the World's Largest Bird Sculpture atop Jatayu Rock.", highlightSpot: "Jatayu Nature Park & Mythological Rock" },
        afternoon: { time: "01:30 PM", plan: "Savor a celebratory coastal farewell lunch near Trivandrum.", highlightSpot: "Trivandrum Heritage District" },
        evening: { time: "05:00 PM", plan: "Drop off at Trivandrum International Airport / Railway Station for journeys home.", highlightSpot: "Trivandrum Airport" },
        stay: "Return Journey Home",
        food: "South Indian filter coffee with crisp banana chips and payasam",
        insiderSecret: "The Jatayu sculpture is dedicated to women safety and honoring the mythical protector bird."
      }
    ],
    essentialTips: [
      "Carry sunscreen and beach sandals; cliff stairs can get hot in midday sun.",
      "Respect sacred Hindu bathing rituals at the central part of Papanasam Beach.",
      "Always negotiate auto-rickshaws or use pre-booked Panchi club cruisers."
    ],
    packing: ["Swimwear & rashguard", "Light breezy linen shirts/dresses", "Sun hat and polarized sunglasses", "Slip-on sandals / flip-flops", "Reusable water bottle"],
    matchingPackageId: "kerala-sensory"
  },
  rajasthan: {
    name: "Rajasthan (Jodhpur, Jaisalmer & Thar Desert)",
    region: "Heritage & Deserts",
    bestMonths: "October to March (Warm sunny days & crisp starry nights)",
    weatherAdvisory: "High diurnal temperature variation. Days are bright and warm (24-28°C), nights drop to 8-12°C in the desert.",
    stayTypes: {
      budget: "Restored Blue City Heritage Havelis & Sandstone Fort Stays",
      comfort: "Royal Palace Boutique Hotels & Luxury Swiss Desert Tents",
      luxury: "Heritage Castles & Royal Desert Glamping with Private Campfires"
    },
    avgDailyStay: { budget: 1100, comfort: 2600, luxury: 6500 },
    transitDaily: 1300,
    foodDaily: { budget: 500, comfort: 950, luxury: 1700 },
    activitiesDaily: 600,
    highlightSpots: ["Mehrangarh Fort Jodhpur", "Jaisalmer Sonar Qila", "Thar Desert Sand Dunes", "Patwon Ki Haveli", "Toorji Ka Jhalra Stepwell", "Kuldhara Ghost Village", "Gadisar Lake"],
    sampleDays: [
      {
        title: "Cobalt Alleyways of the Sun City: Jodhpur",
        morning: { time: "11:00 AM", plan: "Arrive in Jodhpur and check into a 300-year-old restored family Haveli.", highlightSpot: "Old Blue City District" },
        afternoon: { time: "02:30 PM", plan: "Guided photography walk through the blue Brahmin quarters of Navchokiya.", highlightSpot: "Navchokiya Blue Alleys" },
        evening: { time: "06:00 PM", plan: "Rooftop chai with direct panoramic views of Mehrangarh Fort glowing golden.", highlightSpot: "Old City Haveli Rooftops" },
        stay: "Restored 18th-century Blue City Haveli",
        food: "Authentic Pyaaz Kachori and saffron-laced Makhaniya Lassi",
        insiderSecret: "Climb to the high ridge behind Pachetia Hill for the single best sunset panorama over blue rooftops."
      },
      {
        title: "The Citadel of Mehrangarh & Ancient Stepwells",
        morning: { time: "09:00 AM", plan: "Explore the sheer invincible walls, palatial courtyards, and palanquins of Mehrangarh.", highlightSpot: "Mehrangarh Fort" },
        afternoon: { time: "01:30 PM", plan: "Descend to the geometric architectural wonder of Toorji Ka Jhalra stepwell.", highlightSpot: "Toorji Ka Jhalra Stepwell" },
        evening: { time: "06:00 PM", plan: "Spice market shopping for Mathania red chilies, hand-block prints, and leather mojris.", highlightSpot: "Sardar Market Clock Tower" },
        stay: "Heritage Haveli in Jodhpur",
        food: "Royal Rajasthani Dal Baati Churma with Gatte Ki Sabzi",
        insiderSecret: "Notice the deep cannonball indentations still preserved in the stone of the fort's second gate."
      },
      {
        title: "Road Trip across Thar to the Living Sonar Qila",
        morning: { time: "08:30 AM", plan: "Scenic road trip across the arid Thar scrubland to the Golden City of Jaisalmer.", highlightSpot: "Thar Highway" },
        afternoon: { time: "02:00 PM", plan: "Enter the Sonar Qila (Golden Fort) where 4,000 residents still live inside the fort walls.", highlightSpot: "Jaisalmer Golden Fort" },
        evening: { time: "06:00 PM", plan: "Sunset rooftop tea watching the yellow sandstone bastions shimmer like liquid gold.", highlightSpot: "Fort Cannon Bastion Point" },
        stay: "Carved Sandstone Boutique Hotel inside the fort",
        food: "Ker Sangri curry with warm bajra (millet) rotis and homemade ghee",
        insiderSecret: "Jaisalmer Fort has 99 bastions; wandering through the labyrinth at night feels like stepping into Arabian Nights."
      },
      {
        title: "Ghost Village of Kuldhara & Deep Thar Dunes Campfire",
        morning: { time: "09:00 AM", plan: "Walk through the intricate stone jali balconies of Patwon Ki Haveli and Salim Singh Haveli.", highlightSpot: "Patwon Ki Haveli" },
        afternoon: { time: "02:00 PM", plan: "Visit the eerie abandoned 13th-century desert village of Kuldhara.", highlightSpot: "Kuldhara Ghost Village" },
        evening: { time: "05:00 PM", plan: "Camel caravan trek into undulating dunes; folk music, fire dancers, and starry sky camping.", highlightSpot: "Sam / Khuri Deep Sand Dunes" },
        stay: "Luxury Swiss Desert Tents with Private Verandah",
        food: "Smoky campfire Laal Maas / Paneer Lababdar with hot tandoori breads",
        insiderSecret: "Skip the noisy commercial dunes at Sam; our camp is at quiet pristine dunes with Bortle 2 dark skies."
      },
      {
        title: "Desert Sunrise & Gadisar Lake Boat Ride",
        morning: { time: "06:30 AM", plan: "Witness sunrise over the rippling desert sands in silence as the desert awakens.", highlightSpot: "Thar Desert Dawn" },
        afternoon: { time: "01:30 PM", plan: "Paddle boat ride on the sacred Gadisar Lake surrounded by cenotaphs and shrines.", highlightSpot: "Gadisar Lake & Tilon Ki Pol" },
        evening: { time: "06:30 PM", plan: "Grand farewell dinner with live Sarangi and Khartal folk musicians.", highlightSpot: "Rooftop Palace Restaurant" },
        stay: "Golden Sandstone Palace Hotel",
        food: "Crispy Rajasthani Papad Ki Sabzi with hot Phulkas and Moong Dal Halwa",
        insiderSecret: "Migratory flamingos and Siberian cranes visit Gadisar Lake during the winter months."
      },
      {
        title: "Artisan Bazaars & Departures",
        morning: { time: "09:00 AM", plan: "Pick up hand-embroidered mirrorwork textiles, fossil stone cups, and camel leather crafts.", highlightSpot: "Manak Chowk Bazaar" },
        afternoon: { time: "01:00 PM", plan: "Departures from Jaisalmer Junction or shared transfer back to Jodhpur Airport.", highlightSpot: "Departure Hub" },
        evening: { time: "05:00 PM", plan: "Head home with stories of Rajput valor, starry sand dunes, and blue city alleys.", highlightSpot: "Flight / Train Journey" },
        stay: "Return Journey Home",
        food: "Sweet Jaisalmeri Ghotua Ladoo for the road",
        insiderSecret: "Habur stone from Jaisalmer is a natural fossil stone that curdles milk into yogurt without starter!"
      }
    ],
    essentialTips: [
      "Carry lip balm and moisturizer; desert air is very dry.",
      "Keep cash for small purchases in village handicraft markets.",
      "Layer your clothing: mornings/nights are chilly, afternoons are warm."
    ],
    packing: ["Warm fleece/jacket for desert nights", "Breathable cotton clothes for daytime", "Scarf/Shemagh to protect from dust", "Polarized sunglasses", "Sturdy walking shoes"],
    matchingPackageId: "rajasthan-caravans"
  },
  bali: {
    name: "Bali (Ubud, Munduk & Uluwatu)",
    region: "International Escapes",
    bestMonths: "Year-round (April to October is dry and sunny; Nov-March is lush and green)",
    weatherAdvisory: "Tropical paradise weather (27-31°C). Mountain areas like Kintamani and Munduk are cooler (15-20°C).",
    stayTypes: {
      budget: "Chic Bamboo Hostels & Balinese Family Guest Compounds",
      comfort: "Boutique Jungle Pool Villas in Ubud & Ocean Clifftop Resorts",
      luxury: "5-Star Rainforest River Sanctuaries & Private Luxury Clifftop Villas"
    },
    avgDailyStay: { budget: 1600, comfort: 4200, luxury: 11000 },
    transitDaily: 1800,
    foodDaily: { budget: 700, comfort: 1500, luxury: 3000 },
    activitiesDaily: 1100,
    highlightSpots: ["Mount Batur Volcano", "Sekumpul Waterfall", "Tirta Empul Holy Springs", "Tegalalang Rice Terraces", "Uluwatu Temple & Cliffs", "Padang Padang Beach", "Campuhan Ridge Walk"],
    sampleDays: [
      {
        title: "Arrival in Denpasar & Ubud Jungle Pool Villa Welcome",
        morning: { time: "11:00 AM", plan: "Arrive at Ngurah Rai International Airport and private transfer to Ubud.", highlightSpot: "Denpasar to Ubud Route" },
        afternoon: { time: "03:00 PM", plan: "Check in to private jungle villa overlooking rice fields and tropical ravines.", highlightSpot: "Ubud Jungle Pool Villa" },
        evening: { time: "06:30 PM", plan: "Balinese welcome ceremony with floral offerings followed by community dinner.", highlightSpot: "Ubud Organic Cafe Circuit" },
        stay: "Boutique Jungle Pool Villa in Ubud",
        food: "Balinese Nasi Campur with Satay Lilit and fresh young coconut",
        insiderSecret: "Use Grab or Gojek apps for quick food deliveries or local scooter hops in town."
      },
      {
        title: "Spiritual Cleansing at Tirta Empul & Emerald Rice Terraces",
        morning: { time: "08:00 AM", plan: "Traditional Melukat purification ritual in the sacred stone fountains of Tirta Empul.", highlightSpot: "Tirta Empul Holy Water Temple" },
        afternoon: { time: "01:30 PM", plan: "Walk the UNESCO-sculpted Tegalalang rice terraces and visit artisan woodcarvers.", highlightSpot: "Tegalalang Rice Terraces" },
        evening: { time: "05:30 PM", plan: "Sunset stroll along the lush Campuhan Ridge Walk between two river valleys.", highlightSpot: "Campuhan Ridge Walk" },
        stay: "Boutique Jungle Pool Villa in Ubud",
        food: "Açaí smoothie bowl with dragonfruit, chia seeds, and raw honey",
        insiderSecret: "Visit Tirta Empul early in the morning before tourist buses arrive for peaceful spiritual energy."
      },
      {
        title: "The Thunderous Hidden Cascades of North Bali: Sekumpul",
        morning: { time: "07:30 AM", plan: "Scenic drive into the cool highland jungles of Munduk.", highlightSpot: "Munduk Mountain Passes" },
        afternoon: { time: "12:00 PM", plan: "Hike into the secret canyon of Sekumpul, Bali's most majestic 80-meter waterfall.", highlightSpot: "Sekumpul Secret Waterfall" },
        evening: { time: "04:30 PM", plan: "Visit the floating water temple Pura Ulun Danu on mist-covered Lake Beratan.", highlightSpot: "Pura Ulun Danu Bratan" },
        stay: "Boutique Jungle Pool Villa in Ubud",
        food: "Crispy duck (Bebek Betutu) slow-roasted in banana leaves with sambal matah",
        insiderSecret: "Bring waterproof shoes; you will wade through knee-deep clean mountain streams."
      },
      {
        title: "Sunrise Mount Batur Caldera Hike & Hot Springs",
        morning: { time: "02:30 AM", plan: "Guided headlamp trek up active Mount Batur volcano (1,717 m) to catch sunrise above clouds.", highlightSpot: "Mount Batur Caldera Sunrise" },
        afternoon: { time: "10:30 AM", plan: "Soak tired muscles in the natural thermal volcanic hot springs bordering Lake Batur.", highlightSpot: "Batur Natural Hot Springs" },
        evening: { time: "05:00 PM", plan: "Relaxing Balinese herbal body massage in Ubud town.", highlightSpot: "Ubud Wellness Spa" },
        stay: "Boutique Jungle Pool Villa in Ubud",
        food: "Volcanic steam-boiled eggs, fresh tropical fruit, and hot ginger tea",
        insiderSecret: "The summit can be chilly (14°C) before sunrise; pack a light fleece jacket."
      },
      {
        title: "Southwards to the Ocean Cliffs of Uluwatu",
        morning: { time: "09:30 AM", plan: "Transfer south to the dramatic limestone peninsula of Uluwatu.", highlightSpot: "Bukit Peninsula Scenic Highway" },
        afternoon: { time: "02:00 PM", plan: "Lounge on the white sands and turquoise surf of Padang Padang Beach.", highlightSpot: "Padang Padang Surf Cove" },
        evening: { time: "05:45 PM", plan: "Sunset Kecak fire dance overlooking the sheer 70-meter amphitheater cliffs of Uluwatu Temple.", highlightSpot: "Uluwatu Temple Cliff Amphitheater" },
        stay: "Clifftop Oceanfront Boutique Resort in Uluwatu",
        food: "Freshly caught Jimbaran-style grilled snapper with sweet chili glaze",
        insiderSecret: "Temple monkeys love sunglasses, hats, and shiny phone cases; secure them in your backpack."
      },
      {
        title: "Beach Clubs, World-Class Surfing & Farewell Feast",
        morning: { time: "09:00 AM", plan: "Relax at a secluded beach club cove with crystal tide pools and paddleboards.", highlightSpot: "Sundays Beach Club or Karma Cove" },
        afternoon: { time: "02:00 PM", plan: "Watch pro surfers carve massive reef breaks from the terraces of Single Fin.", highlightSpot: "Single Fin Uluwatu" },
        evening: { time: "06:30 PM", plan: "Grand farewell celebration dinner with panoramic Indian Ocean sunset.", highlightSpot: "Uluwatu Sunset Lounge" },
        stay: "Clifftop Oceanfront Boutique Resort",
        food: "Indonesian Rijsttafel banquet with yellow rice, beef rendang, and sate",
        insiderSecret: "The sunset at Uluwatu is among the top 5 most photographed sunsets in the world."
      },
      {
        title: "Artisan Souvenirs & Denpasar Departures",
        morning: { time: "09:30 AM", plan: "Morning swim in infinity pool followed by handcrafted silver jewelry shopping in Seminyak.", highlightSpot: "Artisan Boutiques" },
        afternoon: { time: "02:00 PM", plan: "Transfer to Ngurah Rai International Airport for flights back home.", highlightSpot: "DPS Airport" },
        evening: { time: "06:00 PM", plan: "Board your flight recharged with the spiritual energy of the Island of the Gods.", highlightSpot: "Flight Journey Home" },
        stay: "Return Journey Home",
        food: "Fresh tropical mango sticky rice before boarding",
        insiderSecret: "Arrive at DPS airport 3 hours before departure as international queues can be long."
      }
    ],
    essentialTips: [
      "Carry Visa on Arrival fee ($35 USD or card) and complete Indonesia electronic customs declaration (e-CD) online before flying.",
      "Wear temple-appropriate sarong and sash when visiting sacred holy sites (usually available at temple entrances).",
      "Drink only bottled or filtered water in Bali (avoid tap water)."
    ],
    packing: ["Light linen clothing", "Swimsuits & UV rashguard", "Water shoes with rubber grip", "Sunscreen Reef-Safe SPF 50+", "Universal travel adapter (Type C/F)"],
    matchingPackageId: "bali-waterfalls"
  }
};

export function generateCustomAiItinerary(req: AiTripRequest): AiGeneratedItinerary {
  const destKey = req.destination?.toLowerCase() || "";
  let matchedKey = "spiti";

  if (destKey.includes("meghalaya") || destKey.includes("shillong") || destKey.includes("cherrapunji") || destKey.includes("dawki")) {
    matchedKey = "meghalaya";
  } else if (destKey.includes("kerala") || destKey.includes("alleppey") || destKey.includes("varkala") || destKey.includes("munroe") || destKey.includes("backwater")) {
    matchedKey = "kerala";
  } else if (destKey.includes("rajasthan") || destKey.includes("jodhpur") || destKey.includes("jaisalmer") || destKey.includes("desert") || destKey.includes("jaipur")) {
    matchedKey = "rajasthan";
  } else if (destKey.includes("bali") || destKey.includes("indonesia") || destKey.includes("ubud") || destKey.includes("uluwatu")) {
    matchedKey = "bali";
  } else if (destKey.includes("spiti") || destKey.includes("ladakh") || destKey.includes("himachal") || destKey.includes("kaza") || destKey.includes("himalaya")) {
    matchedKey = "spiti";
  } else {
    // Default fallback smartly based on interests or random pick
    if (req.interests.some(i => i.toLowerCase().includes("beach") || i.toLowerCase().includes("surf") || i.toLowerCase().includes("coastal"))) {
      matchedKey = "kerala";
    } else if (req.interests.some(i => i.toLowerCase().includes("heritage") || i.toLowerCase().includes("culture") || i.toLowerCase().includes("desert"))) {
      matchedKey = "rajasthan";
    } else if (req.interests.some(i => i.toLowerCase().includes("waterfall") || i.toLowerCase().includes("forest") || i.toLowerCase().includes("caves"))) {
      matchedKey = "meghalaya";
    } else {
      matchedKey = "spiti";
    }
  }

  const kb = DESTINATION_KNOWLEDGE[matchedKey];
  const requestedDays = Math.max(3, Math.min(10, req.durationDays || 5));

  // Determine budget tier calculation
  const tierKey: "budget" | "comfort" | "luxury" = 
    req.budgetTier.includes("Backpacker") ? "budget" :
    req.budgetTier.includes("Luxury") ? "luxury" : "comfort";

  const stayDaily = kb.avgDailyStay[tierKey];
  const foodDaily = kb.foodDaily[tierKey];
  const transitDaily = kb.transitDaily;
  const activitiesDaily = kb.activitiesDaily;

  const totalStays = stayDaily * (requestedDays - 1);
  const totalTransit = transitDaily * requestedDays;
  const totalFood = foodDaily * requestedDays;
  const totalActivities = activitiesDaily * requestedDays;
  const contingency = Math.round((totalStays + totalTransit + totalFood + totalActivities) * 0.1);
  const totalPerPerson = totalStays + totalTransit + totalFood + totalActivities + contingency;

  // Build day-by-day plan tailored to requested days
  const slicedDays = kb.sampleDays.slice(0, requestedDays);
  // If requestedDays exceeds sampleDays length, repeat last day nicely as extra exploration
  while (slicedDays.length < requestedDays) {
    const extraDayIndex = slicedDays.length + 1;
    slicedDays.push({
      title: `Secret Trails & Hidden Valley Exploration`,
      morning: { time: "08:30 AM", plan: `Offbeat morning hike to untouched viewpoints with local storytellers.`, highlightSpot: `Secluded Mountain Ridge` },
      afternoon: { time: "01:00 PM", plan: `Leisurely picnic lunch with organic locally sourced ingredients.`, highlightSpot: `Local Organic Orchard` },
      evening: { time: "06:00 PM", plan: `Campfire acoustic music and traveler storytelling circle under starlit skies.`, highlightSpot: `Panchi Club Gathering Point` },
      stay: kb.stayTypes[tierKey],
      food: `Artisanal chef-crafted local specialties`,
      insiderSecret: `Take your time to soak in the quiet stillness before returning to city routines.`
    });
  }

  const tripTitle = `${requestedDays}-Day Custom ${req.groupType} Expedition to ${req.destination || kb.name.split(",")[0]}`;
  const vibeSummary = `Crafted for ${req.groupType} looking for ${req.pace.toLowerCase()} pacing with emphasis on ${req.interests.slice(0, 3).join(", ") || "adventure & culture"}.`;

  return {
    id: `ai-plan-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    tripTitle,
    destination: req.destination || kb.name,
    vibeSummary,
    matchScore: Math.floor(Math.random() * 5) + 95, // 95 - 99%
    estimatedBudget: {
      totalPerPerson,
      breakdown: {
        stays: totalStays,
        transit: totalTransit,
        foodAndDrinks: totalFood,
        activitiesAndPermits: totalActivities,
        contingency
      }
    },
    durationDays: requestedDays,
    groupType: req.groupType,
    bestTimeToTravel: kb.bestMonths,
    weatherAdvisory: kb.weatherAdvisory,
    highlights: kb.highlightSpots.slice(0, 5),
    days: slicedDays.map((d, idx) => ({
      day: idx + 1,
      title: d.title,
      morning: d.morning,
      afternoon: d.afternoon,
      evening: d.evening,
      recommendedStay: d.stay || kb.stayTypes[tierKey],
      foodRecommendation: d.food,
      insiderSecret: d.insiderSecret
    })),
    essentialTips: kb.essentialTips,
    packingChecklist: kb.packing,
    recommendedPanchiClubDeparture: kb.matchingPackageId
  };
}

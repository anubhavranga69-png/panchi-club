import { TravelPackage } from "@/types/travel";

export const TRAVEL_PACKAGES: TravelPackage[] = [
  {
    id: "spiti-circuit",
    slug: "spiti-valley-stargazing-expedition",
    title: "Adventures of Himalayan Monal",
    birdPersona: "Himalayan Monal",
    tagline: "Traverse high Himalayan mountain passes, thousand-year-old monasteries & galaxy-lit nights.",
    destination: "Spiti Valley, Himachal Pradesh",
    region: "Himalayas",
    durationDays: 7,
    durationNights: 6,
    pricePerPerson: 28500,
    originalPrice: 33000,
    rating: 4.95,
    reviewCount: 142,
    groupSize: "10-14 Explorers",
    difficulty: "Moderate",
    vibe: ["Stargazing", "Monasteries", "High Passes", "Offbeat", "Road Trip"],
    heroImage: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Journey into the cold desert mountain heart of Spiti. From the iconic Key Monastery perched on a rugged cliff to sending postcards from the world's highest post office in Hikkim, and camping under the Milky Way at Chandratal Lake, this is Panchi Club's signature Himalayan escape.",
    highlights: [
      "Witness sunrise and morning chimes at the 1,000-year-old Key Monastery",
      "Send handwritten postcards from Hikkim (14,567 ft) to loved ones",
      "Camp beside the crystal crescent waters of Chandratal Lake under the Milky Way",
      "Fossil hunting in the ancient ocean bed of Langza village beneath Mt. Chau Chau",
      "Cross Kunzum Pass (14,931 ft) with our seasoned mountain captains"
    ],
    itinerary: [
      {
        day: 1,
        title: "Shimla to Kalpa: Gateway to Kinnaur",
        location: "Kalpa, Kinnaur",
        activities: [
          "Morning rendezvous at Shimla railway/bus station",
          "Scenic mountain drive along the roaring Sutlej River through Kinnaur valley",
          "Sunset view of the sacred Kinner Kailash peak from Kalpa village",
          "Welcome dinner and trip briefing with your Panchi Club trip lead"
        ],
        mealsIncluded: ["Dinner"],
        stayType: "Kinnauri Boutique Wood & Stone Lodge",
        insiderTip: "Keep your warm fleece handy as evening temperatures drop rapidly once entering Kalpa.",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop"
      },
      {
        day: 2,
        title: "Kalpa to Tabo: Entering the Cold Mountain Realm",
        location: "Tabo, Spiti",
        activities: [
          "Witness golden morning light hitting Kinner Kailash",
          "Drive past Khab (confluence of Spiti & Sutlej rivers) and Nako Lake",
          "Visit the mummified monk at Gue village near Indo-Tibetan border",
          "Evening arrival at the ancient mud-brick village of Tabo"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Spitian Traditional Guesthouse in Tabo",
        insiderTip: "Drink lots of garlic soup and water today to aid high altitude acclimatization.",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800&auto=format&fit=crop"
      },
      {
        day: 3,
        title: "Tabo to Kaza via Dhankar Cliff Monastery",
        location: "Dhankar & Kaza",
        activities: [
          "Explore the UNESCO-listed 1,000-year-old Tabo Monastery caves and ancient frescoes",
          "Hike up to the breathtaking cliff-hanging Dhankar Gompa overlooking the valley confluence",
          "Optional short trek to pristine Dhankar High-Altitude Lake",
          "Arrive in Kaza, the bustling heartbeat of Spiti; explore local cafes"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Cozy Eco-Hotel / Homestay in Kaza",
        insiderTip: "Try the fresh sea buckthorn tea and butter tea in the local cafe in Kaza.",
        image: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?q=80&w=800&auto=format&fit=crop"
      },
      {
        day: 4,
        title: "High Village Circuit: Langza, Hikkim & Komic",
        location: "Langza & Hikkim",
        activities: [
          "Visit Langza guarded by the colossal golden Buddha statue overlooking the valley",
          "Search for marine cephalopod fossils dating back millions of years to the Tethys Sea",
          "Mail handwritten letters from Hikkim Post Office (World's Highest Post Office)",
          "Enjoy hot Thukpa and chai at Komic village (World's highest motorable village at 15,027 ft)",
          "Acoustic music and stargazing session by the bonfire"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Cozy Eco-Hotel in Kaza",
        insiderTip: "Bring your favorite addresses pre-written on a note to quickly fill your postcards at Hikkim.",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop"
      },
      {
        day: 5,
        title: "Key Monastery & Kibber to the Celestial Chandratal Lake",
        location: "Key Monastery & Chandratal",
        activities: [
          "Early morning meditation and hot chai with the monks at Key Monastery",
          "Drive through the famous Kibber wildlife sanctuary and Chicham Bridge (Asia's highest suspension bridge)",
          "Ascend the mighty Kunzum Pass (14,931 ft) and spin the sacred prayer stones",
          "Camp near the turquoise crescent waters of Chandratal Lake",
          "Late night astrophotography and Milky Way spotting"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Comfort Alpine Glamping Tents near Chandratal",
        insiderTip: "Chandratal night skies have Bortle class 1 darkness — keep camera tripods ready!",
        image: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?q=80&w=800&auto=format&fit=crop"
      },
      {
        day: 6,
        title: "Chandratal over Rohtang Pass to Manali",
        location: "Manali",
        activities: [
          "Early morning serene lake walk as reflection of snow peaks glints in Chandratal",
          "Traverse the legendary Batal-Gramphu river crossings (the ultimate Himalayan rally stretch)",
          "Cross the scenic Rohtang Pass or Atal Tunnel into the lush green cedar forests of Manali",
          "Celebration farewell dinner and storyteller circle in Old Manali"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Riverside Resort / Boutique Wooden Cottages in Old Manali",
        insiderTip: "Contrast of barren Spiti desert turning suddenly into lush green Kullu pines is magical.",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800&auto=format&fit=crop"
      },
      {
        day: 7,
        title: "Old Manali Cafes & Departures",
        location: "Manali",
        activities: [
          "Lazy morning breakfast, artisanal bakery visit in Old Manali",
          "Optional short hike to Jogini Waterfalls or Hadimba Temple",
          "Souvenir and apple jam hunting in local artisan bazaars",
          "Departures towards Chandigarh/Delhi with a lifetime of Panchi stories"
        ],
        mealsIncluded: ["Breakfast"],
        stayType: "Check-out / Journey Home",
        insiderTip: "Grab fresh mountain trout or baked apple crumble at Lazy Dog cafe before leaving.",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=800&auto=format&fit=crop"
      }
    ],
    inclusions: [
      "Comfortable 4x4 Mountain Cruiser / Tempo Traveller for the entire circuit",
      "6 nights stay in handpicked boutique homestays, lodges, and luxury alpine camp",
      "Breakfast and dinner throughout the expedition",
      "Experienced Panchi Club Expedition Captain & Local Spitian Guide",
      "Inner Line Permits & Forest Department fees",
      "First-aid kit with medical oxygen cylinder & pulse oximeters",
      "Panchi Club wanderer welcome kit, journal & stickers"
    ],
    exclusions: [
      "Transit to Shimla and from Manali",
      "Lunches & personal cafe expenses",
      "Personal travel insurance",
      "Anything not mentioned in inclusions"
    ],
    upcomingBatches: [
      { startDate: "15 Dec 2026", endDate: "21 Dec 2026", spotsRemaining: 3, status: "Almost Full" },
      { startDate: "05 Jan 2027", endDate: "11 Jan 2027", spotsRemaining: 6, status: "Filling Fast" },
      { startDate: "22 Jan 2027", endDate: "28 Jan 2027", spotsRemaining: 8, status: "Available" }
    ],
    meetingPoint: "Old Bus Stand / Mall Road, Shimla (07:00 AM Day 1)",
    fitnessLevel: "Moderate (High altitude tolerance recommended)",
    bestTimeToVisit: "May to October (Summer Circuit) & Dec to Feb (White Spiti Winter Expedition)"
  },
  {
    id: "meghalaya-roots",
    slug: "meghalaya-living-roots-and-canyons",
    title: "Adventures of Blyth's Tragopan",
    birdPersona: "Blyth's Tragopan",
    tagline: "Hike through lush rainforests, swim in emerald rivers & discover bio-engineered living bridges.",
    destination: "Cherrapunji, Dawki & Shnongpdeng, Meghalaya",
    region: "Northeast & Forests",
    durationDays: 6,
    durationNights: 5,
    pricePerPerson: 24500,
    originalPrice: 28000,
    rating: 4.98,
    reviewCount: 118,
    groupSize: "8-12 Explorers",
    difficulty: "Moderate",
    vibe: ["Waterfalls", "Living Bridges", "Cliff Jumping", "Caves", "Kayaking"],
    heroImage: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Step into the Abode of Clouds where indigenous Khasi tribes grow bridges out of living fig tree roots. Dip into the crystalline glass waters of the Umngot river in Shnongpdeng, cliff-jump into natural turquoise lagoon pools, and explore sacred moss-draped groves.",
    highlights: [
      "Trek 3,500 stone steps through misty jungle to the iconic Double Decker Living Root Bridge",
      "Swim in the rainbow waters of Rainbow Falls deep in the Nongriat rainforest",
      "Glass kayaking on the crystal clear waters of Umngot River in Shnongpdeng",
      "Explore the cavernous limestone passages of Arwah and Mawsmai caves",
      "Camp beside riverside bonfires with acoustic Khasi music under open skies"
    ],
    itinerary: [
      {
        day: 1,
        title: "Guwahati to Shillong: The Scotland of the East",
        location: "Shillong",
        activities: [
          "Meet at Guwahati Airport/Station and scenic drive past Umiam Lake",
          "Chai and momo halt overlooking the tranquil waters of Barapani",
          "Evening walk in Shillong's police bazaar and live music cafe hopping"
        ],
        mealsIncluded: ["Dinner"],
        stayType: "Heritage Pine Cottage in Shillong",
        insiderTip: "Try the smoked pork and black sesame chicken curry at a local Khasi eatery."
      },
      {
        day: 2,
        title: "Shillong to Sohra (Cherrapunji) Waterfalls & Canyons",
        location: "Cherrapunji",
        activities: [
          "Drive along the misty canyon ridges of Sohra",
          "Stand before the roaring Nohkalikai Falls (India's tallest plunge waterfall)",
          "Venture into Arwah Cave with natural fossils embedded in limestone walls",
          "Sunset over Seven Sisters Falls and canyon viewpoint"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Valley View Cliff Resort in Sohra",
        insiderTip: "Carry light rain poncho and waterproof phone pouch even in dry season."
      },
      {
        day: 3,
        title: "The Great Nongriat Rainforest & Double Decker Bridge Trek",
        location: "Nongriat",
        activities: [
          "Descend the 3,500 historic stone steps into the deep subtropical rainforest canyon",
          "Marvel at the bio-engineered Double Decker Living Root Bridge created over centuries",
          "Continue the hike to the secluded Rainbow Falls and swim in natural azure plunge pools",
          "Stay overnight deep in the jungle village surrounded by cicadas and fireflies"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Village Homestay in Nongriat",
        insiderTip: "Pack light in a small daypack for Nongriat; main luggage stays safe in Sohra."
      },
      {
        day: 4,
        title: "Ascent from Nongriat & Drive to Shnongpdeng River Camp",
        location: "Shnongpdeng, Dawki",
        activities: [
          "Gentle morning ascent through misty bamboo groves",
          "Scenic drive along the Bangladesh border plains to the Umngot River at Shnongpdeng",
          "Pitch riverside luxury tents on pristine riverbed pebbles",
          "Evening bonfire, grilled river fish/vegetables, and stargazing"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Riverside Glamping Tents on the Umngot River",
        insiderTip: "The river is so clear here that boats look like they are floating in mid-air!"
      },
      {
        day: 5,
        title: "Water Adventures: Cliff Jumping, Snorkeling & Mawlynnong",
        location: "Shnongpdeng & Mawlynnong",
        activities: [
          "Morning kayaking, snorkeling, and guided cliff jumping into Umngot river",
          "Visit Mawlynnong, recognized as Asia's Cleanest Village",
          "Walk on the Single Living Root Bridge at Riwai village",
          "Return to Shillong for farewell celebration night"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Pine Retreat in Shillong",
        insiderTip: "Don't miss the local honey and wild orange preserves made by village matriarchs."
      },
      {
        day: 6,
        title: "Grand Umiam Lake & Departures via Guwahati",
        location: "Guwahati",
        activities: [
          "Breakfast overlooking Shillong valley",
          "Visit Laitlum Canyons for breathtaking panoramic vistas of gorges",
          "Transfer back to Guwahati Airport for flights back home"
        ],
        mealsIncluded: ["Breakfast"],
        stayType: "Check-out / Journey Home",
        insiderTip: "Book evening flights from Guwahati (after 4 PM) for relaxed transit."
      }
    ],
    inclusions: [
      "All transfers in private vehicle throughout Meghalaya (Guwahati to Guwahati)",
      "5 nights accommodation in boutique stays, jungle homestay & riverside glamping",
      "Breakfast and dinner every day",
      "Certified local Khasi trekking guides & Panchi Club team captain",
      "Kayaking, boating gear & safety life jackets at Shnongpdeng",
      "All permits, entry fees & community environmental taxes"
    ],
    exclusions: [
      "Airfare/train fare to Guwahati",
      "Lunches and personal snacks",
      "Cliff jumping photography tip or personal adventure equipment rentals"
    ],
    upcomingBatches: [
      { startDate: "18 Dec 2026", endDate: "23 Dec 2026", spotsRemaining: 2, status: "Almost Full" },
      { startDate: "10 Jan 2027", endDate: "15 Jan 2027", spotsRemaining: 5, status: "Filling Fast" },
      { startDate: "01 Feb 2027", endDate: "06 Feb 2027", spotsRemaining: 8, status: "Available" }
    ],
    meetingPoint: "Guwahati Airport / Railway Station (10:30 AM Day 1)",
    fitnessLevel: "Moderate (Involves climbing stone stairs in rainforest)",
    bestTimeToVisit: "October to April (Crystal Clear Waters) & July to Sept (Monsoon Waterfalls)"
  },
  {
    id: "kerala-sensory",
    slug: "kerala-backwaters-and-varkala-cliff-retreat",
    title: "Adventures of Malabar Trogon",
    birdPersona: "Malabar Trogon",
    tagline: "Slow canoe journeys through silent canals, cliffside ocean sunsets & Ayurvedic coastal living.",
    destination: "Alleppey, Munroe Island & Varkala, Kerala",
    region: "Coastal & Islands",
    durationDays: 5,
    durationNights: 4,
    pricePerPerson: 21900,
    originalPrice: 25500,
    rating: 4.92,
    reviewCount: 96,
    groupSize: "8-12 Explorers",
    difficulty: "Easy / Leisure",
    vibe: ["Backwaters", "Sunset Cliffs", "Ayurveda", "Beaches", "Surfing"],
    heroImage: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Swap city rush for the gentle rhythm of God's Own Country. Glide on country wooden canoes through narrow backwater canals shaded by swaying palms, feast on traditional banana leaf sadhyas, and unwind atop the dramatic red laterite cliffs of Varkala overlooking the Arabian Sea.",
    highlights: [
      "Silent sunrise shikara and country boat paddling through village backwater canals",
      "Stay in an authentic heritage wooden home by the lagoon on Munroe Island",
      "Sunset yoga and cliffside cafe hopping on Varkala's North Cliff",
      "Introductory surfing lesson or SUP paddle on Black Sand Beach",
      "Authentic coastal seafood & plant-based culinary masterclass with a local family"
    ],
    itinerary: [
      {
        day: 1,
        title: "Kochi to Munroe Island Lagoon",
        location: "Munroe Island",
        activities: [
          "Meet in Kochi and scenic drive through coastal coconut groves",
          "Check in to our riverside heritage guesthouse on Munroe Island",
          "Sunset village walk through spice gardens and coir-weaving yards",
          "Traditional Kerala welcome dinner with fresh coconut curries and appams"
        ],
        mealsIncluded: ["Dinner"],
        stayType: "Riverside Heritage Homestay in Munroe Island",
        insiderTip: "Munroe Island is uncrowded and peaceful compared to commercial Alleppey hubs."
      },
      {
        day: 2,
        title: "Silent Sunrise Canoeing & Alleppey Backwater Cruise",
        location: "Alleppey & Munroe Island",
        activities: [
          "5:30 AM sunrise canoe journey deep into tiny mangrove canals where Kingfishers hunt",
          "Breakfast by the lagoon with steamed puttu and kadala curry",
          "Private traditional wooden houseboat sail across Vembanad Lake",
          "Afternoon toddy shop tasting and banana roast treat"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Lagoon View Boutique Cottage",
        insiderTip: "Watch out for migratory birds and Brahminy kites circling above the backwaters."
      },
      {
        day: 3,
        title: "Munroe Island to Varkala Clifftops",
        location: "Varkala Cliff",
        activities: [
          "Morning transfer to the legendary red cliffs of Varkala",
          "Check-in at our boho boutique resort overlooking the Arabian Sea",
          "Afternoon dip in Papanasam Beach (believed to cleanse life sins)",
          "Sunset gathering with acoustic music and fresh juice at clifftop cafe"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Clifftop Resort with Pool in Varkala",
        insiderTip: "Walk north towards Odayam beach for quieter sands and secluded sea glass."
      },
      {
        day: 4,
        title: "Surfing, Golden Sand Coves & Ayurvedic Rejuvenation",
        location: "Varkala & Edava Beach",
        activities: [
          "Morning beginner surf coaching or stand-up paddleboarding with ISA coaches",
          "Optional rejuvenating Ayurvedic Abhyanga herbal massage session",
          "Scooter or tuk-tuk ride to hidden Kappil Lake where the backwaters meet the sea",
          "Grand farewell beach seafood grill under the stars"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Clifftop Resort in Varkala",
        insiderTip: "Try the freshly caught grilled red snapper with lemon butter sauce at Darjeeling Cafe."
      },
      {
        day: 5,
        title: "Morning Ocean Dip & Trivandrum Departures",
        location: "Trivandrum",
        activities: [
          "Sunrise ocean swim or morning breathwork meditation on the sand",
          "Artisanal breakfast bowl and South Indian filter coffee",
          "Transfer to Trivandrum Airport / Railway Station for journeys back"
        ],
        mealsIncluded: ["Breakfast"],
        stayType: "Check-out / Journey Home",
        insiderTip: "Pick up hand-rolled Kerala incense and organic spices at Varkala cliff shops."
      }
    ],
    inclusions: [
      "All ground transportation in AC coach / private cruiser",
      "4 nights stay in heritage homestays and coastal clifftop boutique resorts",
      "Breakfast and dinner daily including authentic Sadhya",
      "Private guided sunrise canoe tour and houseboat cruise",
      "Beginner surf lesson equipment and certified instructor",
      "Panchi Club host & dedicated trip storyteller"
    ],
    exclusions: [
      "Travel to Kochi / from Trivandrum",
      "Lunches and cafe beverages",
      "Personal Ayurvedic treatments"
    ],
    upcomingBatches: [
      { startDate: "20 Dec 2026", endDate: "24 Dec 2026", spotsRemaining: 4, status: "Filling Fast" },
      { startDate: "14 Jan 2027", endDate: "18 Jan 2027", spotsRemaining: 7, status: "Available" },
      { startDate: "11 Feb 2027", endDate: "15 Feb 2027", spotsRemaining: 6, status: "Available" }
    ],
    meetingPoint: "Ernakulam South Railway Station / Kochi Airport (11:00 AM Day 1)",
    fitnessLevel: "Easy (Gentle leisure walks and water activities)",
    bestTimeToVisit: "November to March (Pleasant breeze and golden sunsets)"
  },
  {
    id: "rajasthan-caravans",
    slug: "rajasthan-royal-caravans-and-desert-nights",
    title: "Adventures of Great Indian Bustard",
    birdPersona: "Great Indian Bustard",
    tagline: "Wander through golden sand dunes, secret havelis, vibrant blue alleyways & royal folklore.",
    destination: "Jodhpur & Jaisalmer, Rajasthan",
    region: "Heritage & Deserts",
    durationDays: 6,
    durationNights: 5,
    pricePerPerson: 23500,
    originalPrice: 27000,
    rating: 4.94,
    reviewCount: 129,
    groupSize: "10-14 Explorers",
    difficulty: "Easy / Leisure",
    vibe: ["Desert Dunes", "Havelis", "Folk Music", "Heritage", "Camel Safari"],
    heroImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1609137144822-48227b3b3cb9?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Walk the blue ramparts of Mehrangarh, dive into spice-infused medieval bazaars, and ride across the golden sands of the Thar Desert to an offbeat camp far from tourist crowds. Nights are spent listening to soulful Kalbelia folk songs around a roaring desert fire under canopy of stars.",
    highlights: [
      "Rooftop sunset views of the Blue City beneath the mighty Mehrangarh Fort",
      "Deep Thar desert camel caravan & private 4x4 dune bashing at sunset",
      "Luxury desert tent camping under starlit skies with live Manganiyar musicians",
      "Explore the living Golden Fort of Jaisalmer and intricate carved Patwon ki Haveli",
      "Feast on authentic Rajasthani Dal Baati Churma, Ker Sangri and Laal Maas"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in the Sun City: Jodhpur",
        location: "Jodhpur",
        activities: [
          "Meet in Jodhpur and check into a 300-year-old restored heritage Haveli",
          "Walk through the narrow cobalt blue lanes of Navchokiya with local storytellers",
          "Sunset chai on the rooftop looking directly at illuminated Mehrangarh Fort",
          "Welcome dinner with traditional Marwari delicacies"
        ],
        mealsIncluded: ["Dinner"],
        stayType: "Heritage Haveli in the Old Blue City",
        insiderTip: "Bring your camera for golden hour portrait photography in the blue alleyways."
      },
      {
        day: 2,
        title: "Mehrangarh Fort & Stepwells of Jodhpur",
        location: "Jodhpur",
        activities: [
          "Explore the palatial chambers and royal weaponry of Mehrangarh Fort",
          "Visit the magnificent Toorji Ka Jhalra stepwell and boutique artisan shops",
          "Taste the famous Shahi Samosa and Makhaniya Lassi at the Clock Tower bazaar",
          "Evening storytelling session on the history of the Marwar warriors"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Heritage Haveli in Jodhpur",
        insiderTip: "Ask our guide about the hidden secret escape tunnels in the stepwell!"
      },
      {
        day: 3,
        title: "Jodhpur to the Golden Citadel of Jaisalmer",
        location: "Jaisalmer",
        activities: [
          "Scenic road trip across the Thar scrubland to the Golden City of Jaisalmer",
          "Check in inside the Sonar Qila (The Living Golden Fort)",
          "Walk the ancient sandstone ramparts where a quarter of the city still lives",
          "Rooftop sunset drinks overlooking the glowing yellow sandstone desert"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Golden Sandstone Boutique Hotel inside the Fort",
        insiderTip: "Jaisalmer Fort is the only living fort in India with thriving shops and families."
      },
      {
        day: 4,
        title: "Caravan into the Thar: Dunes, Camels & Starlit Fire",
        location: "Sam & Khuri Sand Dunes",
        activities: [
          "Visit the abandoned mysterious ghost village of Kuldhara",
          "Wander the lacework stone balconies of Patwon Ki Haveli",
          "Afternoon camel caravan trek deep into the undulating ripples of Thar desert dunes",
          "Spectacular desert sunset followed by folk dance and bonfire dinner under the stars"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Luxury Swiss Desert Tents with Private Verandahs",
        insiderTip: "The night temperature drops pleasantly; sit near the bonfire for Manganiyar music."
      },
      {
        day: 5,
        title: "Desert Sunrise & Return to Jaisalmer Oasis",
        location: "Gadisar Lake & Jaisalmer",
        activities: [
          "Wake up to quiet desert silence as the sun turns dunes into molten gold",
          "Traditional breakfast in the camp and return to Jaisalmer town",
          "Boating on the historic Gadisar Lake surrounded by cenotaphs and temples",
          "Farewell rooftop dinner party with Rajasthani live music"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Heritage Haveli in Jaisalmer",
        insiderTip: "Visit Gadisar Lake at late afternoon for best birdwatching and architecture reflections."
      },
      {
        day: 6,
        title: "Farewells & Departures",
        location: "Jaisalmer / Jodhpur",
        activities: [
          "Relaxed morning breakfast and souvenir shopping for camel leather goods and tie-dye",
          "Departures from Jaisalmer Station or shared transfer back to Jodhpur Airport"
        ],
        mealsIncluded: ["Breakfast"],
        stayType: "Check-out / Journey Home",
        insiderTip: "Buy authentic Ghotua Ladoo from the 100-year-old Dhanraj Ranmal sweets."
      }
    ],
    inclusions: [
      "AC Cruiser transport between Jodhpur and Jaisalmer and desert safari",
      "5 nights accommodation in heritage havelis and luxury desert camps",
      "Breakfast and dinner daily",
      "Desert camel ride, 4x4 dune jeep safari, and folk cultural evening",
      "Entry permits, monuments tickets & heritage walking tours",
      "Panchi Club Trip Leader & storyteller host"
    ],
    exclusions: [
      "Airfare/train fare to Jodhpur",
      "Lunches & alcoholic beverages",
      "Personal shopping"
    ],
    upcomingBatches: [
      { startDate: "12 Dec 2026", endDate: "17 Dec 2026", spotsRemaining: 5, status: "Filling Fast" },
      { startDate: "28 Dec 2026", endDate: "02 Jan 2027", spotsRemaining: 2, status: "Almost Full" },
      { startDate: "16 Jan 2027", endDate: "21 Jan 2027", spotsRemaining: 8, status: "Available" }
    ],
    meetingPoint: "Jodhpur Junction / Jodhpur Airport (12:00 PM Day 1)",
    fitnessLevel: "Easy (Suitable for all ages)",
    bestTimeToVisit: "October to March (Crisp desert winters and clear starry nights)"
  },
  {
    id: "bali-waterfalls",
    slug: "bali-secret-waterfalls-and-spiritual-ubud",
    title: "Adventures of Asian Paradise Flycatcher",
    birdPersona: "Asian Paradise Flycatcher",
    tagline: "Hidden jungle cascades, sacred water temples, sunrise volcano trek & ocean cliff clubs.",
    destination: "Ubud, Munduk & Uluwatu, Bali, Indonesia",
    region: "International Escapes",
    durationDays: 7,
    durationNights: 6,
    pricePerPerson: 48500,
    originalPrice: 56000,
    rating: 4.96,
    reviewCount: 88,
    groupSize: "8-12 Explorers",
    difficulty: "Moderate",
    vibe: ["Waterfalls", "Volcano Trek", "Yoga", "Beach Clubs", "Spiritual"],
    heroImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Experience the magic of the Island of the Gods. Skip the tourist traps and trek to secluded jungle waterfalls in Munduk, climb active Mt. Batur for a caldera sunrise, undergo traditional Melukat water purification at Tirta Empul, and watch sunset fire dances above the cliffs of Uluwatu.",
    highlights: [
      "Sunrise trek to the rim of active volcano Mt. Batur with breakfast cooked on volcanic steam",
      "Swim under the thunderous twin jungle waterfalls of Banyumala & Sekumpul",
      "Traditional Balinese holy spring water blessing (Melukat) at Tirta Empul",
      "Scooter through emerald Tegalalang rice terraces and organic coffee plantations",
      "Sunset Kecak fire dance on the edge of towering cliffs at Uluwatu Temple"
    ],
    itinerary: [
      {
        day: 1,
        title: "Denpasar Arrival & Ubud Jungle Welcome",
        location: "Ubud",
        activities: [
          "Arrive at Ngurah Rai International Airport and private transfer to Ubud",
          "Check into our private jungle villa surrounded by rice fields and tropical forest",
          "Evening welcome drink, balinese flower offerings and group circle",
          "Feast on authentic Nasi Campur and fresh tropical smoothie bowls"
        ],
        mealsIncluded: ["Dinner"],
        stayType: "Boutique Jungle Pool Villa in Ubud",
        insiderTip: "Grab an e-SIM at the airport or we will provide you one with high-speed data."
      },
      {
        day: 2,
        title: "Sacred Water Temples & Hidden Canyons",
        location: "Tirta Empul & Tegalalang",
        activities: [
          "Morning spiritual immersion at Tirta Empul holy water springs",
          "Scenic walk through the sculpted UNESCO rice terraces of Tegalalang",
          "Taste Luwak coffee and exotic spices at an agro-tourism retreat",
          "Evening cafe hopping and artisan market shopping in Ubud town"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Jungle Pool Villa in Ubud",
        insiderTip: "Wear comfortable sarong (provided at temple) for the water cleansing ritual."
      },
      {
        day: 3,
        title: "The Wild North: Sekumpul & Banyumala Waterfalls",
        location: "Munduk & Bedugul",
        activities: [
          "Day expedition into the cooler highland jungles of North Bali",
          "Trek down into the misty canyon of Sekumpul, considered Bali's most majestic waterfall",
          "Swim in the pristine natural turquoise pools of Banyumala Twin Falls",
          "Halt at the iconic floating water temple Pura Ulun Danu Bratan on Lake Beratan"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Jungle Pool Villa in Ubud",
        insiderTip: "Bring sturdy water shoes with grip for trekking across river stones."
      },
      {
        day: 4,
        title: "Sunrise Mount Batur Caldera Trek",
        location: "Mount Batur & Kintamani",
        activities: [
          "2:30 AM alpine start for the guided hike up active Mount Batur volcano (1,717 m)",
          "Watch the sun break through sea of clouds with view of Mount Agung and the ocean",
          "Enjoy boiled eggs cooked in natural volcanic steam vents",
          "Soak tired muscles in the natural volcanic hot springs beside Lake Batur",
          "Afternoon rest and Balinese massage in Ubud"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Jungle Pool Villa in Ubud",
        insiderTip: "The summit can be chilly (14°C) before dawn; layer up with a warm jacket."
      },
      {
        day: 5,
        title: "Ubud to Southern Ocean Cliffs: Uluwatu",
        location: "Uluwatu & Bingin",
        activities: [
          "Transfer south to the limestone cliff coast of the Bukit Peninsula",
          "Check in to ocean-view cliffside resort",
          "Relax at the white sands of Padang Padang or Bingin Beach",
          "Sunset Kecak fire and trance dance on the sheer amphitheater cliff of Uluwatu Temple"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Cliffside Ocean Resort in Uluwatu",
        insiderTip: "Beware of clever temple monkeys around Uluwatu; secure sunglasses and hats!"
      },
      {
        day: 6,
        title: "Beach Day, Surfers & Farewell Clifftop Celebration",
        location: "Uluwatu",
        activities: [
          "Morning beach lounge at Sundays Beach Club or Karma Beach cove",
          "Optional surf coaching for beginner and intermediate surfers",
          "Watch world-class surfers ride reef barrels from Single Fin terrace",
          "Farewell gala dinner with Indonesian banquet and club toast"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Cliffside Ocean Resort in Uluwatu",
        insiderTip: "Stay for sunset at Ulu Cliffhouse or Single Fin for unforgettable golden vibes."
      },
      {
        day: 7,
        title: "Balinese Blessings & Airport Departures",
        location: "Denpasar",
        activities: [
          "Slow morning breakfast overlooking the Indian Ocean",
          "Last-minute shopping for silver jewelry, sarongs, and organic cacao",
          "Private airport transfer to Denpasar (DPS) for onward flights"
        ],
        mealsIncluded: ["Breakfast"],
        stayType: "Check-out / Journey Home",
        insiderTip: "Check in 3 hours early at DPS airport during evening international rush."
      }
    ],
    inclusions: [
      "Airport transfers and private air-conditioned van for all excursions",
      "6 nights in 4-star boutique jungle pool villas & cliffside ocean resorts",
      "Breakfast every morning and curated gourmet dinners",
      "Mount Batur sunrise guided trek with flashlight, breakfast & hot springs pass",
      "All waterfall passes, temple entry tickets, and Kecak dance performance",
      "Panchi Club Trip Director & English-speaking local Balinese culture guide"
    ],
    exclusions: [
      "International flights to/from Denpasar Bali",
      "Indonesia Visa on Arrival ($35 USD) & Bali Tourist Tax ($10 USD)",
      "Lunches, beach club personal consumption, and alcoholic drinks"
    ],
    upcomingBatches: [
      { startDate: "15 Dec 2026", endDate: "21 Dec 2026", spotsRemaining: 3, status: "Almost Full" },
      { startDate: "08 Jan 2027", endDate: "14 Jan 2027", spotsRemaining: 5, status: "Filling Fast" },
      { startDate: "05 Feb 2027", endDate: "11 Feb 2027", spotsRemaining: 6, status: "Available" }
    ],
    meetingPoint: "Ngurah Rai International Airport (DPS), Bali (Anytime Day 1)",
    fitnessLevel: "Moderate (Involves sunrise volcano hike and waterfall walks)",
    bestTimeToVisit: "Year-round (Dry season April-October, lush waterfalls Nov-March)"
  },
  {
    id: "georgia-shikra",
    slug: "georgia-caucasus-adventures-of-shikra",
    title: "Adventures of Shikra",
    birdPersona: "Shikra",
    tagline: "Traverse the skies of the Greater Caucasus, ancient stone Svaneti towers & alpine glacier valleys.",
    destination: "Kazbegi, Svaneti & Tbilisi, Georgia",
    region: "International Escapes",
    durationDays: 8,
    durationNights: 7,
    pricePerPerson: 59500,
    originalPrice: 68000,
    rating: 4.97,
    reviewCount: 74,
    groupSize: "8-12 Explorers",
    difficulty: "Moderate",
    vibe: ["Caucasus Peaks", "Svaneti Towers", "Glaciers", "Wine Valleys", "Road Trip"],
    heroImage: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "Soar like the Shikra across the dramatic roof of Europe. Hike to the foot of Mt. Kazbek's Gergeti Trinity Church, wander medieval UNESCO watchtowers in Ushguli, and savor bubbling Khachapuri with 8,000-year-old traditional Qvevri wine.",
    highlights: [
      "Gergeti Trinity Church standing solitary against the icy 5,047m pyramid of Mt. Kazbek",
      "Off-road 4x4 expedition into Ushguli, Europe's highest continuously inhabited village",
      "Hike to the snout of Shkhara Glacier surrounded by alpine wildflower valleys",
      "Soak in historic natural sulfuric thermal baths in Old Tbilisi",
      "Private family feast (Supra) with a traditional Tamada toastmaster in Kakheti"
    ],
    itinerary: [
      {
        day: 1,
        title: "Tbilisi Arrival: The Bohemian Crossroads",
        location: "Old Tbilisi",
        activities: [
          "Meet in Tbilisi and check into our boutique artisan hotel",
          "Walk through the carved wooden balconies of the Old Town",
          "Cable car up to Narikala Fortress for sunset over the Mtkvari River",
          "Welcome Georgian Supra banquet with fresh Khinkali and Qvevri wine"
        ],
        mealsIncluded: ["Dinner"],
        stayType: "Boutique Heritage Hotel in Old Tbilisi",
        insiderTip: "Sip wine slowly; Georgian toasts are sacred cultural storytelling rituals."
      },
      {
        day: 2,
        title: "The Military Highway to Kazbegi & Gergeti Church",
        location: "Stepantsminda, Kazbegi",
        activities: [
          "Drive along the breathtaking Georgian Military Highway past Ananuri Fortress",
          "Cross Jvari Pass (2,379m) with dramatic views of Caucasus canyons",
          "Hike or 4x4 drive to Gergeti Trinity Church perched dramatically below Mt. Kazbek",
          "Evening bonfire overlooking the snowfields of Mt. Kazbek"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Mountain View Pine Lodge in Kazbegi",
        insiderTip: "Early morning sunrise turns Mt. Kazbek into burning golden crimson."
      },
      {
        day: 3,
        title: "Into the Untamed Highlands: Svaneti & Mestia",
        location: "Mestia, Svaneti",
        activities: [
          "Scenic mountain drive into the legendary highland region of Svaneti",
          "First glimpse of the famous medieval stone defense towers dating to the 9th century",
          "Explore the Svaneti History & Ethnography Museum and local artisan smiths",
          "Taste authentic Kubdari (Svan meat bread flavored with mountain cumin)"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Traditional Svan Stone Guesthouse in Mestia",
        insiderTip: "Svan salt is famous across the world; pick up a jar freshly made with wild mountain coriander."
      },
      {
        day: 4,
        title: "Ushguli & The Shkhara Glacier",
        location: "Ushguli (Europe's Highest Village)",
        activities: [
          "4x4 expedition to Ushguli (2,200m) beneath Mt. Shkhara",
          "Walk between ancient stone towers where blood feuds were resolved centuries ago",
          "Hike to the dramatic ice snout of Shkhara Glacier",
          "Overnight in a remote mountain hamlet surrounded by snowy peaks"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Rustic Mountain Homestay in Ushguli",
        insiderTip: "Night skies in Ushguli have zero light pollution — stargazing is otherworldly."
      },
      {
        day: 5,
        title: "Canyons of Martvili & Kutaisi Heritage",
        location: "Martvili & Kutaisi",
        activities: [
          "Descend towards western Georgia and boat through emerald Martvili Canyon",
          "Visit UNESCO Gelati Monastery, center of Georgia's Golden Age",
          "Evening wine tasting of Imeretian white wines in Kutaisi old town"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Vineyard Hotel in Kutaisi",
        insiderTip: "The boat ride in Martvili is serene; keep cameras in waterproof drybags."
      },
      {
        day: 6,
        title: "The Cradle of Wine: Kakheti & Signagi",
        location: "Kakheti Valley",
        activities: [
          "Cross to Kakheti, where wine has been fermented in clay Qvevri for 8,000 years",
          "Walk the medieval stone walls of Sighnaghi overlooking the Alazani Valley",
          "Private masterclass on making Churchkhela (walnut candy dipped in grape syrup)",
          "Sunset dinner in an organic vineyard"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Vineyard Estate in Kakheti",
        insiderTip: "Amber/orange wine made in clay pots is Georgia's UNESCO-recognized gift to humanity."
      },
      {
        day: 7,
        title: "Return to Tbilisi & Sulfur Baths Celebration",
        location: "Tbilisi",
        activities: [
          "Return to Tbilisi and soak tired muscles in historic royal sulfur bathhouses",
          "Flea market shopping at the Dry Bridge for vintage Soviet memorabilia and crafts",
          "Grand farewell feast with live polyphonic singing and heartfelt club toasts"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Boutique Hotel in Old Tbilisi",
        insiderTip: "Book a traditional Kisa scrub in the royal sulfur baths for glowing revival."
      },
      {
        day: 8,
        title: "Departures with Panchi Memories",
        location: "Tbilisi Airport",
        activities: [
          "Leisurely morning espresso at a bohemian courtyard cafe",
          "Airport transfers to Tbilisi International Airport (TBS)"
        ],
        mealsIncluded: ["Breakfast"],
        stayType: "Journey Home",
        insiderTip: "Pack cheese and churchkhela in your carry-on for delicious memories at home."
      }
    ],
    inclusions: [
      "All ground transit in 4x4 mountain cruisers throughout Georgia",
      "7 nights in boutique mountain lodges, Svaneti towers & vineyard estates",
      "Breakfast and traditional Supra dinners daily with local wines",
      "Private mountain guides, glacier trek permits, and canyon boat tickets",
      "Panchi Club Captain & English-speaking Georgian cultural host"
    ],
    exclusions: [
      "International flights to/from Tbilisi (TBS)",
      "Lunches and cafe snacks",
      "Travel insurance"
    ],
    upcomingBatches: [
      { startDate: "10 May 2027", endDate: "17 May 2027", spotsRemaining: 4, status: "Filling Fast" },
      { startDate: "15 Jun 2027", endDate: "22 Jun 2027", spotsRemaining: 6, status: "Available" }
    ],
    meetingPoint: "Tbilisi International Airport (TBS), Georgia",
    fitnessLevel: "Moderate (Mountain day hikes and cobblestone walking)",
    bestTimeToVisit: "May to October (Wildflower meadows and open high mountain passes)"
  },
  {
    id: "gokarna-trail",
    slug: "gokarna-beach-trek-and-netrani-scuba",
    title: "Adventures of Sea Eagle",
    birdPersona: "White-bellied Sea Eagle",
    tagline: "Hike over ocean cliffs from beach to beach, camp under stars & discover bioluminescent tides.",
    destination: "Gokarna & Honnavar, Karnataka",
    region: "Coastal & Islands",
    durationDays: 4,
    durationNights: 3,
    pricePerPerson: 14500,
    originalPrice: 17500,
    rating: 4.90,
    reviewCount: 165,
    groupSize: "10-16 Explorers",
    difficulty: "Easy / Leisure",
    vibe: ["Beach Trek", "Cliff Hikes", "Campfire", "Sunset Cafes", "Boating"],
    heroImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop"
    ],
    overview: "For weekend wanderers and coastal souls! Traverse the rugged cliff trails linking Gokarna's 5 famous beaches: Belekan, Paradise, Half Moon, Om, and Kudle. Watch dolphins play in the surf, sip fresh coconut water in cliffside shacks, and boat through the silent mangroves of Honnavar.",
    highlights: [
      "Complete the famous 5-Beach Cliff Trek crossing rocky headlands",
      "Camp right on the sand of Paradise Beach under the coastal stars",
      "Boat ride through the dense mangrove channels of the Sharavati Backwaters in Honnavar",
      "Night walk to witness occasional glowing bioluminescent phytoplankton in the waves",
      "Explore the majestic 123-foot Shiva statue perched into the sea at Murudeshwar"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Gokarna & Kudle Beach Sunset",
        location: "Gokarna",
        activities: [
          "Meet in Gokarna / Kumta and check in to our beachside cottages on Kudle",
          "Relaxed afternoon on the golden sands of Kudle Beach",
          "Spectacular ocean sunset and beach cafe dinner with live acoustic music"
        ],
        mealsIncluded: ["Dinner"],
        stayType: "Beachside Cottages near Kudle Beach",
        insiderTip: "Try the wood-fired thin crust pizza and Nutella banana pancake at Sunset Cafe."
      },
      {
        day: 2,
        title: "The Legendary 5-Beach Cliff Trek",
        location: "Paradise, Half Moon, Om & Kudle",
        activities: [
          "Start early from Belekan Beach and hike up the coastal granite rocks",
          "Scramble down to secluded Paradise Beach, accessible only by foot or boat",
          "Continue over headland to crescent-shaped Half Moon Beach",
          "Reach the famous Om Beach shaped like the sacred symbol 'ॐ'",
          "Dolphin spotting boat ride and sunset bonfire at the camp"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Eco Beach Tents / Cottages",
        insiderTip: "Wear shoes with good grip on rocks; carry minimum 2 liters of water."
      },
      {
        day: 3,
        title: "Honnavar Mangroves & Murudeshwar Sea Temple",
        location: "Honnavar & Murudeshwar",
        activities: [
          "Drive to Honnavar and board traditional wooden boats through dense mangrove forests",
          "Walk on the long wooden boardwalk stretching across the Sharavati estuary",
          "Visit the colossal Murudeshwar temple surrounded on three sides by Arabian Sea",
          "Return to Gokarna for farewell beach celebration"
        ],
        mealsIncluded: ["Breakfast", "Dinner"],
        stayType: "Beachside Cottages",
        insiderTip: "Climb the 18th floor lift of Raja Gopura at Murudeshwar for 360-degree ocean views."
      },
      {
        day: 4,
        title: "Mirjan Fort & Departures",
        location: "Kumta & Gokarna",
        activities: [
          "Morning swim in the sea followed by hearty South Indian breakfast",
          "Explore the mossy battlements and secret chambers of 16th-century Mirjan Fort",
          "Departures from Gokarna Road or Kumta railway stations"
        ],
        mealsIncluded: ["Breakfast"],
        stayType: "Check-out / Journey Home",
        insiderTip: "Pick up local cashew nuts and kokum syrup from Kumta town before boarding."
      }
    ],
    inclusions: [
      "All local transfers between Gokarna, Honnavar, and Murudeshwar",
      "3 nights stay in beach cottages and eco tents",
      "Breakfast and dinner daily",
      "Experienced trek guide & Panchi Club host",
      "Honnavar mangrove boat safari and dolphin boat tickets",
      "All entry fees and permits"
    ],
    exclusions: [
      "Travel from your hometown to Gokarna / Kumta",
      "Lunches and beach cafe beverages",
      "Scuba diving upgrade (optional at Netrani)"
    ],
    upcomingBatches: [
      { startDate: "11 Dec 2026", endDate: "14 Dec 2026", spotsRemaining: 6, status: "Filling Fast" },
      { startDate: "25 Dec 2026", endDate: "28 Dec 2026", spotsRemaining: 2, status: "Almost Full" },
      { startDate: "08 Jan 2027", endDate: "11 Jan 2027", spotsRemaining: 8, status: "Available" }
    ],
    meetingPoint: "Gokarna Road Railway Station / Bus Stand (09:00 AM Day 1)",
    fitnessLevel: "Easy to Moderate (3-4 hour scenic cliff trek)",
    bestTimeToVisit: "October to March (Ideal beach weather and calm waters)"
  }
];

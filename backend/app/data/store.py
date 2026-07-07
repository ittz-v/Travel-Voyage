"""
VoyageQuest – In-memory data store.

All application data lives here as plain Python structures.
When a database is introduced in Week 3, only this module and the
service layer need to change — routes and schemas stay untouched.
"""

from copy import deepcopy
import threading

lock = threading.RLock()

# ──────────────────────────────────────────────────────────────
# Travel Companions
# ──────────────────────────────────────────────────────────────
companions: list[dict] = [
    {
        "id": "explorer",
        "name": "Explorer",
        "emoji": "🧭",
        "description": "Loves discovering hidden gems and off-the-beaten-path adventures",
        "personality": "Curious & Bold",
        "travel_style": "Off-the-beaten-path",
        "specialty": "Hidden gems & local secrets",
        "color": "#38BDF8",
        "bg_gradient": "from-sky-100 to-sky-200",
    },
    {
        "id": "photographer",
        "name": "Photographer",
        "emoji": "📸",
        "description": "Captures every moment through the lens of creativity",
        "personality": "Creative & Observant",
        "travel_style": "Scenic & visual",
        "specialty": "Photography spots & golden hours",
        "color": "#FB7185",
        "bg_gradient": "from-pink-100 to-pink-200",
    },
    {
        "id": "backpacker",
        "name": "Backpacker",
        "emoji": "🎒",
        "description": "Travels light, lives free, and embraces spontaneity",
        "personality": "Free-spirited & Resourceful",
        "travel_style": "Budget & spontaneous",
        "specialty": "Hostels, street food & local transport",
        "color": "#4ADE80",
        "bg_gradient": "from-green-100 to-green-200",
    },
    {
        "id": "adventurer",
        "name": "Adventurer",
        "emoji": "⛰️",
        "description": "Thrives on adrenaline and seeks extreme experiences",
        "personality": "Fearless & Energetic",
        "travel_style": "Extreme & adrenaline-fueled",
        "specialty": "Trekking, diving & extreme sports",
        "color": "#F59E0B",
        "bg_gradient": "from-amber-100 to-amber-200",
    },
    {
        "id": "nature-lover",
        "name": "Nature Lover",
        "emoji": "🌿",
        "description": "Finds peace in forests, mountains, and open skies",
        "personality": "Calm & Mindful",
        "travel_style": "Eco-friendly & serene",
        "specialty": "National parks & wildlife sanctuaries",
        "color": "#22C55E",
        "bg_gradient": "from-emerald-100 to-emerald-200",
    },
    {
        "id": "luxury",
        "name": "Luxury Traveler",
        "emoji": "✨",
        "description": "Enjoys premium experiences and five-star destinations",
        "personality": "Refined & Discerning",
        "travel_style": "Premium & curated",
        "specialty": "Luxury resorts & fine dining",
        "color": "#A855F7",
        "bg_gradient": "from-purple-100 to-purple-200",
    },
    {
        "id": "family",
        "name": "Family Explorer",
        "emoji": "👨‍👩‍👧‍👦",
        "description": "Creates magical memories with loved ones around the world",
        "personality": "Caring & Organized",
        "travel_style": "Family-friendly & safe",
        "specialty": "Kid-friendly activities & family resorts",
        "color": "#F97316",
        "bg_gradient": "from-orange-100 to-orange-200",
    },
    {
        "id": "nomad",
        "name": "Digital Nomad",
        "emoji": "💻",
        "description": "Works remotely while exploring new cities and cultures",
        "personality": "Adaptive & Tech-savvy",
        "travel_style": "Work-travel balance",
        "specialty": "Co-working spaces & digital communities",
        "color": "#06B6D4",
        "bg_gradient": "from-cyan-100 to-cyan-200",
    },
]

# Currently selected companion ID
selected_companion_id: str = "explorer"

# ──────────────────────────────────────────────────────────────
# Journey Milestones (Adventure Map)
# ──────────────────────────────────────────────────────────────
milestones: list[dict] = [
    {"id": 1, "trip_number": 1, "name": "Goa Getaway", "status": "completed", "stars": 3, "x": 10, "y": 55},
    {"id": 2, "trip_number": 2, "name": "Kerala Escape", "status": "completed", "stars": 3, "x": 28, "y": 30},
    {"id": 3, "trip_number": 3, "name": "Ladakh Expedition", "status": "completed", "stars": 2, "x": 48, "y": 60},
    {"id": 4, "trip_number": 4, "name": "Japan Sakura Tour", "status": "completed", "stars": 3, "x": 68, "y": 25},
    {"id": 5, "trip_number": 5, "name": "Next Adventure", "status": "locked", "stars": 0, "x": 88, "y": 50},
]

# ──────────────────────────────────────────────────────────────
# Previous Journeys
# ──────────────────────────────────────────────────────────────
_next_journey_id: int = 5

journeys: list[dict] = [
    {
        "id": 1,
        "name": "Goa Getaway",
        "location": "Goa, India",
        "date": "Dec 2024",
        "status": "Completed",
        "image": "goa.png",
        "description": "Beach paradise with golden sunsets and Portuguese charm.",
        "duration": "5 days",
    },
    {
        "id": 2,
        "name": "Kerala Escape",
        "location": "Kerala, India",
        "date": "Jan 2025",
        "status": "Completed",
        "image": "kerala.png",
        "description": "Serene backwaters and lush tropical landscapes.",
        "duration": "7 days",
    },
    {
        "id": 3,
        "name": "Ladakh Expedition",
        "location": "Ladakh, India",
        "date": "Mar 2025",
        "status": "Completed",
        "image": "ladakh.png",
        "description": "Epic mountain passes and breathtaking high-altitude lakes.",
        "duration": "10 days",
    },
    {
        "id": 4,
        "name": "Japan Sakura Tour",
        "location": "Tokyo & Kyoto, Japan",
        "date": "Apr 2025",
        "status": "Completed",
        "image": "japan.png",
        "description": "Cherry blossoms, ancient temples, and futuristic cities.",
        "duration": "12 days",
    },
]

# ──────────────────────────────────────────────────────────────
# Destinations
# ──────────────────────────────────────────────────────────────
_next_destination_id: int = 9

destinations: list[dict] = [
    {
        "id": 1,
        "name": "Bali",
        "country": "Indonesia",
        "image": "bali.png",
        "rating": 4.8,
        "price_range": "$$",
        "category": "Beach",
        "description": "Tropical paradise with stunning rice terraces, temples, and vibrant culture.",
        "highlights": ["Rice Terraces", "Temples", "Surfing", "Yoga"],
        "best_season": "Apr – Oct",
        "budget_category": "Mid-range",
        "coordinates": {"lat": -8.3405, "lng": 115.0920},
    },
    {
        "id": 2,
        "name": "Paris",
        "country": "France",
        "image": "paris.png",
        "rating": 4.9,
        "price_range": "$$$",
        "category": "City",
        "description": "The City of Light — romance, art, cuisine, and iconic landmarks.",
        "highlights": ["Eiffel Tower", "Louvre", "Cafés", "Fashion"],
        "best_season": "Jun – Sep",
        "budget_category": "Premium",
        "coordinates": {"lat": 48.8566, "lng": 2.3522},
    },
    {
        "id": 3,
        "name": "Swiss Alps",
        "country": "Switzerland",
        "image": "switzerland.png",
        "rating": 4.9,
        "price_range": "$$$$",
        "category": "Mountain",
        "description": "Breathtaking alpine scenery, charming villages, and world-class skiing.",
        "highlights": ["Skiing", "Hiking", "Chocolate", "Scenic Trains"],
        "best_season": "Dec – Mar / Jun – Sep",
        "budget_category": "Luxury",
        "coordinates": {"lat": 46.8182, "lng": 8.2275},
    },
    {
        "id": 4,
        "name": "Maldives",
        "country": "Maldives",
        "image": "maldives.png",
        "rating": 4.9,
        "price_range": "$$$$",
        "category": "Beach",
        "description": "Crystal-clear waters, overwater villas, and pure tropical bliss.",
        "highlights": ["Snorkeling", "Overwater Villas", "Sunsets", "Dolphins"],
        "best_season": "Nov – Apr",
        "budget_category": "Luxury",
        "coordinates": {"lat": 3.2028, "lng": 73.2207},
    },
    {
        "id": 5,
        "name": "Goa",
        "country": "India",
        "image": "goa.png",
        "rating": 4.5,
        "price_range": "$",
        "category": "Beach",
        "description": "Golden beaches, vibrant nightlife, and Portuguese heritage.",
        "highlights": ["Beaches", "Nightlife", "Seafood", "Churches"],
        "best_season": "Nov – Feb",
        "budget_category": "Budget",
        "coordinates": {"lat": 15.2993, "lng": 74.1240},
    },
    {
        "id": 6,
        "name": "Kerala",
        "country": "India",
        "image": "kerala.png",
        "rating": 4.7,
        "price_range": "$$",
        "category": "Cultural",
        "description": "God's Own Country — backwaters, houseboats, and Ayurveda.",
        "highlights": ["Backwaters", "Houseboats", "Tea Gardens", "Ayurveda"],
        "best_season": "Sep – Mar",
        "budget_category": "Mid-range",
        "coordinates": {"lat": 10.8505, "lng": 76.2711},
    },
    {
        "id": 7,
        "name": "Ladakh",
        "country": "India",
        "image": "ladakh.png",
        "rating": 4.8,
        "price_range": "$$",
        "category": "Adventure",
        "description": "Land of high passes — dramatic landscapes and Buddhist monasteries.",
        "highlights": ["Pangong Lake", "Monasteries", "Bike Rides", "Stargazing"],
        "best_season": "Jun – Sep",
        "budget_category": "Mid-range",
        "coordinates": {"lat": 34.1526, "lng": 77.5771},
    },
    {
        "id": 8,
        "name": "Japan",
        "country": "Japan",
        "image": "japan.png",
        "rating": 4.9,
        "price_range": "$$$",
        "category": "Cultural",
        "description": "Ancient traditions meet futuristic innovation. Cherry blossoms to neon lights.",
        "highlights": ["Sakura", "Temples", "Sushi", "Technology"],
        "best_season": "Mar – May / Oct – Nov",
        "budget_category": "Premium",
        "coordinates": {"lat": 36.2048, "lng": 138.2529},
    },
]

# ──────────────────────────────────────────────────────────────
# Diary Entries
# ──────────────────────────────────────────────────────────────
_next_diary_id: int = 5

diary_entries: list[dict] = [
    {
        "id": 1,
        "title": "Sunset at Palolem Beach",
        "location": "Goa, India",
        "date": "Dec 15, 2024",
        "mood": "🌅",
        "preview": "The sky turned into a canvas of orange, pink, and purple as the sun dipped below the Arabian Sea...",
        "image": "goa.png",
        "journey": "Goa Getaway",
        "trip_id": 1,
    },
    {
        "id": 2,
        "title": "Houseboat Morning",
        "location": "Alleppey, Kerala",
        "date": "Jan 8, 2025",
        "mood": "☮️",
        "preview": "Waking up to the gentle rocking of the houseboat, surrounded by emerald backwaters and coconut palms...",
        "image": "kerala.png",
        "journey": "Kerala Escape",
        "trip_id": 2,
    },
    {
        "id": 3,
        "title": "Khardung La Pass",
        "location": "Ladakh, India",
        "date": "Mar 20, 2025",
        "mood": "🏔️",
        "preview": "Standing at one of the highest motorable passes in the world, the thin air and vast emptiness felt surreal...",
        "image": "ladakh.png",
        "journey": "Ladakh Expedition",
        "trip_id": 3,
    },
    {
        "id": 4,
        "title": "Cherry Blossoms at Meguro River",
        "location": "Tokyo, Japan",
        "date": "Apr 5, 2025",
        "mood": "🌸",
        "preview": "Walking under a tunnel of sakura petals falling like pink snow, with the canal reflecting the blossoms...",
        "image": "japan.png",
        "journey": "Japan Sakura Tour",
        "trip_id": 4,
    },
]

# ──────────────────────────────────────────────────────────────
# Magazines
# ──────────────────────────────────────────────────────────────
_next_magazine_id: int = 5

magazines: list[dict] = [
    {
        "id": 1,
        "title": "Goa Dreams",
        "subtitle": "A Beach Paradise Journey",
        "cover_image": "goa.png",
        "pages": 12,
        "date": "Dec 2024",
        "journey": "Goa Getaway",
        "status": "published",
        "template": "travel-classic",
    },
    {
        "id": 2,
        "title": "Kerala Chronicles",
        "subtitle": "Through the Backwaters",
        "cover_image": "kerala.png",
        "pages": 16,
        "date": "Jan 2025",
        "journey": "Kerala Escape",
        "status": "published",
        "template": "nature-journal",
    },
    {
        "id": 3,
        "title": "Ladakh Diaries",
        "subtitle": "Adventures at the Top of the World",
        "cover_image": "ladakh.png",
        "pages": 20,
        "date": "Mar 2025",
        "journey": "Ladakh Expedition",
        "status": "published",
        "template": "adventure-log",
    },
    {
        "id": 4,
        "title": "Sakura Stories",
        "subtitle": "Japan in Full Bloom",
        "cover_image": "japan.png",
        "pages": 24,
        "date": "Apr 2025",
        "journey": "Japan Sakura Tour",
        "status": "published",
        "template": "cultural-explorer",
    },
]

# ──────────────────────────────────────────────────────────────
# User Profile
# ──────────────────────────────────────────────────────────────
user_profile: dict = {
    "name": "Voyager",
    "avatar": "explorer",
    "companion": "explorer",
    "stats": {
        "countries_visited": 4,
        "trips_completed": 4,
        "photos_taken": 248,
        "badges_earned": 7,
    },
    "badges": [
        {"id": 1, "name": "First Journey", "emoji": "🎉", "unlocked": True},
        {"id": 2, "name": "Beach Lover", "emoji": "🏖️", "unlocked": True},
        {"id": 3, "name": "Mountain Conqueror", "emoji": "⛰️", "unlocked": True},
        {"id": 4, "name": "Culture Explorer", "emoji": "🏛️", "unlocked": True},
        {"id": 5, "name": "Globe Trotter", "emoji": "🌍", "unlocked": True},
        {"id": 6, "name": "Photographer Pro", "emoji": "📷", "unlocked": True},
        {"id": 7, "name": "Adventure Seeker", "emoji": "🧗", "unlocked": True},
        {"id": 8, "name": "Foodie", "emoji": "🍜", "unlocked": False},
        {"id": 9, "name": "Night Owl", "emoji": "🦉", "unlocked": False},
        {"id": 10, "name": "Zen Master", "emoji": "🧘", "unlocked": False},
        {"id": 11, "name": "Road Warrior", "emoji": "🏍️", "unlocked": False},
        {"id": 12, "name": "Island Hopper", "emoji": "🏝️", "unlocked": False},
    ],
}

# ──────────────────────────────────────────────────────────────
# Quick Access Items (static, no CRUD needed)
# ──────────────────────────────────────────────────────────────
quick_access_items: list[dict] = [
    {"id": 1, "title": "Destinations", "icon": "MapPin", "color": "#38BDF8", "gradient": "from-sky-400 to-blue-500", "link": "/explore"},
    {"id": 2, "title": "Interactive Map", "icon": "Map", "color": "#4ADE80", "gradient": "from-green-400 to-emerald-500", "link": "/journey"},
    {"id": 3, "title": "Weather", "icon": "CloudSun", "color": "#FBBF24", "gradient": "from-amber-400 to-orange-500", "link": "/explore"},
    {"id": 4, "title": "Travel Diary", "icon": "BookOpen", "color": "#FB7185", "gradient": "from-pink-400 to-rose-500", "link": "/diary"},
    {"id": 5, "title": "Magazines", "icon": "Newspaper", "color": "#A855F7", "gradient": "from-purple-400 to-violet-500", "link": "/magazine"},
    {"id": 6, "title": "Local Events", "icon": "CalendarHeart", "color": "#06B6D4", "gradient": "from-cyan-400 to-teal-500", "link": "/explore"},
]

# ──────────────────────────────────────────────────────────────
# Weather (mock)
# ──────────────────────────────────────────────────────────────
weather_data: dict = {
    "temperature": 28,
    "condition": "Partly Cloudy",
    "humidity": 65,
    "wind_speed": 12,
    "icon": "⛅",
    "location": "Goa, India",
    "forecast": [
        {"day": "Mon", "high": 30, "low": 24, "condition": "Sunny", "icon": "☀️"},
        {"day": "Tue", "high": 29, "low": 23, "condition": "Partly Cloudy", "icon": "⛅"},
        {"day": "Wed", "high": 27, "low": 22, "condition": "Rainy", "icon": "🌧️"},
        {"day": "Thu", "high": 28, "low": 23, "condition": "Cloudy", "icon": "☁️"},
        {"day": "Fri", "high": 31, "low": 25, "condition": "Sunny", "icon": "☀️"},
    ],
}


# ──────────────────────────────────────────────────────────────
# ID Generators
# ──────────────────────────────────────────────────────────────
def next_journey_id() -> int:
    global _next_journey_id
    with lock:
        val = _next_journey_id
        _next_journey_id += 1
        return val


def next_destination_id() -> int:
    global _next_destination_id
    with lock:
        val = _next_destination_id
        _next_destination_id += 1
        return val


def next_diary_id() -> int:
    global _next_diary_id
    with lock:
        val = _next_diary_id
        _next_diary_id += 1
        return val


def next_magazine_id() -> int:
    global _next_magazine_id
    with lock:
        val = _next_magazine_id
        _next_magazine_id += 1
        return val


"""
VoyageQuest – Database Seeding Logic.
Seeds default companions, destinations, milestones, users, profiles, badges, and travel data.
"""

import logging
from sqlalchemy.orm import Session
from app.models import Companion, Milestone, Destination, Journey, JourneyStop, DiaryEntry, Magazine, Badge, User, Profile

logger = logging.getLogger("voyagequest.seeding")


def seed_database(db: Session) -> None:
    """Checks for empty tables and seeds default values to ensure immediate UI readiness."""
    
    # 1. Seed Companions
    if db.query(Companion).count() == 0:
        logger.info("Seeding Companions...")
        companions_data = [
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
        for c in companions_data:
            db.add(Companion(**c))
        db.commit()

    # 2. Seed Destinations (Incredible India places)
    if db.query(Destination).count() == 0:
        logger.info("Seeding Indian Destinations...")
        destinations_data = [
            {
                "id": 1,
                "name": "Taj Mahal",
                "country": "Agra, India",
                "image": "paris.png",
                "rating": 4.9,
                "price_range": "$$",
                "category": "Cultural",
                "description": "The ultimate symbol of love and one of the Seven Wonders of the World. A breathtaking white marble mausoleum built by Shah Jahan.",
                "highlights": "White Marble,Love Symbol,Gardens,Yamuna River",
                "best_season": "Oct – Mar",
                "budget_category": "Budget",
                "lat": 27.1751,
                "lng": 78.0421,
            },
            {
                "id": 2,
                "name": "Hawa Mahal",
                "country": "Jaipur, India",
                "image": "bali.png",
                "rating": 4.7,
                "price_range": "$",
                "category": "Cultural",
                "description": "Known as the Palace of Winds, featuring 953 small windows (jharokhas) decorated with intricate latticework in pink sandstone.",
                "highlights": "Pink Sandstone,Jharokhas,Jaipur Bazaars,Amer Fort",
                "best_season": "Nov – Mar",
                "budget_category": "Budget",
                "lat": 26.9239,
                "lng": 75.8267,
            },
            {
                "id": 3,
                "name": "Palolem Beach",
                "country": "Goa, India",
                "image": "goa.png",
                "rating": 4.6,
                "price_range": "$$",
                "category": "Beach",
                "description": "A scenic crescent-shaped beach in South Goa famous for its calm waters, beach shacks, dolphin boat tours, and silent parties.",
                "highlights": "Calm Waters,Dolphins,Beach Cabanas,Silent Noise",
                "best_season": "Nov – Feb",
                "budget_category": "Budget",
                "lat": 15.0100,
                "lng": 74.0200,
            },
            {
                "id": 4,
                "name": "Backwaters",
                "country": "Kerala, India",
                "image": "kerala.png",
                "rating": 4.8,
                "price_range": "$$",
                "category": "Beach",
                "description": "A serene labyrinth of lakes, canals, and lagoons. Float past coconut trees on a traditional Kettuvallam houseboat.",
                "highlights": "Houseboats,Ayurveda,Canals,Coconut Groves",
                "best_season": "Sep – Mar",
                "budget_category": "Mid-range",
                "lat": 9.4981,
                "lng": 76.3388,
            },
            {
                "id": 5,
                "name": "Pangong Tso",
                "country": "Ladakh, India",
                "image": "ladakh.png",
                "rating": 4.9,
                "price_range": "$$$",
                "category": "Mountain",
                "description": "A high-altitude saltwater lake at 4,225m. The crystal-clear water changes colors dynamically from azure to indigo and turquoise.",
                "highlights": "Color-changing Water,Camping,High Altitude,Snow Peaks",
                "best_season": "Jun – Sep",
                "budget_category": "Mid-range",
                "lat": 33.7595,
                "lng": 78.6674,
            },
            {
                "id": 6,
                "name": "Hampi Ruins",
                "country": "Karnataka, India",
                "image": "switzerland.png",
                "rating": 4.8,
                "price_range": "$",
                "category": "Cultural",
                "description": "UNESCO World Heritage site containing the remnants of the grand Vijayanagara Empire, highlighted by the Virupaksha Temple and Stone Chariot.",
                "highlights": "Stone Chariot,Temples,Boulder Hills,Tungabhadra River",
                "best_season": "Oct – Feb",
                "budget_category": "Budget",
                "lat": 15.3350,
                "lng": 76.4600,
            },
            {
                "id": 7,
                "name": "Ajanta Caves",
                "country": "Maharashtra, India",
                "image": "maldives.png",
                "rating": 4.7,
                "price_range": "$$",
                "category": "Cultural",
                "description": "Ancient rock-cut Buddhist temples featuring murals, paintings, and sculptures dating back to the 2nd century BCE.",
                "highlights": "Rock-cut Temples,Frescoes,Paintings,Monastery Caves",
                "best_season": "Nov – Mar",
                "budget_category": "Budget",
                "lat": 20.5519,
                "lng": 75.7033,
            },
            {
                "id": 8,
                "name": "Varanasi Ghats",
                "country": "Uttar Pradesh, India",
                "image": "japan.png",
                "rating": 4.9,
                "price_range": "$",
                "category": "Cultural",
                "description": "One of the oldest continuously inhabited cities. Experience spiritual Ganges Aarti ceremonies along Dashashwamedh Ghat.",
                "highlights": "Ganges Aarti,Boat Rides,Dashashwamedh Ghat,Sarnath",
                "best_season": "Oct – Mar",
                "budget_category": "Budget",
                "lat": 25.3176,
                "lng": 83.0062,
            },
        ]
        for d in destinations_data:
            db.add(Destination(**d))
        db.commit()

    # 3. Seed Milestones
    if db.query(Milestone).count() == 0:
        logger.info("Seeding Milestones...")
        milestones_data = [
            {"id": 1, "trip_number": 1, "name": "Goa Getaway", "status": "completed", "stars": 3, "x": 10.0, "y": 55.0},
            {"id": 2, "trip_number": 2, "name": "Kerala Escape", "status": "completed", "stars": 3, "x": 28.0, "y": 30.0},
            {"id": 3, "trip_number": 3, "name": "Ladakh Expedition", "status": "completed", "stars": 2, "x": 48.0, "y": 60.0},
            {"id": 4, "trip_number": 4, "name": "Japan Sakura Tour", "status": "completed", "stars": 3, "x": 68.0, "y": 25.0},
            {"id": 5, "trip_number": 5, "name": "Next Adventure", "status": "locked", "stars": 0, "x": 88.0, "y": 50.0},
        ]
        for m in milestones_data:
            db.add(Milestone(**m))
        db.commit()

    # 4. Seed Users and Profiles
    if db.query(User).count() == 0:
        logger.info("Seeding User and Profile...")
        user = User(email="voyager@voyagequest.com", password_hash="hashed_default")
        db.add(user)
        db.commit()
        
        profile = Profile(
            user_id=user.id,
            name="Voyager",
            avatar="explorer",
            companion_id="explorer"
        )
        db.add(profile)
        db.commit()

    # 5. Seed Badges
    if db.query(Badge).count() == 0:
        logger.info("Seeding Badges...")
        badges_data = [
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
        ]
        for b in badges_data:
            db.add(Badge(**b))
        db.commit()

    # 6. Seed Journeys and JourneyStops
    if db.query(Journey).count() == 0:
        logger.info("Seeding Journeys & Stops...")
        journeys_data = [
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
                "description": "Cherry blossoms, temples, and futuristic cities.",
                "duration": "12 days",
            },
        ]
        for j in journeys_data:
            db.add(Journey(**j))
        db.commit()

        # Add JourneyStops: Goa(5), Kerala(6), Ladakh(7), Japan(8)
        stops_data = [
            {"journey_id": 1, "destination_id": 5, "order": 0},
            {"journey_id": 2, "destination_id": 6, "order": 0},
            {"journey_id": 3, "destination_id": 7, "order": 0},
            {"journey_id": 4, "destination_id": 8, "order": 0},
        ]
        for s in stops_data:
            db.add(JourneyStop(**s))
        db.commit()

    # 7. Seed Diary Entries
    if db.query(DiaryEntry).count() == 0:
        logger.info("Seeding Diary Entries...")
        diary_data = [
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
        for entry in diary_data:
            db.add(DiaryEntry(**entry))
        db.commit()

    # 8. Seed Magazines
    if db.query(Magazine).count() == 0:
        logger.info("Seeding Magazines...")
        magazines_data = [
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
        ]
        for m in magazines_data:
            db.add(Magazine(**m))
        db.commit()

    logger.info("Database seeding complete!")

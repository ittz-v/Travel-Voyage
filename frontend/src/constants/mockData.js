/**
 * VoyageQuest – Centralized Mock Data
 * 
 * All mock data is kept here for easy future replacement with API responses.
 * Each export mirrors the shape of expected API responses.
 */

import goaImg from '../assets/images/destinations/goa.png';
import keralaImg from '../assets/images/destinations/kerala.png';
import ladakhImg from '../assets/images/destinations/ladakh.png';
import japanImg from '../assets/images/destinations/japan.png';
import baliImg from '../assets/images/destinations/bali.png';
import parisImg from '../assets/images/destinations/paris.png';
import switzerlandImg from '../assets/images/destinations/switzerland.png';
import maldivesImg from '../assets/images/destinations/maldives.png';

// ─── Travel Companions ────────────────────────────────────
export const companions = [
  {
    id: 'explorer',
    name: 'Explorer',
    emoji: '🧭',
    description: 'Loves discovering hidden gems and off-the-beaten-path adventures',
    color: '#38BDF8',
    bgGradient: 'from-sky-100 to-sky-200',
  },
  {
    id: 'photographer',
    name: 'Photographer',
    emoji: '📸',
    description: 'Captures every moment through the lens of creativity',
    color: '#FB7185',
    bgGradient: 'from-pink-100 to-pink-200',
  },
  {
    id: 'backpacker',
    name: 'Backpacker',
    emoji: '🎒',
    description: 'Travels light, lives free, and embraces spontaneity',
    color: '#4ADE80',
    bgGradient: 'from-green-100 to-green-200',
  },
  {
    id: 'adventurer',
    name: 'Adventurer',
    emoji: '⛰️',
    description: 'Thrives on adrenaline and seeks extreme experiences',
    color: '#F59E0B',
    bgGradient: 'from-amber-100 to-amber-200',
  },
  {
    id: 'nature-lover',
    name: 'Nature Lover',
    emoji: '🌿',
    description: 'Finds peace in forests, mountains, and open skies',
    color: '#22C55E',
    bgGradient: 'from-emerald-100 to-emerald-200',
  },
  {
    id: 'luxury',
    name: 'Luxury Traveler',
    emoji: '✨',
    description: 'Enjoys premium experiences and five-star destinations',
    color: '#A855F7',
    bgGradient: 'from-purple-100 to-purple-200',
  },
  {
    id: 'family',
    name: 'Family Explorer',
    emoji: '👨‍👩‍👧‍👦',
    description: 'Creates magical memories with loved ones around the world',
    color: '#F97316',
    bgGradient: 'from-orange-100 to-orange-200',
  },
  {
    id: 'nomad',
    name: 'Digital Nomad',
    emoji: '💻',
    description: 'Works remotely while exploring new cities and cultures',
    color: '#06B6D4',
    bgGradient: 'from-cyan-100 to-cyan-200',
  },
];

// ─── Journey Milestones (for Adventure Map) ───────────────
export const milestones = [
  {
    id: 1,
    tripNumber: 1,
    name: 'Goa Getaway',
    status: 'completed',
    x: 10,
    y: 55,
  },
  {
    id: 2,
    tripNumber: 2,
    name: 'Kerala Escape',
    status: 'completed',
    x: 28,
    y: 30,
  },
  {
    id: 3,
    tripNumber: 3,
    name: 'Ladakh Expedition',
    status: 'completed',
    x: 48,
    y: 60,
  },
  {
    id: 4,
    tripNumber: 4,
    name: 'Japan Sakura Tour',
    status: 'completed',
    x: 68,
    y: 25,
  },
  {
    id: 5,
    tripNumber: 5,
    name: 'Next Adventure',
    status: 'locked',
    x: 88,
    y: 50,
  },
];

// ─── Previous Journeys ────────────────────────────────────
export const journeys = [
  {
    id: 1,
    name: 'Goa Getaway',
    location: 'Goa, India',
    date: 'Dec 2024',
    status: 'Completed',
    image: goaImg,
    description: 'Beach paradise with golden sunsets and Portuguese charm.',
    duration: '5 days',
  },
  {
    id: 2,
    name: 'Kerala Escape',
    location: 'Kerala, India',
    date: 'Jan 2025',
    status: 'Completed',
    image: keralaImg,
    description: 'Serene backwaters and lush tropical landscapes.',
    duration: '7 days',
  },
  {
    id: 3,
    name: 'Ladakh Expedition',
    location: 'Ladakh, India',
    date: 'Mar 2025',
    status: 'Completed',
    image: ladakhImg,
    description: 'Epic mountain passes and breathtaking high-altitude lakes.',
    duration: '10 days',
  },
  {
    id: 4,
    name: 'Japan Sakura Tour',
    location: 'Tokyo & Kyoto, Japan',
    date: 'Apr 2025',
    status: 'Completed',
    image: japanImg,
    description: 'Cherry blossoms, ancient temples, and futuristic cities.',
    duration: '12 days',
  },
];

// ─── Destinations (for Explore page) ──────────────────────
export const destinations = [
  {
    id: 1,
    name: 'Bali',
    country: 'Indonesia',
    image: baliImg,
    rating: 4.8,
    priceRange: '$$',
    category: 'Beach',
    description: 'Tropical paradise with stunning rice terraces, temples, and vibrant culture.',
    highlights: ['Rice Terraces', 'Temples', 'Surfing', 'Yoga'],
  },
  {
    id: 2,
    name: 'Paris',
    country: 'France',
    image: parisImg,
    rating: 4.9,
    priceRange: '$$$',
    category: 'City',
    description: 'The City of Light — romance, art, cuisine, and iconic landmarks.',
    highlights: ['Eiffel Tower', 'Louvre', 'Cafés', 'Fashion'],
  },
  {
    id: 3,
    name: 'Swiss Alps',
    country: 'Switzerland',
    image: switzerlandImg,
    rating: 4.9,
    priceRange: '$$$$',
    category: 'Mountain',
    description: 'Breathtaking alpine scenery, charming villages, and world-class skiing.',
    highlights: ['Skiing', 'Hiking', 'Chocolate', 'Scenic Trains'],
  },
  {
    id: 4,
    name: 'Maldives',
    country: 'Maldives',
    image: maldivesImg,
    rating: 4.9,
    priceRange: '$$$$',
    category: 'Beach',
    description: 'Crystal-clear waters, overwater villas, and pure tropical bliss.',
    highlights: ['Snorkeling', 'Overwater Villas', 'Sunsets', 'Dolphins'],
  },
  {
    id: 5,
    name: 'Goa',
    country: 'India',
    image: goaImg,
    rating: 4.5,
    priceRange: '$',
    category: 'Beach',
    description: 'Golden beaches, vibrant nightlife, and Portuguese heritage.',
    highlights: ['Beaches', 'Nightlife', 'Seafood', 'Churches'],
  },
  {
    id: 6,
    name: 'Kerala',
    country: 'India',
    image: keralaImg,
    rating: 4.7,
    priceRange: '$$',
    category: 'Cultural',
    description: "God's Own Country — backwaters, houseboats, and Ayurveda.",
    highlights: ['Backwaters', 'Houseboats', 'Tea Gardens', 'Ayurveda'],
  },
  {
    id: 7,
    name: 'Ladakh',
    country: 'India',
    image: ladakhImg,
    rating: 4.8,
    priceRange: '$$',
    category: 'Adventure',
    description: 'Land of high passes — dramatic landscapes and Buddhist monasteries.',
    highlights: ['Pangong Lake', 'Monasteries', 'Bike Rides', 'Stargazing'],
  },
  {
    id: 8,
    name: 'Japan',
    country: 'Japan',
    image: japanImg,
    rating: 4.9,
    priceRange: '$$$',
    category: 'Cultural',
    description: 'Ancient traditions meet futuristic innovation. Cherry blossoms to neon lights.',
    highlights: ['Sakura', 'Temples', 'Sushi', 'Technology'],
  },
];

// ─── Quick Access Items ───────────────────────────────────
export const quickAccessItems = [
  { id: 1, title: 'Destinations', icon: 'MapPin', color: '#38BDF8', gradient: 'from-sky-400 to-blue-500', link: '/explore' },
  { id: 2, title: 'Interactive Map', icon: 'Map', color: '#4ADE80', gradient: 'from-green-400 to-emerald-500', link: '/journey' },
  { id: 3, title: 'Weather', icon: 'CloudSun', color: '#FBBF24', gradient: 'from-amber-400 to-orange-500', link: '/explore' },
  { id: 4, title: 'Travel Diary', icon: 'BookOpen', color: '#FB7185', gradient: 'from-pink-400 to-rose-500', link: '/diary' },
  { id: 5, title: 'Magazines', icon: 'Newspaper', color: '#A855F7', gradient: 'from-purple-400 to-violet-500', link: '/magazine' },
  { id: 6, title: 'Local Events', icon: 'CalendarHeart', color: '#06B6D4', gradient: 'from-cyan-400 to-teal-500', link: '/explore' },
];

// ─── Diary Entries ────────────────────────────────────────
export const diaryEntries = [
  {
    id: 1,
    title: 'Sunset at Palolem Beach',
    location: 'Goa, India',
    date: 'Dec 15, 2024',
    mood: '🌅',
    preview: 'The sky turned into a canvas of orange, pink, and purple as the sun dipped below the Arabian Sea...',
    images: [goaImg],
    journey: 'Goa Getaway',
  },
  {
    id: 2,
    title: 'Houseboat Morning',
    location: 'Alleppey, Kerala',
    date: 'Jan 8, 2025',
    mood: '☮️',
    preview: 'Waking up to the gentle rocking of the houseboat, surrounded by emerald backwaters and coconut palms...',
    images: [keralaImg],
    journey: 'Kerala Escape',
  },
  {
    id: 3,
    title: 'Khardung La Pass',
    location: 'Ladakh, India',
    date: 'Mar 20, 2025',
    mood: '🏔️',
    preview: 'Standing at one of the highest motorable passes in the world, the thin air and vast emptiness felt surreal...',
    images: [ladakhImg],
    journey: 'Ladakh Expedition',
  },
  {
    id: 4,
    title: 'Cherry Blossoms at Meguro River',
    location: 'Tokyo, Japan',
    date: 'Apr 5, 2025',
    mood: '🌸',
    preview: 'Walking under a tunnel of sakura petals falling like pink snow, with the canal reflecting the blossoms...',
    images: [japanImg],
    journey: 'Japan Sakura Tour',
  },
];

// ─── Magazine Covers ─────────────────────────────────────
export const magazines = [
  {
    id: 1,
    title: 'Goa Dreams',
    subtitle: 'A Beach Paradise Journey',
    coverImage: goaImg,
    pages: 12,
    date: 'Dec 2024',
    journey: 'Goa Getaway',
  },
  {
    id: 2,
    title: 'Kerala Chronicles',
    subtitle: 'Through the Backwaters',
    coverImage: keralaImg,
    pages: 16,
    date: 'Jan 2025',
    journey: 'Kerala Escape',
  },
  {
    id: 3,
    title: 'Ladakh Diaries',
    subtitle: 'Adventures at the Top of the World',
    coverImage: ladakhImg,
    pages: 20,
    date: 'Mar 2025',
    journey: 'Ladakh Expedition',
  },
  {
    id: 4,
    title: 'Sakura Stories',
    subtitle: 'Japan in Full Bloom',
    coverImage: japanImg,
    pages: 24,
    date: 'Apr 2025',
    journey: 'Japan Sakura Tour',
  },
];

// ─── User Profile ─────────────────────────────────────────
export const userProfile = {
  name: 'Voyager',
  companion: 'explorer',
  stats: {
    countriesVisited: 4,
    tripsCompleted: 4,
    photosTaken: 248,
    badgesEarned: 7,
  },
  badges: [
    { id: 1, name: 'First Journey', emoji: '🎉', unlocked: true },
    { id: 2, name: 'Beach Lover', emoji: '🏖️', unlocked: true },
    { id: 3, name: 'Mountain Conqueror', emoji: '⛰️', unlocked: true },
    { id: 4, name: 'Culture Explorer', emoji: '🏛️', unlocked: true },
    { id: 5, name: 'Globe Trotter', emoji: '🌍', unlocked: true },
    { id: 6, name: 'Photographer Pro', emoji: '📷', unlocked: true },
    { id: 7, name: 'Adventure Seeker', emoji: '🧗', unlocked: true },
    { id: 8, name: 'Foodie', emoji: '🍜', unlocked: false },
    { id: 9, name: 'Night Owl', emoji: '🦉', unlocked: false },
    { id: 10, name: 'Zen Master', emoji: '🧘', unlocked: false },
    { id: 11, name: 'Road Warrior', emoji: '🏍️', unlocked: false },
    { id: 12, name: 'Island Hopper', emoji: '🏝️', unlocked: false },
  ],
};

// ─── Navigation Links ─────────────────────────────────────
export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Explore', path: '/explore' },
  { name: 'Journey', path: '/journey' },
  { name: 'Diary', path: '/diary' },
  { name: 'Magazine', path: '/magazine' },
];

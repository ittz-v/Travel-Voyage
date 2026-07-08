import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Home from '../pages/Home';
import Explore from '../pages/Explore';
import Journey from '../pages/Journey';
import JourneyDetails from '../pages/JourneyDetails';
import Diary from '../pages/Diary';
import Magazine from '../pages/Magazine';
import Profile from '../pages/Profile';
import WeatherPage from '../pages/WeatherPage';
import EventsPage from '../pages/EventsPage';

/**
 * AppRouter – Defines all application routes with AnimatePresence for page transitions.
 */
export default function AppRouter() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/journey/:id" element={<JourneyDetails />} />
        <Route path="/diary" element={<Diary />} />
        <Route path="/magazine" element={<Magazine />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/weather" element={<WeatherPage />} />
        <Route path="/events" element={<EventsPage />} />
      </Routes>
    </AnimatePresence>
  );
}

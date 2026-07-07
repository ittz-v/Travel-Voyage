/**
 * Profile API service.
 */

import api from './api';

const mapProfileStats = (profile) => {
  if (!profile) return profile;
  const stats = profile.stats || {};
  return {
    ...profile,
    stats: {
      countriesVisited: stats.countries_visited ?? stats.countriesVisited ?? 0,
      tripsCompleted: stats.trips_completed ?? stats.tripsCompleted ?? 0,
      photosTaken: stats.photos_taken ?? stats.photosTaken ?? 0,
      badgesEarned: stats.badges_earned ?? stats.badgesEarned ?? 0,
    }
  };
};

export const getProfile = () => api.get('/profile').then(res => {
  if (res && res.data) {
    res.data = mapProfileStats(res.data);
  }
  return res;
});

export const updateProfile = (data) => api.put('/profile', data).then(res => {
  if (res && res.data) {
    res.data = mapProfileStats(res.data);
  }
  return res;
});


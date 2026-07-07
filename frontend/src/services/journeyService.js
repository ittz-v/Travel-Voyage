/**
 * Journey API service.
 */

import api from './api';

export const getJourneys = () => api.get('/journeys');

export const getJourneyById = (id) => api.get(`/journeys/${id}`);

export const createJourney = (data) => api.post('/journeys', data);

export const updateJourney = (id, data) => api.put(`/journeys/${id}`, data);

export const deleteJourney = (id) => api.delete(`/journeys/${id}`);

export const getJourneyMap = () => api.get('/journeys/map');

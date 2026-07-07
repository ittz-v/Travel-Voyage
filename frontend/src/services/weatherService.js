/**
 * Weather API service.
 */

import api from './api';

export const getWeather = () => api.get('/weather');

/**
 * Dashboard API service.
 */

import api from './api';

export const getDashboard = () => api.get('/dashboard');

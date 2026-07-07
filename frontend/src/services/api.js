/**
 * VoyageQuest – Base API client.
 *
 * Configures Axios with a base URL, response interceptors for
 * unwrapping the standard { success, message, data } envelope,
 * and centralized error handling.
 */

import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// ── Response interceptor ─────────────────────────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';

    console.error(`[API Error] ${error.config?.method?.toUpperCase()} ${error.config?.url}:`, message);

    return Promise.reject({
      success: false,
      message,
      status: error.response?.status || 500,
      data: error.response?.data?.data || null,
    });
  }
);

export default api;

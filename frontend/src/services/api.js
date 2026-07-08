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
    let message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';

    // Map network errors and 502 bad gateway errors to helpful explanations
    if (error.response?.status === 502 || error.code === 'ERR_BAD_RESPONSE') {
      message = 'Backend API server is offline (502 Bad Gateway). Please start the FastAPI backend server (uvicorn app.main:app --port 8000).';
    } else if (error.code === 'ERR_NETWORK') {
      message = 'Network error. The backend server is unreachable. Please check if your FastAPI server is running on port 8000.';
    }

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

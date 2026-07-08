/**
 * Diary API service.
 */

import api from './api';

export const getDiaryEntries = (params) => api.get('/diary', { params });

export const getDiaryEntryById = (id) => api.get(`/diary/${id}`);

export const createDiaryEntry = (data) => api.post('/diary', data);

export const updateDiaryEntry = (id, data) => api.put(`/diary/${id}`, data);

export const deleteDiaryEntry = (id) => api.delete(`/diary/${id}`);

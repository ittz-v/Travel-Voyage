/**
 * Magazine API service.
 */

import api from './api';

export const getMagazines = () => api.get('/magazines').then(res => {
  if (res && res.data) {
    res.data = res.data.map(m => ({
      ...m,
      coverImage: m.cover_image || m.coverImage
    }));
  }
  return res;
});

export const createMagazine = (data) => api.post('/magazines', data).then(res => {
  if (res && res.data) {
    res.data = {
      ...res.data,
      coverImage: res.data.cover_image || res.data.coverImage
    };
  }
  return res;
});

export const updateMagazine = (id, data) => api.put(`/magazines/${id}`, data).then(res => {
  if (res && res.data) {
    res.data = {
      ...res.data,
      coverImage: res.data.cover_image || res.data.coverImage
    };
  }
  return res;
});

export const deleteMagazine = (id) => api.delete(`/magazines/${id}`);

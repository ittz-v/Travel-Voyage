/**
 * Destination API service.
 */

import api from './api';

export const getDestinations = (params) => api.get('/destinations', { params }).then(res => {
  if (res && res.data) {
    res.data = res.data.map(d => ({
      ...d,
      priceRange: d.price_range || d.priceRange
    }));
  }
  return res;
});

export const getDestinationById = (id) => api.get(`/destinations/${id}`).then(res => {
  if (res && res.data) {
    res.data = {
      ...res.data,
      priceRange: res.data.price_range || res.data.priceRange
    };
  }
  return res;
});

export const createDestination = (data) => api.post('/destinations', data);

export const updateDestination = (id, data) => api.put(`/destinations/${id}`, data);

export const deleteDestination = (id) => api.delete(`/destinations/${id}`);


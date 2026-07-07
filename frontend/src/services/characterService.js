/**
 * Character / Companion API service.
 */

import api from './api';

export const getCharacters = () => api.get('/characters');

export const getCharacterById = (id) => api.get(`/characters/${id}`);

export const getSelectedCharacter = () => api.get('/characters/selected');

export const selectCharacter = (characterId) =>
  api.post('/characters/select', { character_id: characterId });

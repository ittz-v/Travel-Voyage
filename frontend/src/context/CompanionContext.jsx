import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCharacters, getSelectedCharacter, selectCharacter as selectCharacterApi } from '../services/characterService';
import { companions as mockCompanions } from '../constants/mockData';
import { extractCompanionName, resolveCompanionImage } from '../utils/imageMap';

const CompanionContext = createContext(null);

/**
 * CompanionProvider – Manages the selected travel companion across the app.
 * Dynamically extracts companion names from image filenames.
 */
export function CompanionProvider({ children }) {
  const [selectedCompanion, setSelectedCompanion] = useState(() => {
    try {
      return localStorage.getItem('vq_selected_companion') || 'explorer';
    } catch {
      return 'explorer';
    }
  });
  const [companions, setCompanions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Helper to map names dynamically from filenames
  const mapCompanions = useCallback((list) => {
    return list.map(c => ({
      ...c,
      name: extractCompanionName(c.id),
      imageUrl: resolveCompanionImage(c.id)
    }));
  }, []);

  // Fetch companions and current selection on mount
  useEffect(() => {
    async function init() {
      try {
        const [companionsRes, selectedRes] = await Promise.all([
          getCharacters(),
          getSelectedCharacter(),
        ]);
        if (companionsRes?.data && companionsRes.data.length > 0) {
          setCompanions(mapCompanions(companionsRes.data));
        } else {
          setCompanions(mapCompanions(mockCompanions));
        }
        
        const backendSelected = selectedRes?.data?.selectedId || selectedRes?.data?.selected_id;
        if (backendSelected) {
          setSelectedCompanion(backendSelected);
          localStorage.setItem('vq_selected_companion', backendSelected);
        }
      } catch (err) {
        console.error('Failed to load companions from backend, using mock fallback:', err);
        setCompanions(mapCompanions(mockCompanions));
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [mapCompanions]);

  // Select companion via API
  const selectCompanion = useCallback(async (companionId) => {
    setSelectedCompanion(companionId); // Optimistic update
    try {
      localStorage.setItem('vq_selected_companion', companionId);
    } catch (e) {
      console.warn('Failed to save companion locally:', e);
    }
    try {
      await selectCharacterApi(companionId);
    } catch (err) {
      console.error('Failed to save selected companion to backend (running in offline mode):', err);
    }
  }, []);

  return (
    <CompanionContext.Provider value={{
      selectedCompanion,
      setSelectedCompanion: selectCompanion,
      companions,
      companionsLoading: loading,
    }}>
      {children}
    </CompanionContext.Provider>
  );
}

export function useCompanion() {
  const context = useContext(CompanionContext);
  if (!context) {
    throw new Error('useCompanion must be used within a CompanionProvider');
  }
  return context;
}

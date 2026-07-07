import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCharacters, getSelectedCharacter, selectCharacter as selectCharacterApi } from '../services/characterService';

const CompanionContext = createContext(null);

/**
 * CompanionProvider – Manages the selected travel companion across the app.
 * Now fetches from the backend API instead of using local state only.
 */
export function CompanionProvider({ children }) {
  const [selectedCompanion, setSelectedCompanion] = useState('explorer');
  const [companions, setCompanions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch companions and current selection on mount
  useEffect(() => {
    async function init() {
      try {
        const [companionsRes, selectedRes] = await Promise.all([
          getCharacters(),
          getSelectedCharacter(),
        ]);
        if (companionsRes?.data) setCompanions(companionsRes.data);
        if (selectedRes?.data?.selected_id) setSelectedCompanion(selectedRes.data.selected_id);
      } catch (err) {
        console.error('Failed to load companions:', err);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  // Select companion via API
  const selectCompanion = useCallback(async (companionId) => {
    setSelectedCompanion(companionId); // Optimistic update
    try {
      await selectCharacterApi(companionId);
    } catch (err) {
      console.error('Failed to select companion:', err);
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

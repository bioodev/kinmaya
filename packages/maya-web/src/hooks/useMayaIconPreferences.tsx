import { useState, useEffect } from 'react';

export type IconVariant = 'svg' | 'emoji' | 'hybrid';

interface MayaIconPreferences {
  nahualVariant: IconVariant;
  toneVariant: IconVariant;
  globalVariant?: IconVariant; // If set, overrides individual settings
}

const DEFAULT_PREFERENCES: MayaIconPreferences = {
  nahualVariant: 'svg',
  toneVariant: 'svg',
};

const STORAGE_KEY = 'maya-icon-preferences';

export const useMayaIconPreferences = () => {
  const [preferences, setPreferences] = useState<MayaIconPreferences>(DEFAULT_PREFERENCES);

  // Load preferences from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setPreferences({ ...DEFAULT_PREFERENCES, ...parsed });
      }
    } catch (error) {
      console.warn('Failed to load Maya icon preferences from localStorage:', error);
    }
  }, []);

  // Save preferences to localStorage when they change
  const updatePreferences = (newPreferences: Partial<MayaIconPreferences>) => {
    const updated = { ...preferences, ...newPreferences };
    setPreferences(updated);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.warn('Failed to save Maya icon preferences to localStorage:', error);
    }
  };

  // Helper functions for common operations
  const setGlobalVariant = (variant: IconVariant) => {
    updatePreferences({
      globalVariant: variant,
      nahualVariant: variant,
      toneVariant: variant,
    });
  };

  const setNahualVariant = (variant: IconVariant) => {
    updatePreferences({
      nahualVariant: variant,
      globalVariant: undefined // Clear global override
    });
  };

  const setToneVariant = (variant: IconVariant) => {
    updatePreferences({
      toneVariant: variant,
      globalVariant: undefined // Clear global override
    });
  };

  const resetToDefaults = () => {
    setPreferences(DEFAULT_PREFERENCES);
    localStorage.removeItem(STORAGE_KEY);
  };

  // Get the effective variant (considering global override)
  const getEffectiveNahualVariant = (): IconVariant => {
    return preferences.globalVariant || preferences.nahualVariant;
  };

  const getEffectiveToneVariant = (): IconVariant => {
    return preferences.globalVariant || preferences.toneVariant;
  };

  return {
    preferences,
    updatePreferences,
    setGlobalVariant,
    setNahualVariant,
    setToneVariant,
    resetToDefaults,
    getEffectiveNahualVariant,
    getEffectiveToneVariant,
  };
};
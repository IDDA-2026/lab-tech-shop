'use client';

import { useState, useEffect } from 'react';

/**
 * Custom hook to manage premium state using localStorage.
 * Handles the hydration mismatch by rendering a default state first,
 * then reading from localStorage after mounting.
 */
export function usePremium() {
  const [isPremium, setIsPremium] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Read from localStorage only on the client side after hydration
  useEffect(() => {
    const stored = localStorage.getItem('isPremium');
    setIsPremium(stored === 'true');
    setIsLoaded(true);
  }, []);

  const setPremium = (value) => {
    setIsPremium(value);
    if (value) {
      localStorage.setItem('isPremium', 'true');
    } else {
      localStorage.removeItem('isPremium');
    }
  };

  return { isPremium, setPremium, isLoaded };
}

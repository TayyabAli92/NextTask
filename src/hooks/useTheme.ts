'use client';

import { useState, useEffect } from 'react';

// Dark mode has been removed intentionally. Theme is fixed to light.
export function useTheme() {
  const [theme] = useState<'light'>('light');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof document !== 'undefined') {
      // Ensure no `dark` class remains on html
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    // no-op because dark mode removed
    return;
  };

  return { theme, toggleTheme, mounted } as const;
}


'use client';

import { useLayoutEffect } from 'react';

export function ThemeSync() {
  useLayoutEffect(() => {
    try {
      const persistedTheme = localStorage.getItem('theme');
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      const theme = persistedTheme || systemTheme;
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch {
      // ignore
    }
  }, []);

  return null;
}

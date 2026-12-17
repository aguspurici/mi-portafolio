'use client';

import React, { useState, useEffect, startTransition } from 'react';
import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  ariaLabel: string;
}

export function ThemeToggle({ ariaLabel }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    startTransition(() => {
      setMounted(true);
    });
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !isDark;
    setIsDark(nextDark);
    try {
      if (nextDark) {
        root.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        root.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
    } catch {
      // Ignore localStorage errors (e.g. storage disabled/private mode)
    }
  };

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="p-3 rounded-lg text-foreground opacity-0 pointer-events-none"
      >
        <div className="w-5 h-5" />
      </div>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={ariaLabel}
      className="p-3 rounded-lg text-foreground hover:bg-black/5 dark:hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}

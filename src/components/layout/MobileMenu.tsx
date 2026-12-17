'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { NAVIGATION_ITEMS } from '@/data/navigation';
import type { Dictionary } from '@/types/dictionary';

interface MobileMenuProps {
  dict: Dictionary['nav'];
}

export function MobileMenu({ dict }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const close = () => setIsOpen(false);
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) close();
    };
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [isOpen]);

  const toggleMenu = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (!nextState) {
      buttonRef.current?.focus();
    }
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={menuRef} className="lg:hidden flex items-center">
      <button
        ref={buttonRef}
        onClick={toggleMenu}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label={isOpen ? dict.closeMenu : dict.openMenu}
        className="p-2 rounded-lg text-foreground hover:bg-black/5 dark:hover:bg-white/15 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <nav
          id="mobile-menu"
          className="absolute top-[var(--navbar-height)] left-0 w-full bg-background border-b border-border shadow-lg max-h-[calc(100dvh-var(--navbar-height))] overflow-y-auto overscroll-contain py-3 px-6 flex flex-col gap-1 z-50"
        >
          <a
            href="#hero"
            onClick={handleLinkClick}
            className="text-base font-medium min-h-11 flex items-center text-foreground hover:text-accent transition-colors py-2 border-b border-border/40"
          >
            {dict.home}
          </a>
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={handleLinkClick}
              className="text-base font-medium min-h-11 flex items-center text-foreground hover:text-accent transition-colors py-2"
            >
              {dict[item.labelKey]}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

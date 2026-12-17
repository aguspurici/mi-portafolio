'use client';

import React, { useEffect, useState } from 'react';

interface NavLinkItem {
  id: string;
  label: string;
}

interface ActiveSectionLinksProps {
  items: NavLinkItem[];
}

export function ActiveSectionLinks({ items }: ActiveSectionLinksProps) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const handleIntersect: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-80px 0px -50% 0px',
      threshold: 0.1,
    });

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [items]);

  return (
    <nav className="hidden lg:flex items-center gap-4">
      {items.map((item) => {
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? 'location' : undefined}
            className={`relative text-sm font-medium transition-colors py-1 ${
              isActive
                ? 'text-accent-text font-semibold'
                : 'text-foreground/80 hover:text-accent'
            }`}
          >
            {item.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-accent rounded-full" />
            )}
          </a>
        );
      })}
    </nav>
  );
}

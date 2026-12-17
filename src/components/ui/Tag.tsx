import React from 'react';

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  className?: string;
  variant?: 'mono' | 'text';
}

export function Tag({ children, className = '', variant = 'mono', ...props }: TagProps) {
  const variantStyles =
    variant === 'text'
      ? 'px-3 py-1 rounded-[6px] font-sans text-[0.81250rem] font-medium bg-surface/80 text-foreground border-0'
      : 'px-2.5 py-1 rounded-md font-mono text-xs font-medium bg-surface-deep text-muted border border-border/60';

  return (
    <span
      className={`inline-flex items-center ${variantStyles} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}

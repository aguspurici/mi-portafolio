import React from 'react';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: React.ElementType;
}

export function Container({ children, as: Component = 'div', className = '', ...props }: ContainerProps) {
  return (
    <Component
      className={`max-w-5xl mx-auto px-6 md:px-8 w-full ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

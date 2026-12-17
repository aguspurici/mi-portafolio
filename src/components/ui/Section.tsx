import React from 'react';
import { Container } from './Container';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}

export function Section({ id, children, className = '', containerClassName = '', ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-[var(--navbar-height)] py-16 md:py-24 w-full ${className}`}
      {...props}
    >
      <Container className={containerClassName}>
        {children}
      </Container>
    </section>
  );
}


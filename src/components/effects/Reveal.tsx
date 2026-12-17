'use client';

import React from 'react';
import {
  motion,
  useReducedMotion,
  type Transition,
  type Variants,
} from 'framer-motion';

export type RevealDirection = 'up' | 'down' | 'left' | 'right' | 'scale';
export type RevealEffect = 'veil' | 'rise' | 'blur';

const EASE = [0.16, 1, 0.3, 1] as const; // salida rápida, asentamiento largo
// const VIEWPORT = { once: true, amount: 0.2, margin: '0px 0px -10% 0px' } as const;
// const VIEWPORT = { once: true, amount: 0, margin: '0px 0px -5% 0px' } as const;
const VIEWPORT = { once: true, amount: 0, margin: '0px' } as const;
const PERSPECTIVE = { transformPerspective: 1200, transformOrigin: '50% 100%' };

// Recorte amplio: cubre letras con descendentes, acentos y sombras sin cortarlos.
// const NO_CLIP = 'inset(-50% -50% -50% -50%)';
// const VEIL_CLIP = 'inset(100% -50% -50% -50%)';

const offsetFor = (direction: RevealDirection, d = 48) => {
  switch (direction) {
    case 'up': return { x: 0, y: d };
    case 'down': return { x: 0, y: -d };
    case 'left': return { x: -d, y: 0 };
    case 'right': return { x: d, y: 0 };
    case 'scale': return { x: 0, y: 0 };
  }
};

/** Estado oculto. El velo se abre desde abajo hacia arriba. */
const hiddenState = (effect: RevealEffect, direction: RevealDirection) => {
  const offset = offsetFor(direction);
  const scaleStart = direction === 'scale' ? 0.9 : 1;

  if (effect === 'veil') {
    return {
      opacity: 0,
      rotateX: 22,
      scale: 0.94,
      filter: 'blur(8px)',
      ...offset,
      y: direction === 'up' ? 60 : offset.y,
    };
  }
  if (effect === 'blur') {
    return {
      opacity: 0,
      rotateX: 0,
      scale: 1.06,
      filter: 'blur(18px)',
      ...offset,
    };
  }
  return {
    opacity: 0,
    rotateX: 0,
    scale: scaleStart,
    filter: 'blur(6px)',
    ...offset,
  };
};

const shownState = {
  opacity: 1,
  rotateX: 0,
  scale: 1,
  x: 0,
  y: 0,
  filter: 'blur(0px)',
};

const transitionFor = (duration: number, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE,
});

const variantsFor = (
  effect: RevealEffect,
  direction: RevealDirection,
  duration: number,
  delay = 0,
): Variants => ({
  hidden: hiddenState(effect, direction),
  visible: { ...shownState, transition: transitionFor(duration, delay) },
});

/** Destello diagonal que cruza el bloque una vez al entrar. El recorte es solo de esta franja. */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
    >
      <motion.span
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, transparent 38%, color-mix(in srgb, var(--accent) 28%, transparent) 50%, transparent 62%)',
        }}
        variants={{
          hidden: { x: '-100%', opacity: 0 },
          visible: {
            x: '100%',
            opacity: [0, 1, 0],
            transition: { duration: 1.6, delay: 0.35, ease: 'easeInOut' },
          },
        }}
      />
    </span>
  );
}

/** Un bloque que entra con efecto al aparecer en pantalla. */
export function Reveal({
  children,
  direction = 'up',
  effect = 'veil',
  delay = 0,
  duration = 1.1,
  className = '',
}: {
  children: React.ReactNode;
  direction?: RevealDirection;
  effect?: RevealEffect;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={variantsFor(effect, direction, duration, delay)}
      style={PERSPECTIVE}
      className={`relative ${className}`}
    >
      {children}
      {effect === 'veil' && <Sheen />}
    </motion.div>
  );
}

/** Contenedor que escalona la entrada de sus hijos (usar con StaggerItem). */
export function Stagger({
  children,
  step = 0.12,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  step?: number;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  const variants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: step, delayChildren: delay } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Hijo de Stagger. Hereda el momento de entrada del contenedor. */
export function StaggerItem({
  children,
  direction = 'up',
  effect = 'veil',
  duration = 1.1,
  className = '',
}: {
  children: React.ReactNode;
  direction?: RevealDirection;
  effect?: RevealEffect;
  duration?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      variants={variantsFor(effect, direction, duration)}
      style={PERSPECTIVE}
      className={`relative ${className}`}
    >
      {children}
      {effect === 'veil' && <Sheen />}
    </motion.div>
  );
}

/**
 * Títulos que se revelan palabra por palabra desde una máscara,
 * con blur y un leve giro. Usa `immediate` para elementos visibles al cargar (Hero).
 */
export function SplitText({
  text,
  className = '',
  delay = 0,
  step = 0.07,
  immediate = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  step?: number;
  immediate?: boolean;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <span className={className}>{text}</span>;

  const words = text.split(' ');

  const trigger = immediate
    ? { initial: 'hidden', animate: 'visible' }
    : { initial: 'hidden', whileInView: 'visible', viewport: VIEWPORT };

  return (
    <motion.span
      {...trigger}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: step, delayChildren: delay } },
      }}
      className={`inline-block ${className}`}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-block">
        {words.map((word, i) => (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em] mr-[0.25em]"
          >
            <motion.span
              className="inline-block origin-bottom-left"
              variants={{
                hidden: { y: '110%', rotateZ: 6, filter: 'blur(10px)', opacity: 0 },
                visible: {
                  y: '0%',
                  rotateZ: 0,
                  filter: 'blur(0px)',
                  opacity: 1,
                  transition: { duration: 1.1, ease: EASE },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.span>
  );
}
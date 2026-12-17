"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { Locale } from "@/types/i18n";
import { Dictionary } from "@/types/dictionary";
import { skills as skillsData } from "@/data/skills";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { TechIcon } from "@/components/icons/TechIcon";
import { getSectionNumber } from "@/data/navigation";
import { Reveal, Stagger, StaggerItem } from "@/components/effects/Reveal";

interface SkillsProps {
  lang: Locale;
  dict: Dictionary["skills"];
}

const ALL = "all";
const SPEED = 35; // píxeles por segundo

const wrap = (value: number, period: number) =>
  period > 0 ? ((value % period) + period) % period : 0;

const setTrackOffset = (el: HTMLElement, offset: number) => {
  el.style.transform = `translate3d(${-offset}px, 0, 0)`;
};

export function Skills({ lang, dict }: SkillsProps) {
  const sectionNum = Number(getSectionNumber("skills"));

  const [selected, setSelected] = useState<string>(ALL);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [viewportWidth, setViewportWidth] = useState(0);
  const [period, setPeriod] = useState(0); // ancho de una copia completa (incluye gap)

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstCopyRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const dragRef = useRef<{ startX: number; startOffset: number } | null>(null);

  const allLabel = lang === "es" ? "Todas" : "All";

  const categories = useMemo(
    () =>
      skillsData.map((group, index) => ({
        id: String(index),
        name: group.category[lang],
        items: group.items,
      })),
    [lang],
  );

  const visibleItems = useMemo(() => {
    if (selected === ALL) {
      return categories.flatMap((category) => category.items);
    }
    return categories.find((category) => category.id === selected)?.items ?? [];
  }, [selected, categories]);

  // El carrusel solo hace loop si la categoría es más ancha que el viewport
  const isLooping = period > 0 && period > viewportWidth;

  // Cuántas copias hacen falta para cubrir el viewport mientras se desplaza
  const copies = isLooping ? Math.ceil(viewportWidth / period) + 2 : 1;



  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Medición: ancho del viewport y del período (una copia)
  useEffect(() => {
    const viewport = viewportRef.current;
    const copy = firstCopyRef.current;
    if (!viewport || !copy) return;

    const measure = () => {
      setViewportWidth(viewport.clientWidth);
      setPeriod(copy.offsetWidth);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(copy);
    return () => observer.disconnect();
  }, [selected, visibleItems]);

  // Reset / reajuste del offset al cambiar de categoría o de modo
  useEffect(() => {
    if (!trackRef.current) return;
    offsetRef.current = isLooping ? wrap(offsetRef.current, period) : 0;
    setTrackOffset(trackRef.current, offsetRef.current);
  }, [selected, isLooping, period]);

  // Animación continua
  useEffect(() => {
    if (!isLooping || hovered || dragging || reduceMotion) return;

    let frame = 0;
    let previousTime = 0;

    const step = (time: number) => {
      if (previousTime !== 0 && trackRef.current) {
        const delta = Math.min(time - previousTime, 32);
        offsetRef.current = wrap(
          offsetRef.current + (SPEED * delta) / 1000,
          period,
        );
        setTrackOffset(trackRef.current, offsetRef.current);
      }
      previousTime = time;
      frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isLooping, hovered, dragging, reduceMotion, period]);

  // Arrastre con mouse o táctil
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isLooping) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startOffset: offsetRef.current };
    setDragging(true);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || !trackRef.current) return;
    offsetRef.current = wrap(
      drag.startOffset - (e.clientX - drag.startX),
      period,
    );
    setTrackOffset(trackRef.current, offsetRef.current);
  };

  const endDrag = () => {
    dragRef.current = null;
    setDragging(false);
  };

  const handleSelect = (id: string) => {
    offsetRef.current = 0;
    if (trackRef.current) setTrackOffset(trackRef.current, 0);
    setSelected(id);
  };

  const chipBase =
    "shrink-0 min-h-10 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors cursor-pointer";
  const chipActive = "bg-accent text-accent-foreground border-accent";
  const chipInactive =
    "bg-transparent text-foreground/80 border-border hover:border-accent hover:text-foreground";

  return (
    <div className="flex flex-col gap-6 w-full">
      <SectionHeader compact index={sectionNum} label={dict.title} title={dict.title} />

      {/* Filtros por categoría */}
      <Reveal effect="blur">
        <div role="group" aria-label={dict.title} className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={selected === ALL}
            onClick={() => handleSelect(ALL)}
            className={`${chipBase} ${
              selected === ALL ? chipActive : chipInactive
            }`}
          >
            {allLabel}
          </button>

          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={selected === category.id}
              onClick={() => handleSelect(category.id)}
              className={`${chipBase} ${
                selected === category.id ? chipActive : chipInactive
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Carrusel */}
      <div className="-mx-4 sm:mx-0 min-w-0 w-[calc(100%+2rem)] sm:w-full">
        <div className="relative">
          <div
            ref={viewportRef}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={`
              overflow-hidden px-4 sm:px-0 pb-4 touch-pan-y select-none
              ${isLooping ? "cursor-grab active:cursor-grabbing" : "cursor-default"}
            `}
          >
            <div
              ref={trackRef}
              className={isLooping ? "flex w-max" : "flex w-full justify-start"}
            >
              {Array.from({ length: copies }, (_, copyIndex) => (
                <div
                  key={`${selected}-${copyIndex}`}
                  ref={copyIndex === 0 ? firstCopyRef : undefined}
                  className="shrink-0 pr-3"
                  aria-hidden={copyIndex > 0 || undefined}
                >
                  <Stagger className="flex gap-3" step={0.03}>
                    {visibleItems.map((skill, skillIndex) => (
                      <StaggerItem
                        key={`${skill.name}-${skillIndex}`}
                        effect="blur"
                      >
                        <Card
                          padding="none"
                          className="
                            shrink-0 snap-start
                            w-[96px] h-[96px]
                            sm:w-[104px] sm:h-[104px]
                            p-2 sm:p-3 rounded-[8px]
                            flex flex-col items-center justify-center
                            text-center
                            hover:border-accent hover:-translate-y-0.5
                            transition-all group cursor-default
                          "
                        >
                          <div
                            className="
                              w-7 h-7 sm:w-8 sm:h-8 mb-1.5
                              flex items-center justify-center
                              text-foreground
                              group-hover:scale-105 transition-transform
                            "
                          >
                            <TechIcon
                              icon={skill.icon}
                              className="w-7 h-7 sm:w-8 sm:h-8"
                            />
                          </div>

                          <span
                            className="
                              text-[0.7rem] sm:text-[0.755rem]
                              font-medium leading-[1.2]
                              text-foreground/95 text-balance
                            "
                          >
                            {skill.name}
                          </span>
                        </Card>
                      </StaggerItem>
                    ))}
                  </Stagger>
                </div>
              ))}
            </div>
          </div>

          {/* Degradados laterales solo cuando el carrusel está en loop */}
          {isLooping && (
            <>
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute left-0 top-0 bottom-4
                  w-10 sm:w-12
                  bg-gradient-to-r from-background to-transparent
                "
              />
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute right-0 top-0 bottom-4
                  w-10 sm:w-12
                  bg-gradient-to-l from-background to-transparent
                "
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

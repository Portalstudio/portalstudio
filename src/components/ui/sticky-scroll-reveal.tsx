"use client";
/*
 * Inspiré du Sticky Scroll Reveal (Aceternity UI), sans épinglage :
 * les étapes s'empilent, chacune avec son visuel à côté (ordinateur) ou
 * dessous (mobile), et apparaissent en fondu quand on les atteint.
 * La page défile normalement (pas de « scrolljacking »).
 */
import React, { useEffect, useRef, useState } from "react";

export type StickyItem = {
  eyebrow?: string;
  title: string;
  description: string;
  content?: React.ReactNode;
};

function Row({ item }: { item: StickyItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`grid items-center gap-8 py-10 transition-all duration-700 ease-out lg:grid-cols-2 lg:gap-16 lg:py-14 ${
        shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-8 opacity-0 blur-sm"
      }`}
    >
      <div>
        {item.eyebrow ? (
          <p className="text-muted-foreground mb-4 text-sm leading-relaxed sm:text-base">{item.eyebrow}</p>
        ) : null}
        <h3 className="text-foreground text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl">
          {item.title}
        </h3>
        <p className="text-muted-foreground mt-5 max-w-md text-base leading-relaxed sm:text-lg">{item.description}</p>
      </div>
      <div className="flex justify-center">{item.content ?? null}</div>
    </div>
  );
}

export const StickyScroll = ({ content }: { content: StickyItem[]; contentClassName?: string }) => (
  <div>
    {content.map((item, index) => (
      <Row key={item.title + index} item={item} />
    ))}
  </div>
);

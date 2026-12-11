"use client";
/*
 * Sticky Scroll Reveal (Aceternity UI), adapté :
 * - suit le défilement de la page au lieu d'une boîte à scroll interne ;
 * - noir et blanc (les dégradés de couleur d'origine sont retirés) ;
 * - sur mobile, le visuel s'affiche sous chaque étape au lieu d'être fixe.
 */
import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";

export type StickyItem = {
  eyebrow?: string;
  title: string;
  description: string;
  content?: React.ReactNode;
};

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: StickyItem[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(content.length - 1, Math.max(0, Math.floor(latest * content.length)));
    setActiveCard(index);
  });

  return (
    <div ref={ref} className="relative grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        {content.map((item, index) => (
          <div key={item.title + index} className="flex flex-col justify-center py-10 lg:min-h-[70vh] lg:py-0">
            <motion.div
              initial={{ opacity: 0.25 }}
              animate={{ opacity: activeCard === index ? 1 : 0.25 }}
              transition={{ duration: 0.4 }}
            >
              {item.eyebrow ? (
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed sm:text-base">{item.eyebrow}</p>
              ) : null}
              <h3 className="text-foreground text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-5 max-w-md text-base leading-relaxed sm:text-lg">
                {item.description}
              </p>
            </motion.div>
            {/* Mobile : visuel sous l'étape. */}
            <div className="mt-8 flex justify-center lg:hidden">{item.content ?? null}</div>
          </div>
        ))}
      </div>

      {/* Ordinateur : visuel fixe qui change d'une étape à l'autre. */}
      <div className="hidden lg:block">
        <div
          className={cn(
            "sticky top-[15vh] flex h-[70vh] items-center justify-center",
            contentClassName,
          )}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -24, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {content[activeCard].content ?? null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

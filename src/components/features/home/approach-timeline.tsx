import { useEffect, useRef, useState } from "react";

const steps = [
  {
    eyebrow: "Passage sur place",
    title: "Je viens voir votre service.",
    description:
      "Je passe dans votre établissement, si possible pendant un service. Je regarde ce qui vous prend du temps et ce qui freine vos clients.",
  },
  {
    eyebrow: "Proposition",
    title: "Je vous propose un outil précis, avec son prix.",
    description:
      "Pas de catalogue : une proposition pour votre lieu, que vous pouvez voir avant de décider.",
  },
  {
    eyebrow: "Mise en place et suivi",
    title: "Je l'installe, je forme l'équipe, je reste là.",
    description:
      "L'outil est testé en conditions réelles, ajusté, puis suivi dans la durée.",
  },
];

/*
 * Frise animée : la ligne se remplit au fil du scroll, chaque étape s'allume
 * (point plein, icône inversée, texte qui apparaît) quand la ligne l'atteint.
 */
export default function Timeline() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  // Longueur de la ligne : du centre de la 1re pastille au centre de la dernière.
  const [lineLen, setLineLen] = useState(0);
  const [lit, setLit] = useState<boolean[]>(steps.map(() => false));

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      setLit(steps.map(() => true));
      const lastEl = stepRefs.current[stepRefs.current.length - 1];
      if (lastEl) setLineLen(lastEl.offsetTop);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      // La « tête » de la ligne suit le milieu de l'écran.
      const head = window.innerHeight * 0.6 - rect.top;
      const lastEl = stepRefs.current[stepRefs.current.length - 1];
      const len = lastEl ? lastEl.offsetTop : rect.height;
      setLineLen(len);
      setProgress(Math.min(1, Math.max(0, (head - 20) / len)));
      setLit(
        stepRefs.current.map((el) =>
          el ? el.getBoundingClientRect().top + 16 < window.innerHeight * 0.6 : false,
        ),
      );
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-2 py-10 sm:px-6 md:py-16">
      <div ref={wrapRef} className="relative">
        {/* Rail gris, puis ligne blanche qui se remplit, au centre des pastilles. */}
        <div className="absolute top-5 left-5 w-px -translate-x-1/2 bg-foreground/15" style={{ height: lineLen }} />
        <div
          className="absolute top-5 left-5 w-px -translate-x-1/2 bg-foreground shadow-[0_0_12px_rgba(255,255,255,0.7)]"
          style={{ height: lineLen * progress }}
        />

        {steps.map(({ description, title, eyebrow }, index) => {
          const on = lit[index];
          return (
            <div
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              className="relative pb-16 pl-16 last:pb-0 sm:pl-20"
              key={index}
            >
              {/* Pastille numérotée : elle se remplit quand la ligne l'atteint. */}
              <div
                className={`absolute top-0 left-0 grid size-10 place-items-center rounded-full border text-sm font-semibold tabular-nums transition-all duration-500 ${
                  on
                    ? "border-foreground bg-foreground text-background shadow-[0_0_0_8px_rgba(255,255,255,0.06),0_0_24px_rgba(255,255,255,0.35)]"
                    : "border-foreground/20 bg-background text-foreground/40"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </div>

              <div
                className={`transition-all duration-700 ease-out ${
                  on ? "translate-y-0 opacity-100 blur-0" : "translate-y-4 opacity-25 blur-[2px]"
                }`}
              >
                <p className="pt-2.5 text-xs font-semibold uppercase tracking-widest text-foreground/45">{eyebrow}</p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-balance sm:text-3xl">{title}</h3>
                <p className="mt-3 max-w-lg text-pretty text-base text-muted-foreground">{description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

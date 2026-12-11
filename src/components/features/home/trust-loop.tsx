import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";

/*
 * Le cercle vicieux en « scrollytelling » : la scène reste fixe à l'écran et
 * change à chaque étape du scroll (un écran, une phrase), pendant que la jauge
 * « confiance de vos clients » se vide. Pensé d'abord pour le mobile.
 */

function Screen({ children, dim = false }: { children: ReactNode; dim?: boolean }) {
  return (
    <div
      className={`relative flex h-[19rem] w-44 flex-col rounded-[2rem] border border-foreground/20 bg-background p-4 transition-opacity duration-500 sm:h-[22rem] sm:w-52 ${
        dim ? "opacity-50" : ""
      }`}
    >
      <div className="mx-auto mb-4 h-1 w-10 shrink-0 rounded-full bg-foreground/15" />
      {children}
    </div>
  );
}

// Les trois causes d'une mauvaise expérience client, qui défilent en boucle
// dans la première image : bricolé, mal pensé, ou qui plante.
// Nombre de variantes montrées en boucle dans la première image.
const CAUSE_COUNT = 3;

function BadExperience({ c }: { c: number }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[19rem] w-44 sm:h-[22rem] sm:w-52">
        {/* 1. Bricolé : la carte papier scannée en PDF, minuscule, qu'il faut zoomer. */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${c === 0 ? "opacity-100" : "opacity-0"}`}>
          <Screen>
            <p className="font-mono text-[9px] text-foreground/60">carte_2023.pdf</p>
            <div className="mt-2 flex-1 rotate-[-2deg] rounded-sm border border-foreground/20 bg-foreground/[0.06] p-2">
              <div className="mx-auto mb-2 h-1.5 w-12 rounded bg-foreground/30" />
              {Array.from({ length: 16 }, (_, i) => (
                <div key={i} className="mb-1 h-[3px] rounded bg-foreground/25" style={{ width: `${55 + ((i * 29) % 40)}%` }} />
              ))}
            </div>
            <p className="mt-2 text-center text-[9px] text-foreground/60">Pincez pour zoomer</p>
          </Screen>
        </div>
        {/* 2. Mal pensé : pour un verre au bar, il faut d'abord taper sa carte bancaire. */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${c === 1 ? "opacity-100" : "opacity-0"}`}>
          <Screen>
            <div className="flex items-baseline justify-between">
              <p className="text-[11px] font-semibold text-foreground">1 × Bière</p>
              <p className="text-[11px] text-foreground/70">5,00 €</p>
            </div>
            <p className="mt-1 text-[9px] text-foreground/60">Paiement obligatoire pour envoyer la commande</p>
            <div className="mt-4 space-y-1.5 font-mono text-[9px] text-foreground/60">
              <div className="rounded border border-foreground/20 px-2 py-1.5">Numéro de carte</div>
              <div className="flex gap-1.5">
                <div className="flex-1 rounded border border-foreground/20 px-2 py-1.5">MM / AA</div>
                <div className="flex-1 rounded border border-foreground/20 px-2 py-1.5">CVC</div>
              </div>
              <div className="rounded border border-foreground/20 px-2 py-1.5">Nom sur la carte</div>
            </div>
            <div className="mt-auto rounded bg-foreground py-1.5 text-center text-[10px] font-medium text-background">Payer 5,00 €</div>
            <p className="mt-2 text-center font-mono text-[9px] text-foreground/60">23:12</p>
          </Screen>
        </div>
        {/* 3. Qui plante : la page charge sans fin. */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${c === 2 ? "opacity-100" : "opacity-0"}`}>
<Screen>
        <div className="flex flex-1 flex-col items-center justify-center">
          <div className="size-8 animate-spin rounded-full border-2 border-foreground/15 border-t-foreground/70 motion-reduce:animate-none" />
          <p className="mt-4 text-[11px] text-foreground/50">Chargement…</p>
          <div className="mt-6 w-full space-y-1.5 blur-[1.5px]">
            <div className="h-1.5 w-full rounded bg-foreground/20" />
            <div className="h-1.5 w-3/4 rounded bg-foreground/20" />
            <div className="h-1.5 w-5/6 rounded bg-foreground/20" />
          </div>
        </div>
      </Screen>
        </div>
      </div>
    </div>
  );
}

// Les raisons, secondaires : elles touchent un établissement ou un autre selon les cas.
// Celle qui correspond à l'écran affiché brille.
const causeWords = ["Bricolé", "mal pensé", "qui plante"];

const buildScenes = (c: number, w: number): { text: ReactNode; visual: ReactNode }[] => [
  {
    text: (
      <>
        Pour le client, l'outil n'est pas agréable.
        <span className="mt-3 block text-sm font-medium tracking-normal text-foreground/60 sm:text-base">
          {causeWords.map((word, i) => (
            <span key={word}>
              {i === w ? (
                <span className="text-foreground">
                  <AnimatedShinyText>{word}</AnimatedShinyText>
                </span>
              ) : (
                word
              )}
              {i === 0 ? ", " : i === 1 ? " ou " : "."}
            </span>
          ))}
        </span>
      </>
    ),
    visual: <BadExperience c={c} />,
  },
  {
    text: "Peu de clients s'en servent, et l'équipe le laisse de côté.",
    visual: (
      <div className="relative h-56 w-64">
        <div className="absolute bottom-6 left-6 h-36 w-52 -rotate-12 rounded-xl border border-foreground/15 bg-background p-4 opacity-40">
          <p className="font-mono text-[10px] text-foreground/60">Tablette des commandes</p>
          <p className="mt-10 text-center font-mono text-[11px] text-foreground/50">Écran en veille</p>
        </div>
        <div className="absolute right-2 top-4 rounded-full border border-foreground/20 px-3 py-1 text-[11px] text-foreground/60">
          rangée sous le comptoir
        </div>
      </div>
    ),
  },
  {
    text: "Un client tente quand même sa chance.",
    visual: (
      <Screen>
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/60">La carte</p>
        <div className="mt-3 space-y-2.5">
          {[0, 1].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="size-9 rounded bg-foreground/15" />
              <div className="h-1.5 w-20 rounded bg-foreground/25" />
            </div>
          ))}
        </div>
        <div className="relative mt-auto">
          <div className="rounded-md bg-foreground py-2 text-center text-[11px] font-medium text-background">Commander</div>
          <span className="absolute -bottom-2 left-1/2 size-8 -translate-x-1/2 animate-ping rounded-full border-2 border-foreground/60 motion-reduce:animate-none" />
        </div>
      </Screen>
    ),
  },
  {
    text: "Rien n'arrive. Déçu, il ne commandera plus par QR.",
    visual: (
      <Screen>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <p className="text-[11px] text-foreground/50">Commande envoyée</p>
          <p className="mt-3 font-mono text-4xl tabular-nums text-foreground">23:41</p>
          <p className="mt-2 text-[11px] text-foreground/50">minutes d'attente</p>
          <p className="mt-6 animate-pulse rounded-full border border-foreground/20 px-3 py-1 text-[10px] text-foreground/60 motion-reduce:animate-none">
            En attente…
          </p>
        </div>
      </Screen>
    ),
  },
  {
    text: "Résultat : vos clients perdent confiance dans le numérique.",
    visual: (
      <div className="flex flex-col items-center gap-3 text-foreground/60">
        <span className="text-6xl leading-none">↺</span>
        <span className="text-xs font-semibold uppercase tracking-widest">Et le cercle recommence</span>
      </div>
    ),
  },
];

const SCENE_COUNT = 5;

/*
 * Les étapes du cercle, empilées les unes sous les autres : la page défile
 * normalement (pas de scène épinglée ni de carrousel), chaque étape apparaît
 * en fondu quand on l'atteint, avec sa petite jauge de confiance qui baisse.
 */
function useReveal() {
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
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

// Hauteur d'une étape : l'écran moins la barre du haut (4 rem) et la jauge
// épinglée (~4,5 rem), pour qu'une étape occupe l'écran sans laisser voir la suivante.
const STEP_H = "min-h-[calc(100svh-8.5rem)] scroll-mt-[8.5rem]";

function Step({ text, visual, isLast, onRestart, onNext, stepRef }: {
  text: ReactNode;
  visual: ReactNode;
  isLast: boolean;
  onRestart: () => void;
  onNext: () => void;
  stepRef: (el: HTMLDivElement | null) => void;
}) {
  const { ref, shown } = useReveal();
  return (
    <div
      ref={(el) => {
        ref.current = el;
        stepRef(el);
      }}
      className={`${STEP_H} flex flex-col items-center justify-center py-6 text-center transition-all duration-700 ease-out ${
        shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-8 opacity-0 blur-sm"
      }`}
    >
      <div className="grid h-[20rem] w-full place-items-center sm:h-[23rem]">
        {isLast ? (
          <button
            type="button"
            onClick={onRestart}
            aria-label="Et le cercle recommence : revenir au début"
            className="transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            {visual}
          </button>
        ) : (
          visual
        )}
      </div>
      <p className="mt-6 max-w-md text-2xl font-semibold leading-snug tracking-tight text-balance text-foreground sm:text-3xl">
        {text}
      </p>
      {!isLast && (
        <button
          type="button"
          onClick={onNext}
          aria-label="Étape suivante"
          className="mt-8 grid size-10 place-items-center rounded-full text-2xl leading-none text-foreground/50 transition-colors hover:text-foreground"
        >
          <span className="animate-bounce motion-reduce:animate-none">↓</span>
        </button>
      )}
    </div>
  );
}

export default function TrustLoop() {
  const topRef = useRef<HTMLDivElement>(null);
  // Cause montrée dans la première image (bricolé, mal pensé, qui plante), en boucle.
  const [cause, setCause] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setCause((x) => (x + 1) % CAUSE_COUNT), 4000);
    return () => clearInterval(id);
  }, []);
  // Le mot suit l'écran avec un temps de retard : l'écran change d'abord.
  const [word, setWord] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWord(cause), 550);
    return () => clearTimeout(t);
  }, [cause]);
  const scenes = buildScenes(cause, word);

  // Étape atteinte (son haut a passé 60 % de l'écran) : pilote la jauge épinglée.
  const stepEls = useRef<(HTMLDivElement | null)[]>([]);
  const [reached, setReached] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.6;
      setReached(stepEls.current.filter((el) => el && el.getBoundingClientRect().top < line).length);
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
  // 100 % avant la 1re étape, 0 % à la 4e (la 5e est le résultat).
  const trust = Math.round(100 * (1 - Math.min(reached, SCENE_COUNT - 1) / (SCENE_COUNT - 1)));

  return (
    <div ref={topRef} className="mx-auto max-w-3xl scroll-mt-24">
      {/* Jauge collée sous la barre du haut, le temps de la section seulement
          (position sticky : la page défile normalement). */}
      <div className="sticky top-16 z-10 -mx-5 mb-10 bg-background/85 px-5 py-4 backdrop-blur sm:mx-0 sm:px-0">
        <div className="mx-auto w-full max-w-sm">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-foreground/60">Confiance de vos clients</p>
          <div className="h-1 overflow-hidden rounded-full bg-foreground/10">
            <div
              className="h-full rounded-full bg-foreground shadow-[0_0_10px_rgba(255,255,255,0.6)] transition-[width] duration-700 ease-out"
              style={{ width: `${Math.max(trust, 2)}%` }}
            />
          </div>
        </div>
      </div>
      <div>
        {scenes.map((s, i) => (
          <div key={i}>
            <Step
              text={s.text}
              visual={s.visual}
              stepRef={(el) => {
                stepEls.current[i] = el;
              }}
              isLast={i === SCENE_COUNT - 1}
              onRestart={() => topRef.current?.scrollIntoView({ behavior: "smooth" })}
              onNext={() => stepEls.current[i + 1]?.scrollIntoView({ behavior: "smooth", block: "start" })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

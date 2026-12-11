import { useState, type ReactNode } from "react";
import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";

// event : nom de l'événement Umami envoyé au clic. Seul « pas encore » est
// compté : « déjà un outil » est sélectionné par défaut, ses clics ne diraient rien.
const situations: { label: string; answer: ReactNode; event?: string }[] = [
  { label: "J'ai déjà un outil", answer: "On vous sort de ce cercle." },
  {
    label: "Je n'en ai pas encore",
    event: "situation-pas-encore",
    answer: (
      <>
        N'entrez pas dans ce cercle.{" "}
        <span className="sm:block">
          Démarrez avec <AnimatedShinyText>votre outil</AnimatedShinyText>.
        </span>
      </>
    ),
  },
];

// Le lecteur choisit sa situation : une seule réponse affichée à la fois.
export default function ClientSituation() {
  const [active, setActive] = useState(0);

  return (
    <div className="text-center">
      <p className="text-foreground/60 text-lg sm:text-xl">Et vous ?</p>
      <div
        role="group"
        aria-label="Votre situation"
        className="border-foreground/15 mx-auto mt-4 inline-flex rounded-full border p-1"
      >
        {situations.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-pressed={active === i}
            data-umami-event={s.event}
            onClick={() => setActive(i)}
            className={`min-h-11 rounded-full px-4 text-sm transition-colors sm:px-5 sm:text-base ${
              active === i
                ? "bg-foreground text-background font-medium"
                : "text-foreground/60 hover:text-foreground"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <p
        key={active}
        aria-live="polite"
        className="text-foreground animate-in fade-in slide-in-from-bottom-1 mx-auto mt-6 min-h-[4.5rem] max-w-xl text-2xl font-semibold tracking-tight duration-500 sm:min-h-0 sm:text-3xl"
      >
        {situations[active].answer}
      </p>
    </div>
  );
}

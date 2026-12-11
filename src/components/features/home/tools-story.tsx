import { StickyScroll, type StickyItem } from "@/components/ui/sticky-scroll-reveal";

// Cadre de téléphone commun aux trois écrans.
function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-64 rounded-[2.5rem] border border-foreground/20 bg-background p-4 shadow-[0_20px_80px_-20px_rgba(255,255,255,0.18)] sm:w-72">
      <div className="mx-auto mb-5 h-1.5 w-14 rounded-full bg-foreground/15" />
      <div className="min-h-[22rem]">{children}</div>
    </div>
  );
}

function MenuScreen() {
  const dishes = [
    ["Colombo de poulet", "14 €"],
    ["Accras de morue", "8 €"],
    ["Bière", "5 €"],
  ];
  return (
    <Phone>
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/40">La carte</p>
      <div className="mt-3 space-y-3">
        {dishes.map(([name, price]) => (
          <div key={name} className="flex items-center gap-3">
            <div className="size-14 shrink-0 rounded-lg bg-gradient-to-br from-foreground/35 to-foreground/5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{name}</p>
              <div className="mt-1.5 h-1.5 w-20 rounded bg-foreground/15" />
            </div>
            <span className="whitespace-nowrap text-xs text-foreground/70">{price}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-lg bg-foreground py-2.5 text-center text-sm font-medium text-background">
        Commander
      </div>
    </Phone>
  );
}

// Le ticket de commande, en forme de bulle de discussion : il arrive dans le
// canal habituel de l'équipe (WhatsApp, écran…), sans changer ses habitudes.
function OrderScreen() {
  return (
    <div className="w-72 rounded-3xl rounded-bl-md border border-foreground/20 bg-background p-6 font-mono text-sm shadow-[0_20px_80px_-20px_rgba(255,255,255,0.18)]">
      <div className="flex items-center justify-between">
        <span className="text-foreground/50">Nouvelle commande</span>
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground/70 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2.5 rounded-full bg-foreground" />
        </span>
      </div>
      <p className="mt-5 text-xl text-foreground">Table 4</p>
      <div className="mt-4 space-y-1 border-t border-dashed border-foreground/20 pt-4 text-foreground/70">
        <p>2 × Bière</p>
        <p>1 × Accras de morue</p>
      </div>
      <p className="mt-5 flex items-center justify-end gap-1 text-xs text-foreground/40">
        WhatsApp · 21:04 <span className="tracking-[-0.3em]">✓✓</span>
      </p>
    </div>
  );
}

function ServedScreen() {
  return (
    <Phone>
      <div className="flex min-h-[20rem] flex-col items-center justify-center text-center">
        <div className="grid size-16 place-items-center rounded-full bg-foreground text-2xl text-background">✓</div>
        <p className="mt-5 text-lg font-semibold tracking-tight text-foreground">Commande servie</p>
        <p className="mt-1 text-xs text-foreground/50">Table 4 · en 6 min</p>
        <div className="mt-8 w-full rounded-lg border border-foreground/20 py-2.5 text-sm font-medium text-foreground">
          Commander à nouveau
        </div>
      </div>
    </Phone>
  );
}

const steps: StickyItem[] = [
  {
    eyebrow: "01",
    title: "Un outil qui vous sert, vous et vos clients.",
    description: "Simple pour vos clients, adapté à votre façon de travailler.",
    content: <MenuScreen />,
  },
  {
    eyebrow: "02",
    title: "Votre équipe s'en sert.",
    description:
      "La commande arrive par le canal que votre équipe utilise déjà : WhatsApp, écran, ticket. Rien ne change dans ses habitudes.",
    content: <OrderScreen />,
  },
  {
    eyebrow: "03",
    title: "Le client est servi. Il refait confiance au QR.",
    description: "La prochaine fois, il commande directement depuis sa table.",
    content: <ServedScreen />,
  },
];

export default function ToolsStory() {
  return <StickyScroll content={steps} />;
}

import { Link } from "@tanstack/react-router";
import { ArrowLeftRight, Heart, HelpCircle } from "lucide-react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { formatMxn, type TekiaComputer } from "@/lib/tekia-catalog";
import { useFavorites } from "@/lib/tekia-favorites";

export const GLOSSARY: Record<string, { title: string; text: string }> = {
  cpu: { title: "Procesador (CPU)", text: "Es el cerebro de la computadora. Determina qué tan rápido responde al abrir y usar tus programas." },
  ram: { title: "Memoria RAM", text: "Es la memoria temporal de trabajo. Más RAM permite tener varias aplicaciones y pestañas abiertas sin trabas." },
  ssd: { title: "Almacenamiento SSD", text: "Guarda tus archivos y programas de forma permanente y hace que tu equipo encienda en pocos segundos." },
  gpu: { title: "Tarjeta gráfica (GPU)", text: "Procesa lo que ves en pantalla. Es integrada para uso diario o dedicada para videojuegos, 3D y video pesado." },
  mxn: { title: "Presupuesto en MXN", text: "Montos orientativos en pesos mexicanos para ubicar opciones acordes a lo que planeas invertir." },
  pantalla: { title: "Pantalla", text: "El tamaño en pulgadas indica qué tan amplio ves tu trabajo; una resolución alta ofrece texto e imágenes más nítidos." },
  bateria: { title: "Duración de batería", text: "Horas aproximadas de uso sin conectar el cargador en tareas cotidianas como navegar y escribir." },
};

export function pageHead(title: string, description: string) {
  return { meta: [
    { title: `${title} | Tekia` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Tekia` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] };
}

export function PageIntro({ section, title, children }: { section: string; title: string; children: ReactNode }) {
  return (
    <div className="tekia-page-intro mb-8">
      <div className="relative z-10 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-background/80 px-3.5 py-1 text-xs font-semibold tracking-wide text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-secondary" aria-hidden="true" />
          {section}
        </span>
        <h1 className="mt-3 text-balance text-primary">{title}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{children}</p>
      </div>
      <span className="tekia-circuit-orbit" aria-hidden="true" />
    </div>
  );
}

export function EmptySpace({ title, children, icon, action }: { title: string; children: ReactNode; icon?: ReactNode; action?: ReactNode }) {
  return (
    <div className="tekia-card flex min-h-64 flex-col items-center justify-center gap-3 bg-surface p-8 text-center">
      {icon && (
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/35 text-primary">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-primary">{title}</h3>
      <p className="max-w-md text-sm text-muted-foreground">{children}</p>
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}

export function InfoTip({ termKey, label }: { termKey: keyof typeof GLOSSARY; label?: string }) {
  const entry = GLOSSARY[termKey];
  if (!entry) return null;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`Explicación sobre ${label ?? entry.title}`}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-accent/35 text-primary transition-colors hover:bg-secondary hover:text-secondary-foreground"
        >
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-72 rounded-xl border border-border bg-popover p-4 text-left shadow-lg">
        <p className="font-semibold text-primary">{entry.title}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-foreground">{entry.text}</p>
      </PopoverContent>
    </Popover>
  );
}

export function ComputerCard({
  computer,
  highlightLabel,
  comparePartnerId,
}: {
  computer: TekiaComputer;
  highlightLabel?: string;
  comparePartnerId?: string;
}) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(computer.id);

  const handleFavorite = () => {
    const added = toggleFavorite(computer.id);
    toast.success(added ? `${computer.name} se guardó en tus favoritos.` : `${computer.name} se quitó de tus favoritos.`);
  };

  return (
    <article className="tekia-card tekia-card-interactive flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <span className="rounded-full bg-accent/35 px-3 py-1 text-xs font-semibold text-primary">
            {highlightLabel ?? computer.category}
          </span>
          <span className="font-display text-xl font-bold text-primary">
            {formatMxn(computer.priceMxn)} <span className="text-xs font-medium text-muted-foreground">MXN</span>
          </span>
        </div>
        <h3 className="mt-3 text-lg font-bold text-primary">{computer.name}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{computer.summary}</p>
        <dl className="mt-4 grid grid-cols-1 gap-2 rounded-xl bg-surface p-3.5 text-sm sm:grid-cols-2">
          <div><dt className="text-xs font-semibold text-muted-foreground">Procesador</dt><dd className="font-medium text-foreground">{computer.processor}</dd></div>
          <div><dt className="text-xs font-semibold text-muted-foreground">Memoria RAM</dt><dd className="font-medium text-foreground">{computer.ramGb} GB</dd></div>
          <div><dt className="text-xs font-semibold text-muted-foreground">Almacenamiento</dt><dd className="font-medium text-foreground">{computer.storage}</dd></div>
          <div><dt className="text-xs font-semibold text-muted-foreground">Gráficos</dt><dd className="font-medium text-foreground">{computer.gpu}</dd></div>
          <div><dt className="text-xs font-semibold text-muted-foreground">Pantalla</dt><dd className="font-medium text-foreground">{computer.screen}</dd></div>
          <div><dt className="text-xs font-semibold text-muted-foreground">Batería y peso</dt><dd className="font-medium text-foreground">Hasta {computer.batteryHours} h · {computer.weightKg} kg</dd></div>
        </dl>
      </div>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <Button
          type="button"
          variant={saved ? "complementary" : "secondary"}
          onClick={handleFavorite}
          aria-pressed={saved}
          className="flex-1"
        >
          <Heart className={saved ? "fill-current" : ""} aria-hidden="true" />
          {saved ? "En favoritos" : "Guardar en favoritos"}
        </Button>
        <Button variant="outline" asChild>
          <Link
            to="/comparador"
            search={{ a: computer.id, ...(comparePartnerId ? { b: comparePartnerId } : {}) }}
          >
            <ArrowLeftRight aria-hidden="true" />
            Comparar
          </Link>
        </Button>
      </div>
    </article>
  );
}
import {
  BatteryCharging,
  CircuitBoard,
  Cpu,
  Fan,
  HardDrive,
  Lightbulb,
  MemoryStick,
  MonitorPlay,
  Sparkles,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import {
  DID_YOU_KNOW_FACTS,
  HARDWARE_COMPONENTS,
  type ComponentId,
} from "@/lib/tekia-learn-data";

const ICONS: Record<ComponentId, ComponentType<{ className?: string }>> = {
  cpu: Cpu,
  ram: MemoryStick,
  ssd: HardDrive,
  gpu: MonitorPlay,
  motherboard: CircuitBoard,
  battery: BatteryCharging,
  cooling: Fan,
};

const DIAGRAM_SLOTS: Array<{ id: ComponentId; x: number; y: number; w: number; h: number; label: string }> = [
  { id: "motherboard", x: 30, y: 28, w: 360, h: 214, label: "Tarjeta madre" },
  { id: "cooling", x: 48, y: 64, w: 94, h: 74, label: "Refrigeración" },
  { id: "cpu", x: 158, y: 64, w: 90, h: 74, label: "CPU" },
  { id: "ram", x: 264, y: 64, w: 108, h: 40, label: "RAM" },
  { id: "ssd", x: 264, y: 114, w: 108, h: 40, label: "SSD" },
  { id: "gpu", x: 48, y: 154, w: 200, h: 70, label: "Tarjeta gráfica (GPU)" },
  { id: "battery", x: 264, y: 168, w: 108, h: 56, label: "Batería" },
];

export function ComponentExplorer() {
  const [selectedId, setSelectedId] = useState<ComponentId>("cpu");
  const current = HARDWARE_COMPONENTS.find((c) => c.id === selectedId) ?? HARDWARE_COMPONENTS[0]!;
  const CurrentIcon = ICONS[current.id];

  return (
    <div className="space-y-10">
      <div className="grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="tekia-card p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-primary">Interior interactivo de una computadora</h2>
            <span className="rounded-full bg-accent/35 px-3 py-1 text-xs font-semibold text-primary">
              Selecciona una pieza
            </span>
          </div>
          <p className="mt-1.5 text-sm text-muted-foreground">
            Haz clic o usa el teclado en cualquier componente del diagrama o de la lista inferior para ver qué hace.
          </p>

          <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-surface p-3 sm:p-4">
            <svg
              viewBox="0 0 420 270"
              role="img"
              aria-label="Diagrama interactivo de los componentes internos de una computadora"
              className="h-auto w-full select-none"
            >
              <rect x="12" y="12" width="396" height="246" rx="22" fill="var(--background)" stroke="var(--primary)" strokeWidth="2.5" />
              {DIAGRAM_SLOTS.map((slot) => {
                const active = selectedId === slot.id;
                const isBoard = slot.id === "motherboard";
                return (
                  <g
                    key={slot.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Explorar ${slot.label}`}
                    aria-pressed={active}
                    onClick={() => setSelectedId(slot.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(slot.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={slot.x}
                      y={slot.y}
                      width={slot.w}
                      height={slot.h}
                      rx={isBoard ? 16 : 12}
                      fill={
                        active
                          ? isBoard
                            ? "color-mix(in oklab, var(--accent) 42%, var(--background))"
                            : "var(--primary)"
                          : isBoard
                            ? "var(--surface)"
                            : "color-mix(in oklab, var(--secondary) 28%, var(--background))"
                      }
                      stroke={active ? "var(--primary)" : "var(--complementary)"}
                      strokeWidth={active ? 3 : 1.5}
                    />
                    <text
                      x={isBoard ? slot.x + 16 : slot.x + slot.w / 2}
                      y={isBoard ? slot.y + 22 : slot.y + slot.h / 2 + 4}
                      textAnchor={isBoard ? "start" : "middle"}
                      fontSize={isBoard ? 11 : 12}
                      fontWeight={700}
                      fill={active && !isBoard ? "var(--primary-foreground)" : "var(--primary)"}
                    >
                      {slot.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Lista de componentes">
            {HARDWARE_COMPONENTS.map((comp) => {
              const Icon = ICONS[comp.id];
              const active = selectedId === comp.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                    active
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-background text-primary hover:border-secondary hover:bg-surface"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {comp.shortName}
                </button>
              );
            })}
          </div>
        </div>

        <article className="tekia-card h-full p-6 sm:p-7" aria-live="polite">
          <div className="flex items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-complementary text-complementary-foreground shadow-sm">
              <CurrentIcon className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-complementary">Componente seleccionado</p>
              <h3 className="text-2xl font-bold text-primary">{current.name}</h3>
            </div>
          </div>

          <p className="mt-4 text-base leading-relaxed text-foreground">{current.summary}</p>

          <div className="mt-5 space-y-3.5">
            <div className="rounded-2xl bg-surface p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Función principal</p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">{current.mainFunction}</p>
            </div>

            <div className="rounded-2xl border border-accent bg-accent/20 p-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Ejemplo de la vida diaria
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground">{current.everydayExample}</p>
            </div>

            <div className="rounded-2xl border border-border bg-background p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-complementary">Consejo al elegir</p>
              <p className="mt-1 text-sm text-muted-foreground">{current.tip}</p>
            </div>
          </div>
        </article>
      </div>

      <section aria-labelledby="did-you-know-heading" className="tekia-teal-panel p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Lightbulb className="h-6 w-6 text-accent" aria-hidden="true" />
          <h2 id="did-you-know-heading" className="text-2xl">¿Sabías que?</h2>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DID_YOU_KNOW_FACTS.map((fact) => (
            <article key={fact.title} className="h-full rounded-2xl border border-primary-foreground/10 bg-background/12 p-4 backdrop-blur-xs transition-transform hover:-translate-y-1">
              <h3 className="text-base font-bold text-primary-foreground">{fact.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/90">{fact.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
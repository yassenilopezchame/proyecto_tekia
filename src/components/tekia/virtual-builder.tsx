import { Check, CheckCircle2, Cpu, HardDrive, Laptop, MemoryStick, MonitorPlay, RotateCcw, Wrench } from "lucide-react";
import { useState, type ComponentType } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  BUILDER_CATEGORIES,
  type BuilderCategoryId,
  type BuilderOption,
} from "@/lib/tekia-learn-data";

const CAT_ICONS: Record<BuilderCategoryId, ComponentType<{ className?: string }>> = {
  type: Laptop,
  cpu: Cpu,
  ram: MemoryStick,
  ssd: HardDrive,
  gpu: MonitorPlay,
};

export function VirtualBuilder() {
  const [activeCat, setActiveCat] = useState<BuilderCategoryId>("type");
  const [selections, setSelections] = useState<Partial<Record<BuilderCategoryId, BuilderOption>>>({});
  const [built, setBuilt] = useState(false);

  const category = BUILDER_CATEGORIES.find((c) => c.id === activeCat) ?? BUILDER_CATEGORIES[0]!;
  const chosenCount = Object.keys(selections).length;
  const totalCount = BUILDER_CATEGORIES.length;
  const allSelected = chosenCount === totalCount;
  const progress = Math.round((chosenCount / totalCount) * 100);

  const handleSelect = (catId: BuilderCategoryId, option: BuilderOption) => {
    setSelections((prev) => ({ ...prev, [catId]: option }));
    setBuilt(false);
  };

  const handleBuild = () => {
    if (!allSelected) {
      toast.info("Elige una opción en cada categoría para construir tu computadora virtual.");
      return;
    }
    setBuilt(true);
    toast.success("¡Computadora virtual construida! Revisa el resumen de tu configuración.");
  };

  const handleReset = () => {
    setSelections({});
    setActiveCat("type");
    setBuilt(false);
    toast.info("Configuración reiniciada. Puedes volver a elegir tus piezas.");
  };

  const totalScore = Object.values(selections).reduce((acc, opt) => acc + (opt?.score ?? 0), 0);
  const buildProfile =
    totalScore >= 13
      ? { title: "Equipo de alto rendimiento", text: "Tu combinación destaca para edición de video, diseño 3D, arquitectura y videojuegos exigentes." }
      : totalScore >= 9
        ? { title: "Equipo equilibrado y versátil", text: "Ideal para trabajar con varias aplicaciones, programar, estudiar y hacer diseño gráfico con fluidez." }
        : { title: "Equipo práctico y eficiente", text: "Excelente para tareas escolares, navegación, videollamadas y trabajo diario con buena eficiencia energética." };

  return (
    <div className="space-y-8">
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <div className="tekia-card p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-complementary">Constructor guiado</p>
              <h2 className="mt-1 text-xl font-bold text-primary">Elige cada componente</h2>
            </div>
            <span className="rounded-full bg-accent/30 px-3 py-1 text-sm font-semibold text-primary">{chosenCount} de {totalCount}</span>
          </div>
          <div className="tekia-progress-track mt-4" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso del constructor virtual">
            <div className="tekia-progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Categorías de componentes">
            {BUILDER_CATEGORIES.map((cat) => {
              const Icon = CAT_ICONS[cat.id];
              const isActive = cat.id === activeCat;
              const isDone = Boolean(selections[cat.id]);
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="builder-options"
                  onClick={() => setActiveCat(cat.id)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-md"
                      : isDone
                        ? "border-secondary bg-accent/25 text-primary hover:border-primary"
                        : "border-border bg-background text-foreground hover:border-secondary hover:bg-surface"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{cat.shortTitle}</span>
                  {isDone && (
                    <span className={`flex h-4 w-4 items-center justify-center rounded-full ${isActive ? "bg-background/20" : "bg-primary text-primary-foreground"}`}>
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-surface/60 p-4 sm:p-5" id="builder-options" role="tabpanel">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                {(() => {
                  const Icon = CAT_ICONS[category.id];
                  return <Icon className="h-5 w-5" aria-hidden="true" />;
                })()}
              </span>
              <div>
                <h3 className="text-lg font-bold text-primary">{category.title}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{category.helper}</p>
              </div>
            </div>

            <div className="mt-4 grid gap-3" role="group" aria-label={`Opciones para ${category.title}`}>
              {category.options.map((option) => {
                const selected = selections[category.id]?.id === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    data-selected={selected}
                    aria-pressed={selected}
                    onClick={() => handleSelect(category.id, option)}
                    className="tekia-choice block w-full bg-background p-4 text-left"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-base font-bold text-primary">{option.name}</span>
                        <span className="mt-1 inline-flex rounded-full bg-accent/30 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          {option.level} · {option.specs}
                        </span>
                      </span>
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background text-transparent"}`} aria-hidden="true">
                        <Check className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{option.explanation}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="tekia-card bg-surface p-5 sm:p-6" aria-label="Vista previa de tu computadora virtual">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-complementary">Vista previa</p>
              <h3 className="mt-1 text-lg font-bold text-primary">Tu computadora virtual</h3>
            </div>
            <span className="rounded-full bg-primary px-3 py-1 font-display text-xs font-bold text-primary-foreground">{progress}%</span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">Cada ranura se ilumina conforme eliges tus componentes.</p>

          <div className="mx-auto mt-6 w-full max-w-sm" aria-hidden="true">
            <div className="tekia-device">
              <div className="tekia-device-screen flex flex-col items-center justify-center p-5 text-center">
                <div className="relative z-10">
                  <Laptop className="mx-auto h-8 w-8 text-accent" />
                  <p className="mt-2 font-display text-sm font-bold text-primary-foreground">
                    {selections.type ? selections.type.name : "Tu equipo aparecerá aquí"}
                  </p>
                  <div className="mt-4 flex justify-center gap-2">
                    {BUILDER_CATEGORIES.slice(1).map((cat) => {
                      const Icon = CAT_ICONS[cat.id];
                      const picked = selections[cat.id];
                      return (
                        <span key={cat.id} className={`flex h-8 w-8 items-center justify-center rounded-lg border ${picked ? "border-accent bg-background/20 text-accent" : "border-dashed border-primary-foreground/30 text-primary-foreground/40"}`}>
                          <Icon className="h-4 w-4" />
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <div className="tekia-device-base" />
          </div>

          <div className="mt-6 rounded-2xl border border-border bg-background p-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                <Laptop className="h-4 w-4 text-complementary" aria-hidden="true" />
                Resumen de piezas
              </span>
              <span className="text-xs font-semibold text-muted-foreground">{chosenCount}/{totalCount}</span>
            </div>

            <ul className="mt-3 space-y-2">
              {BUILDER_CATEGORIES.map((cat) => {
                const picked = selections[cat.id];
                const Icon = CAT_ICONS[cat.id];
                return (
                  <li key={cat.id} className={`flex items-center gap-3 rounded-xl border p-2.5 transition-colors ${picked ? "border-secondary bg-accent/20" : "border-dashed border-border bg-surface"}`}>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${picked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{cat.shortTitle}</p>
                      <p className="truncate text-sm font-bold text-primary">{picked ? picked.name : "Pendiente por elegir"}</p>
                    </div>
                    {picked && <CheckCircle2 className="h-4 w-4 shrink-0 text-complementary" aria-label="Seleccionado" />}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Button type="button" size="lg" onClick={handleBuild} className="w-full flex-1">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Construir mi computadora
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={handleReset} className="w-full sm:w-auto">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Reiniciar
            </Button>
          </div>
        </aside>
      </div>

      {built && allSelected && (
        <section className="tekia-teal-panel p-6 sm:p-8" aria-live="polite">
          <p className="inline-flex items-center gap-2 rounded-full bg-background/15 px-3.5 py-1 text-xs font-semibold text-primary-foreground">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Configuración completada
          </p>
          <h3 className="mt-3 text-2xl font-bold">{buildProfile.title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">{buildProfile.text}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {BUILDER_CATEGORIES.map((cat) => (
              <div key={cat.id} className="rounded-xl border border-primary-foreground/10 bg-background/12 p-3.5">
                <p className="text-xs font-semibold text-accent">{cat.shortTitle}</p>
                <p className="mt-1 text-sm font-bold text-primary-foreground">{selections[cat.id]?.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

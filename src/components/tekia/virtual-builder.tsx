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
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="tekia-card p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-primary">Elige cada componente</h2>
            <span className="text-sm font-semibold text-complementary">{chosenCount} de {totalCount} seleccionados</span>
          </div>
          <div className="tekia-progress-track mt-3" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Progreso del constructor virtual">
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
                  onClick={() => setActiveCat(cat.id)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : isDone
                        ? "border-secondary bg-accent/25 text-primary"
                        : "border-border bg-background text-foreground hover:bg-surface"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{cat.shortTitle}</span>
                  {isDone && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-bold text-primary">{category.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{category.helper}</p>

            <div className="mt-4 space-y-3">
              {category.options.map((option) => {
                const selected = selections[category.id]?.id === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    data-selected={selected}
                    aria-pressed={selected}
                    onClick={() => handleSelect(category.id, option)}
                    className="tekia-choice block w-full p-4 text-left"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-primary">{option.name}</span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/35 px-2.5 py-0.5 text-xs font-semibold text-primary">
                        {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        {option.level} · {option.specs}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-muted-foreground">{option.explanation}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <aside className="tekia-card bg-surface p-5 sm:p-6" aria-label="Vista previa de tu computadora virtual">
          <h3 className="text-lg font-bold text-primary">Tu computadora virtual</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Cada ranura se enciende conforme eliges tus componentes.
          </p>

          <div className="mt-4 rounded-2xl border border-border bg-background p-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                <Laptop className="h-4 w-4 text-complementary" aria-hidden="true" />
                {selections.type ? selections.type.name : "Elige el tipo de equipo"}
              </span>
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold text-primary">
                {progress}%
              </span>
            </div>

            <ul className="mt-3 space-y-2.5">
              {BUILDER_CATEGORIES.map((cat) => {
                const picked = selections[cat.id];
                const Icon = CAT_ICONS[cat.id];
                return (
                  <li
                    key={cat.id}
                    className={`flex items-start gap-3 rounded-xl border p-3 transition-colors ${
                      picked ? "border-secondary bg-accent/20" : "border-dashed border-border bg-surface"
                    }`}
                  >
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${picked ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-muted-foreground">{cat.title}</p>
                      <p className="text-sm font-bold text-primary">
                        {picked ? picked.name : "Pendiente por elegir"}
                      </p>
                      {picked && <p className="mt-0.5 text-xs text-muted-foreground">{picked.explanation}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button type="button" size="lg" onClick={handleBuild} className="flex-1">
              <Wrench className="h-4 w-4" aria-hidden="true" />
              Construir mi computadora
            </Button>
            <Button type="button" variant="outline" size="lg" onClick={handleReset}>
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
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
            {buildProfile.text}
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {BUILDER_CATEGORIES.map((cat) => (
              <div key={cat.id} className="rounded-xl bg-background/12 p-3.5">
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
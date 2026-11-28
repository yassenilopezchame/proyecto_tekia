import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Code2,
  Film,
  Gamepad2,
  GraduationCap,
  Laptop,
  Palette,
  Sparkles,
} from "lucide-react";
import { useState, type ComponentType } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AdvisorResults } from "@/components/tekia/advisor-results";
import { InfoTip, PageIntro, pageHead } from "@/components/tekia/shared";
import {
  ACTIVITY_OPTIONS,
  BUDGET_PRESETS,
  PRIORITY_OPTIONS,
  USE_CASES,
  buildRecommendation,
  type AdvisorRecommendation,
  type UseCaseId,
} from "@/lib/tekia-advisor";
import { formatMxn } from "@/lib/tekia-catalog";

export const Route = createFileRoute("/asesor")({
  head: () =>
    pageHead(
      "Asesor tecnológico",
      "Responde un cuestionario interactivo paso a paso para descubrir qué computadora se adapta a tus necesidades y presupuesto en MXN.",
    ),
  component: Advisor,
});

const USE_ICONS: Record<UseCaseId, ComponentType<{ className?: string }>> = {
  estudio: GraduationCap,
  oficina: Briefcase,
  programacion: Code2,
  diseno: Palette,
  arquitectura: Building2,
  video: Film,
  videojuegos: Gamepad2,
  general: Laptop,
};

const STEP_TITLES = [
  "Uso principal",
  "Programas y actividades",
  "Presupuesto (MXN)",
  "Características clave",
  "Resumen y recomendación",
] as const;

function Advisor() {
  const [step, setStep] = useState(1);
  const [useCase, setUseCase] = useState<UseCaseId | "">("");
  const [activities, setActivities] = useState<string[]>([]);
  const [otherActivities, setOtherActivities] = useState("");
  const [budgetInput, setBudgetInput] = useState("");
  const [budgetPresetLabel, setBudgetPresetLabel] = useState("");
  const [priorities, setPriorities] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [recommendation, setRecommendation] = useState<AdvisorRecommendation | null>(null);

  const progressPercent = Math.round((step / 5) * 100);
  const selectedBudgetPreset = BUDGET_PRESETS.find((preset) => preset.label === budgetPresetLabel);
  const parsedBudget = selectedBudgetPreset
    ? selectedBudgetPreset.maxBudgetMxn
    : Number(budgetInput.replaceAll(",", "").trim());
  const hasValidBudget = Boolean(selectedBudgetPreset) || (
    !budgetPresetLabel &&
    budgetInput.trim() !== "" &&
    parsedBudget !== null &&
    Number.isFinite(parsedBudget) &&
    parsedBudget >= 3000 &&
    parsedBudget <= 250000
  );

  const toggleItem = (list: string[], setter: (v: string[]) => void, value: string) => {
    setError("");
    setter(list.includes(value) ? list.filter((i) => i !== value) : [...list, value]);
  };

  const handleNext = () => {
    setError("");
    if (step === 1 && !useCase) return setError("Elige una opción principal para continuar.");
    if (step === 2 && activities.length === 0) return setError("Selecciona al menos una actividad o programa.");
    if (step === 2 && activities.includes("Otros") && !otherActivities.trim()) {
      return setError("Escribe qué otros programas necesitas o desmarca la opción Otros.");
    }
    if (step === 3 && !hasValidBudget) {
      return setError("Elige una opción de presupuesto o escribe un monto válido entre $3,000 y $250,000 MXN.");
    }
    if (step === 4 && priorities.length === 0) return setError("Selecciona al menos una característica importante para ti.");
    setStep((s) => Math.min(5, s + 1));
  };

  const handleGenerate = () => {
    if (!useCase || !hasValidBudget) return;
    const result = buildRecommendation({
      useCase,
      activities,
      otherActivities: otherActivities.trim(),
      budgetMxn: parsedBudget,
      budgetPresetLabel,
      priorities,
    });
    setRecommendation(result);
    toast.success("¡Listo! Generamos tu recomendación personalizada.");
  };

  const handleReset = () => {
    setStep(1);
    setUseCase("");
    setActivities([]);
    setOtherActivities("");
    setBudgetInput("");
    setBudgetPresetLabel("");
    setPriorities([]);
    setError("");
    setRecommendation(null);
  };

  const selectedUseLabel = USE_CASES.find((u) => u.id === useCase)?.label ?? "";

  return (
    <div className="tekia-shell py-10 sm:py-12">
      <PageIntro section="Asesor tecnológico" title="Encuentra la computadora ideal para ti">
        Responde 4 pasos sencillos eligiendo tarjetas y opciones rápidas. Al final verás un resumen y recomendaciones claras para tu presupuesto.
      </PageIntro>

      {recommendation ? (
        <AdvisorResults
          recommendation={recommendation}
          onEdit={() => setRecommendation(null)}
          onReset={handleReset}
        />
      ) : (
        <div className="tekia-card p-5 sm:p-8">
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-primary">
                Paso {step} de 5 · {STEP_TITLES[step - 1]}
              </span>
              <span className="font-medium text-muted-foreground">{progressPercent}% completado</span>
            </div>
            <div
              className="tekia-progress-track mt-2.5"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progreso del asesor: paso ${step} de 5`}
            >
              <div className="tekia-progress-fill" style={{ width: `${progressPercent}%` }} />
            </div>
            <ol className="mt-4 grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="Pasos del asesor">
              {STEP_TITLES.map((title, itemIndex) => {
                const itemStep = itemIndex + 1;
                const active = step === itemStep;
                const completed = step > itemStep;
                return (
                  <li
                    key={title}
                    aria-current={active ? "step" : undefined}
                    className={`flex min-w-0 items-center gap-2 rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : completed
                          ? "border-secondary/50 bg-accent/20 text-primary"
                          : "border-border bg-surface text-muted-foreground"
                    }`}
                  >
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg font-display ${active ? "bg-background/15" : completed ? "bg-primary text-primary-foreground" : "bg-background"}`}>
                      {completed ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : itemStep}
                    </span>
                    <span className="hidden truncate lg:block">{title}</span>
                  </li>
                );
              })}
            </ol>
          </div>

          {step === 1 && (
            <fieldset>
              <legend className="font-display text-xl font-bold text-primary">
                Paso 1. ¿Para qué utilizarás tu computadora?
              </legend>
              <p className="mt-1 text-sm text-muted-foreground">Elige la actividad principal que tendrá tu equipo.</p>
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {USE_CASES.map((item) => {
                  const Icon = USE_ICONS[item.id];
                  const selected = useCase === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-selected={selected}
                      aria-pressed={selected}
                      onClick={() => {
                        setUseCase(item.id);
                        setError("");
                      }}
                      className="tekia-choice flex items-start gap-3.5 p-4 text-left"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/35 text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-semibold text-primary">{item.label}</span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">{item.hint}</span>
                      </span>
                      {selected && (
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="font-display text-xl font-bold text-primary">
                Paso 2. ¿Qué actividades o programas necesitas utilizar?
              </legend>
              <p className="mt-1 text-sm text-muted-foreground">Puedes seleccionar todas las opciones que necesites.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ACTIVITY_OPTIONS.map((option) => {
                  const selected = activities.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      data-selected={selected}
                      aria-pressed={selected}
                      onClick={() => toggleItem(activities, setActivities, option)}
                      className="tekia-choice flex items-center justify-between gap-3 p-4 text-left"
                    >
                      <span className="text-sm font-semibold text-foreground">{option}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                          selected ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background"
                        }`}
                        aria-hidden="true"
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              {activities.includes("Otros") && (
                <div className="mt-5 max-w-xl">
                  <label htmlFor="other-activities" className="block text-sm font-semibold text-primary">
                    ¿Qué otros programas o actividades utilizas?
                  </label>
                  <input
                    id="other-activities"
                    type="text"
                    value={otherActivities}
                    onChange={(e) => {
                      setOtherActivities(e.target.value);
                      setError("");
                    }}
                    placeholder="Ejemplo: Canva, MATLAB, edición de audio, contabilidad..."
                    className="tekia-input mt-2"
                  />
                </div>
              )}
            </fieldset>
          )}

          {step === 3 && (
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-primary">Paso 3. ¿Cuál es tu presupuesto aproximado?</h2>
                <InfoTip termKey="mxn" label="Presupuesto en MXN" />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                Elige una opción rápida o escribe tu presupuesto aproximado en pesos mexicanos (MXN).
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {BUDGET_PRESETS.map((preset) => {
                  const selected = budgetPresetLabel === preset.label;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      data-selected={selected}
                      aria-pressed={selected}
                      onClick={() => {
                        setBudgetPresetLabel(preset.label);
                        setBudgetInput("");
                        setError("");
                      }}
                      className="tekia-choice flex items-center justify-between gap-2 p-4 text-left"
                    >
                      <span className="font-semibold text-primary">{preset.label}</span>
                      {selected && (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 max-w-sm">
                <label htmlFor="budget-mxn" className="block text-sm font-semibold text-primary">
                  O escribe tu monto en pesos mexicanos (MXN)
                </label>
                <div className="tekia-input tekia-budget-field mt-2">
                  <span className="pointer-events-none shrink-0 font-semibold text-muted-foreground" aria-hidden="true">$</span>
                  <input
                    id="budget-mxn"
                    type="number"
                    min={3000}
                    max={250000}
                    step={500}
                    value={budgetInput}
                    onChange={(e) => {
                      setBudgetInput(e.target.value);
                      setBudgetPresetLabel("");
                      setError("");
                    }}
                    placeholder="14000"
                    className="tekia-budget-amount"
                  />
                  <span className="pointer-events-none shrink-0 text-xs font-semibold text-muted-foreground">MXN</span>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <fieldset>
              <legend className="font-display text-xl font-bold text-primary">
                Paso 4. ¿Qué características son importantes para ti?
              </legend>
              <p className="mt-1 text-sm text-muted-foreground">Selecciona todas las que valorarías en tu equipo.</p>
              <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {PRIORITY_OPTIONS.map((option) => {
                  const selected = priorities.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      data-selected={selected}
                      aria-pressed={selected}
                      onClick={() => toggleItem(priorities, setPriorities, option)}
                      className="tekia-choice flex items-center justify-between gap-3 p-4 text-left"
                    >
                      <span className="text-sm font-semibold text-foreground">{option}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${
                          selected ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background"
                        }`}
                        aria-hidden="true"
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {step === 5 && (
            <div>
              <h2 className="text-xl font-bold text-primary">Paso 5. Revisa tu resumen</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Verifica tus respuestas antes de ver tu recomendación personalizada. Puedes regresar a cualquier paso si deseas cambiar algo.
              </p>
              <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-complementary">Uso principal</dt>
                  <dd className="mt-1 font-semibold text-primary">{selectedUseLabel}</dd>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-complementary">Presupuesto aproximado</dt>
                  <dd className="mt-1 font-semibold text-primary">
                    {budgetPresetLabel || (parsedBudget !== null ? `${formatMxn(parsedBudget)} MXN` : "")}
                  </dd>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-complementary">Programas y actividades</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {activities.map((a) => (
                      <span key={a} className="rounded-full bg-accent/35 px-2.5 py-0.5 text-xs font-medium text-primary">
                        {a === "Otros" && otherActivities.trim() ? `Otros: ${otherActivities.trim()}` : a}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="rounded-2xl border border-border bg-surface p-4">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-complementary">Lo más importante para ti</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {priorities.map((p) => (
                      <span key={p} className="rounded-full bg-accent/35 px-2.5 py-0.5 text-xs font-medium text-primary">
                        {p}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {error && (
            <p role="alert" className="mt-5 rounded-xl border-2 border-primary bg-accent/25 px-4 py-3 text-sm font-medium text-primary">
              {error}
            </p>
          )}

          <div className="mt-8 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-border pt-6 sm:flex-row sm:items-center">
            <Button type="button" variant="outline" onClick={() => { setError(""); setStep((s) => Math.max(1, s - 1)); }} disabled={step === 1}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Regresar
            </Button>

            {step < 5 ? (
              <Button type="button" size="lg" onClick={handleNext}>
                Continuar
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button type="button" size="lg" variant="default" onClick={handleGenerate}>
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Ver mi recomendación
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
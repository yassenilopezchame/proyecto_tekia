import { createFileRoute } from "@tanstack/react-router";
import { Award, Cpu, Wrench } from "lucide-react";
import { ComponentExplorer } from "@/components/tekia/component-explorer";
import { PageIntro, pageHead } from "@/components/tekia/shared";
import { TechQuiz } from "@/components/tekia/tech-quiz";
import { VirtualBuilder } from "@/components/tekia/virtual-builder";

type ExploreTab = "componentes" | "constructor" | "retos";

function parseTab(raw: unknown): ExploreTab | undefined {
  if (raw === "componentes" || raw === "constructor" || raw === "retos") return raw;
  return undefined;
}

export const Route = createFileRoute("/explora")({
  validateSearch: (search: Record<string, unknown>): { tab?: ExploreTab } => {
    const parsed = parseTab(search["tab"]);
    return parsed ? { tab: parsed } : {};
  },
  head: () =>
    pageHead(
      "Explora y aprende",
      "Conoce los componentes de una computadora, construye tu computadora virtual y pon a prueba tus conocimientos.",
    ),
  component: ExploreAndLearn,
});

const TABS: Array<{ id: ExploreTab; label: string; subtitle: string; icon: typeof Cpu }> = [
  { id: "componentes", label: "Conoce los componentes", subtitle: "Diagrama interactivo y datos curiosos", icon: Cpu },
  { id: "constructor", label: "Construye tu computadora", subtitle: "Simulador educativo paso a paso", icon: Wrench },
  { id: "retos", label: "Pequeños retos", subtitle: "Cuestionario con explicaciones", icon: Award },
];

function ExploreAndLearn() {
  const search = Route.useSearch();
  const tab: ExploreTab = search.tab ?? "componentes";
  const navigate = Route.useNavigate();

  const setTab = (next: ExploreTab) => {
    void navigate({ search: { tab: next }, replace: true });
  };

  return (
    <div className="tekia-shell py-10 sm:py-12">
      <PageIntro section="Explora y aprende" title="Conoce y construye tu computadora">
        Explora las piezas de una computadora con ejemplos sencillos, arma tu propio equipo virtual y refuerza lo aprendido con retos rápidos.
      </PageIntro>

      <div className="mb-8 grid gap-3 sm:grid-cols-3" role="tablist" aria-label="Apartados de Explora y aprende">
        {TABS.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`flex h-full items-center gap-3.5 rounded-2xl border-2 p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 ${
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-border bg-card text-foreground hover:border-secondary hover:bg-surface"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  active ? "bg-background/15 text-primary-foreground" : "bg-accent/35 text-primary"
                }`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className={`block font-display text-base font-bold ${active ? "text-primary-foreground" : "text-primary"}`}>
                  {item.label}
                </span>
                <span className={`block text-xs ${active ? "text-primary-foreground/85" : "text-muted-foreground"}`}>
                  {item.subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {tab === "componentes" && <ComponentExplorer />}
      {tab === "constructor" && <VirtualBuilder />}
      {tab === "retos" && <TechQuiz />}
    </div>
  );
}
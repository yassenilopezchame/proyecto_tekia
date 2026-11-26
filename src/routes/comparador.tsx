import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeftRight, CheckCircle2, Heart, Scale, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { InfoTip, PageIntro, pageHead } from "@/components/tekia/shared";
import { TEKIA_CATALOG, formatMxn, getComputerById, hasAdvantage, type TekiaComputer } from "@/lib/tekia-catalog";
import { useFavorites } from "@/lib/tekia-favorites";

export const Route = createFileRoute("/comparador")({
  validateSearch: (search: Record<string, unknown>) => ({
    ...(typeof search["a"] === "string" ? { a: search["a"] } : {}),
    ...(typeof search["b"] === "string" ? { b: search["b"] } : {}),
  }),
  head: () =>
    pageHead(
      "Comparador de computadoras",
      "Compara dos computadoras lado a lado, identifica sus diferencias y descubre cuál conviene más según tus necesidades.",
    ),
  component: Comparator,
});

const METRIC_LABELS = [
  { key: "performance", label: "Rendimiento general" },
  { key: "portability", label: "Facilidad para transportar" },
  { key: "battery", label: "Duración de batería" },
  { key: "value", label: "Relación calidad-precio" },
] as const;

function Comparator() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const compA: TekiaComputer = getComputerById(search.a ?? "") ?? TEKIA_CATALOG[1]!;
  const fallbackB = TEKIA_CATALOG.find((c) => c.id !== compA.id) ?? TEKIA_CATALOG[2]!;
  const compB: TekiaComputer = getComputerById(search.b ?? "") ?? fallbackB;

  const setSelection = (side: "a" | "b", id: string) => {
    void navigate({
      search: { a: side === "a" ? id : compA.id, b: side === "b" ? id : compB.id },
      replace: true,
    });
  };

  const swapComputers = () => {
    void navigate({ search: { a: compB.id, b: compA.id }, replace: true });
  };

  const handleFav = (comp: TekiaComputer) => {
    const added = toggleFavorite(comp.id);
    toast.success(added ? `${comp.name} se guardó en tus favoritos.` : `${comp.name} se quitó de tus favoritos.`);
  };

  const sameComputer = compA.id === compB.id;
  const cheaper = compA.priceMxn < compB.priceMxn ? compA : compB;
  const priceDiff = Math.abs(compA.priceMxn - compB.priceMxn);
  const stronger = compA.scores.performance >= compB.scores.performance ? compA : compB;
  const lighter = compA.weightKg <= compB.weightKg ? compA : compB;
  const longerBattery = compA.batteryHours >= compB.batteryHours ? compA : compB;

  const renderCard = (comp: TekiaComputer, other: TekiaComputer, side: "a" | "b") => {
    const saved = isFavorite(comp.id);
    const rows = [
      { label: "Precio aproximado", value: `${formatMxn(comp.priceMxn)} MXN`, term: "mxn" as const, tag: hasAdvantage(comp.priceMxn, other.priceMxn, false) ? "Mejor precio" : null },
      { label: "Procesador", value: comp.processor, term: "cpu" as const, tag: hasAdvantage(comp.processorTier, other.processorTier, true) ? "Ventaja" : null },
      { label: "Memoria RAM", value: `${comp.ramGb} GB`, term: "ram" as const, tag: hasAdvantage(comp.ramGb, other.ramGb, true) ? "Ventaja" : null },
      { label: "Almacenamiento", value: comp.storage, term: "ssd" as const, tag: hasAdvantage(comp.storageGb, other.storageGb, true) ? "Ventaja" : null },
      { label: "Tarjeta gráfica", value: comp.gpu, term: "gpu" as const, tag: hasAdvantage(comp.dedicatedGpu ? 1 : 0, other.dedicatedGpu ? 1 : 0, true) ? "Ventaja" : null },
      { label: "Pantalla", value: comp.screen, term: "pantalla" as const, tag: null },
      { label: "Batería", value: `Hasta ${comp.batteryHours} horas`, term: "bateria" as const, tag: hasAdvantage(comp.batteryHours, other.batteryHours, true) ? "Ventaja" : null },
      { label: "Peso", value: `${comp.weightKg} kg`, term: null, tag: hasAdvantage(comp.weightKg, other.weightKg, false) ? "Más ligera" : null },
    ];

    return (
      <article className="tekia-card flex h-full flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="rounded-full bg-accent/35 px-3 py-1 text-xs font-semibold text-primary">
                Opción {side === "a" ? "1" : "2"} · {comp.category}
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-primary">{comp.name}</h2>
            </div>
            <Button type="button" variant={saved ? "complementary" : "outline"} size="sm" onClick={() => handleFav(comp)} aria-pressed={saved}>
              <Heart className={saved ? "fill-current" : ""} aria-hidden="true" />
              {saved ? "Guardada" : "Guardar"}
            </Button>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">{comp.summary}</p>

          <dl className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface px-4">
            {rows.map((row) => (
              <div key={row.label} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <dt className="flex items-center gap-1.5 font-medium text-muted-foreground">
                  <span>{row.label}</span>
                  {row.term && <InfoTip termKey={row.term} label={row.label} />}
                </dt>
                <dd className="flex items-center gap-2 text-right font-semibold text-foreground">
                  <span>{row.value}</span>
                  {!sameComputer && row.tag && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {row.tag}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-complementary">Indicadores visuales</h3>
            {METRIC_LABELS.map((m) => {
              const value = comp.scores[m.key];
              return (
                <div key={m.key}>
                  <div className="flex justify-between text-xs font-semibold text-foreground">
                    <span>{m.label}</span>
                    <span className="text-primary">{value}/100</span>
                  </div>
                  <div className="tekia-progress-track mt-1" role="progressbar" aria-label={`${m.label}: ${value} de 100`} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
                    <div className="tekia-progress-fill" style={{ width: `${value}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="tekia-shell py-10 sm:py-12">
      <PageIntro section="Comparador" title="Compara computadoras lado a lado">
        Elige dos equipos para ver sus diferencias clave de forma clara y saber cuál se adapta mejor a tu día a día.
      </PageIntro>

      <section className="tekia-card p-5 sm:p-6" aria-label="Selección de computadoras a comparar">
        <div className="grid items-end gap-4 md:grid-cols-[1fr_auto_1fr]">
          <div>
            <label htmlFor="select-comp-a" className="block text-sm font-semibold text-primary">
              Computadora 1
            </label>
            <select
              id="select-comp-a"
              value={compA.id}
              onChange={(e) => setSelection("a", e.target.value)}
              className="tekia-input mt-1.5"
            >
              {TEKIA_CATALOG.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — {formatMxn(item.priceMxn)} MXN
                </option>
              ))}
            </select>
          </div>

          <Button type="button" variant="secondary" onClick={swapComputers} className="w-full md:w-auto" aria-label="Intercambiar computadoras">
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            Intercambiar
          </Button>

          <div>
            <label htmlFor="select-comp-b" className="block text-sm font-semibold text-primary">
              Computadora 2
            </label>
            <select
              id="select-comp-b"
              value={compB.id}
              onChange={(e) => setSelection("b", e.target.value)}
              className="tekia-input mt-1.5"
            >
              {TEKIA_CATALOG.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — {formatMxn(item.priceMxn)} MXN
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {sameComputer ? (
        <div role="status" className="mt-6 rounded-2xl border-2 border-secondary bg-surface p-5 text-sm font-medium text-primary">
          Elegiste la misma computadora en ambos lados. Selecciona un segundo modelo distinto para resaltar sus diferencias.
        </div>
      ) : (
        <section className="tekia-teal-panel mt-8 p-6 sm:p-7" aria-labelledby="verdict-heading">
          <div className="flex items-center gap-2.5">
            <Scale className="h-6 w-6 text-accent" aria-hidden="true" />
            <h2 id="verdict-heading" className="text-xl sm:text-2xl">¿Cuál te conviene más según tus necesidades?</h2>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-background/12 p-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Para cuidar tu presupuesto
              </p>
              <p className="mt-1.5 text-sm text-primary-foreground">
                <strong>{cheaper.name}</strong> cuesta {formatMxn(priceDiff)} MXN menos, ideal si quieres resolver tus tareas sin pagar funciones extra.
              </p>
            </div>
            <div className="rounded-2xl bg-background/12 p-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Para programas exigentes
              </p>
              <p className="mt-1.5 text-sm text-primary-foreground">
                <strong>{stronger.name}</strong> ofrece mayor potencia ({stronger.scores.performance}/100) para multitarea intensa, diseño o proyectos pesados.
              </p>
            </div>
            <div className="rounded-2xl bg-background/12 p-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-accent">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Para movilidad y batería
              </p>
              <p className="mt-1.5 text-sm text-primary-foreground">
                <strong>{lighter.name}</strong> es más ligera ({lighter.weightKg} kg) y <strong>{longerBattery.name}</strong> llega hasta {longerBattery.batteryHours} h de batería.
              </p>
            </div>
          </div>
        </section>
      )}

      <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2">
        {renderCard(compA, compB, "a")}
        {renderCard(compB, compA, "b")}
      </div>
    </div>
  );
}
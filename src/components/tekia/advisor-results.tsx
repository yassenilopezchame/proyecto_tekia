import { CheckCircle2, Info, RotateCcw, ShieldCheck, Sparkles, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ComputerCard, InfoTip } from "@/components/tekia/shared";
import type { AdvisorRecommendation } from "@/lib/tekia-advisor";

export function AdvisorResults({
  recommendation,
  onEdit,
  onReset,
}: {
  recommendation: AdvisorRecommendation;
  onEdit: () => void;
  onReset: () => void;
}) {
  const firstId = recommendation.computers[0]?.id;
  const secondId = recommendation.computers[1]?.id;

  return (
    <div className="space-y-8" aria-live="polite">
      <div className="tekia-teal-panel p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-background/15 px-3.5 py-1 text-xs font-semibold text-primary-foreground">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Recomendación lista
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl">{recommendation.profileTitle}</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
              {recommendation.profileSummary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={onEdit}>
              Ajustar respuestas
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onReset}
              className="border-primary-foreground/40 bg-background/10 text-primary-foreground hover:bg-background/20 hover:text-primary-foreground"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Empezar de nuevo
            </Button>
          </div>
        </div>
      </div>

      <section aria-labelledby="recommended-specs-heading">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-complementary" aria-hidden="true" />
          <h2 id="recommended-specs-heading" className="text-xl sm:text-2xl">
            Características recomendadas para ti
          </h2>
        </div>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Toca el icono de ayuda en cualquier componente si quieres una explicación rápida.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {recommendation.specs.map((spec) => (
            <article key={spec.label} className="tekia-card h-full p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-complementary">
                  {spec.label}
                </span>
                <InfoTip termKey={spec.termKey} label={spec.label} />
              </div>
              <p className="mt-2 font-display text-lg font-bold text-primary">{spec.value}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{spec.why}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="recommended-computers-heading">
        <h2 id="recommended-computers-heading" className="text-xl sm:text-2xl">
          {recommendation.computers.length
            ? "Computadoras sugeridas según tus necesidades"
            : recommendation.alternatives.length
              ? "Sin coincidencias exactas con todas tus preferencias"
              : "Sin opciones adecuadas dentro de tu presupuesto"}
        </h2>
        {recommendation.budgetNote && (
          <div
            role="status"
            className="mt-3 flex items-start gap-3 rounded-2xl border border-secondary bg-surface p-4 text-sm text-foreground"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <p>{recommendation.budgetNote}</p>
          </div>
        )}
        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          {recommendation.computers.map((computer, index) => (
            <ComputerCard
              key={computer.id}
              computer={computer}
              highlightLabel={index === 0 ? "Mejor coincidencia" : computer.category}
              {...(index === 0 && secondId
                ? { comparePartnerId: secondId }
                : firstId && firstId !== computer.id
                  ? { comparePartnerId: firstId }
                  : {})}
            />
          ))}
        </div>
        {recommendation.alternatives.length > 0 && (
          <>
            <h3 className="mt-5">Alternativas dentro de tu presupuesto, con limitaciones</h3>
            <div className="mt-5 grid gap-6 lg:grid-cols-3">
              {recommendation.alternatives.map(({ computer, limitations, explanation }) => (
                <div key={computer.id} className="flex flex-col">
                  <div><ComputerCard computer={computer} highlightLabel="Alternativa con limitaciones" /></div>
                  <p className="mt-3 text-sm text-foreground">{explanation}</p>
                  <ul className="mt-3 space-y-2 text-sm text-muted-foreground" aria-label={`Limitaciones de ${computer.name}`}>
                    {limitations.map((limitation) => <li key={limitation} className="flex items-start gap-2"><Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" /><span>{limitation}</span></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="grid gap-6 md:grid-cols-2" aria-label="Prioridades de compra">
        <article className="tekia-card border-l-4 border-l-complementary p-6">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-complementary" aria-hidden="true" />
            <h3 className="text-lg font-bold text-primary">Qué te conviene priorizar</h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-foreground">
            {recommendation.prioritize.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-complementary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="tekia-card bg-surface p-6">
          <div className="flex items-center gap-2.5">
            <XCircle className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="text-lg font-bold text-primary">Qué no es indispensable para ti</h3>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            {recommendation.notEssential.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
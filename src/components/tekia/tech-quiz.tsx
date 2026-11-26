import { ArrowRight, Award, Check, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { QUIZ_QUESTIONS } from "@/lib/tekia-learn-data";

export function TechQuiz() {
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const current = QUIZ_QUESTIONS[index] ?? QUIZ_QUESTIONS[0]!;
  const progress = Math.round(((finished ? total : index + (chosen !== null ? 1 : 0)) / total) * 100);
  const isCorrect = chosen === current.correctIndex;

  const handleAnswer = (optIndex: number) => {
    if (chosen !== null) return;
    setChosen(optIndex);
    if (optIndex === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      setFinished(true);
      toast.success("¡Reto completado! Revisa tu resultado.");
    } else {
      setIndex((i) => i + 1);
      setChosen(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setChosen(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="tekia-teal-panel p-6 sm:p-8" aria-live="polite">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-background/15 px-3.5 py-1 text-xs font-semibold text-primary-foreground">
              <Award className="h-4 w-4" aria-hidden="true" />
              Reto terminado
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl">
              Obtuviste {score} de {total} respuestas correctas
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
              {score >= 4
                ? "¡Excelente trabajo! Ya dominas lo esencial para entender cómo funciona una computadora."
                : "Muy buen avance. Puedes repasar el diagrama de componentes e intentarlo de nuevo cuando gustes."}
            </p>
          </div>
          <Button type="button" variant="secondary" size="lg" onClick={handleRestart} className="w-full sm:w-auto">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Volver a intentarlo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="tekia-card overflow-hidden">
      <div className="border-b border-border bg-surface/80 px-5 py-5 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="inline-flex items-center gap-2 font-semibold text-primary">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary font-display text-xs text-primary-foreground">{index + 1}</span>
            Pregunta {index + 1} de {total}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-background px-3 py-1 text-xs font-semibold text-complementary">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Aciertos: {score}
          </span>
        </div>
        <div
          className="tekia-progress-track mt-3"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progreso del cuestionario: pregunta ${index + 1} de ${total}`}
        >
          <div className="tekia-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-complementary">Elige una respuesta</p>
        <h3 className="mt-2 max-w-3xl text-xl font-bold text-primary sm:text-2xl">{current.question}</h3>

        <div className="mt-6 grid gap-3" role="group" aria-label="Opciones de respuesta">
          {current.options.map((option, optIdx) => {
            const selected = chosen === optIdx;
            const rightOption = optIdx === current.correctIndex;
            const showStatus = chosen !== null;
            return (
              <button
                key={option}
                type="button"
                disabled={showStatus}
                data-selected={selected}
                data-reveal={showStatus && rightOption}
                onClick={() => handleAnswer(optIdx)}
                className="tekia-choice flex min-h-16 items-center gap-3 p-4 text-left sm:gap-4"
              >
                <span className={`tekia-option-marker ${selected || (showStatus && rightOption) ? "border-primary bg-primary text-primary-foreground" : ""}`} aria-hidden="true">
                  {showStatus && rightOption ? <Check className="h-4 w-4" /> : String.fromCharCode(65 + optIdx)}
                </span>
                <span className="min-w-0 flex-1 text-sm font-semibold text-foreground sm:text-base">{option}</span>
                {showStatus && rightOption && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Correcta</span>
                  </span>
                )}
                {showStatus && selected && !rightOption && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary bg-surface px-2.5 py-1 text-xs font-semibold text-primary">
                    <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Tu elección</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {chosen !== null && (
          <div role="status" className="mt-6 rounded-2xl border-2 border-secondary bg-surface p-4 sm:p-5">
            <p className="inline-flex items-start gap-2 font-bold text-primary">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-complementary" aria-hidden="true" />
                  ¡Respuesta correcta!
                </>
              ) : (
                <>
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  No era esa opción, pero así aprendemos:
                </>
              )}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground">{current.explanation}</p>
            <div className="mt-4 flex justify-end">
              <Button type="button" onClick={handleNext} className="w-full sm:w-auto">
                {index + 1 >= total ? "Ver mi resultado" : "Siguiente pregunta"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

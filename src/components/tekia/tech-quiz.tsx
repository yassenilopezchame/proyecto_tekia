import { ArrowRight, Award, CheckCircle2, RotateCcw, XCircle } from "lucide-react";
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
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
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
          <Button type="button" variant="secondary" size="lg" onClick={handleRestart}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Volver a intentarlo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="tekia-card p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="font-semibold text-primary">
          Pregunta {index + 1} de {total}
        </span>
        <span className="font-medium text-muted-foreground">Aciertos: {score}</span>
      </div>
      <div
        className="tekia-progress-track mt-2.5"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progreso del cuestionario: pregunta ${index + 1} de ${total}`}
      >
        <div className="tekia-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <h3 className="mt-6 text-xl font-bold text-primary">{current.question}</h3>

      <div className="mt-5 grid gap-3" role="group" aria-label="Opciones de respuesta">
        {current.options.map((option, optIdx) => {
          const selected = chosen === optIdx;
          const rightOption = optIdx === current.correctIndex;
          const showStatus = chosen !== null;
          return (
            <button
              key={option}
              type="button"
              disabled={showStatus}
              data-selected={selected || (showStatus && rightOption)}
              onClick={() => handleAnswer(optIdx)}
              className="tekia-choice flex items-center justify-between gap-3 p-4 text-left disabled:cursor-default"
            >
              <span className="text-sm font-semibold text-foreground sm:text-base">{option}</span>
              {showStatus && rightOption && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Correcta
                </span>
              )}
              {showStatus && selected && !rightOption && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-primary bg-surface px-2.5 py-1 text-xs font-semibold text-primary">
                  <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Tu elección
                </span>
              )}
            </button>
          );
        })}
      </div>

      {chosen !== null && (
        <div
          role="status"
          className="mt-5 rounded-2xl border-2 border-secondary bg-surface p-4 sm:p-5"
        >
          <p className="inline-flex items-center gap-2 font-bold text-primary">
            {isCorrect ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-complementary" aria-hidden="true" />
                ¡Respuesta correcta!
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                No era esa opción, pero así aprendemos:
              </>
            )}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-foreground">{current.explanation}</p>
          <div className="mt-4">
            <Button type="button" onClick={handleNext}>
              {index + 1 >= total ? "Ver mi resultado" : "Siguiente pregunta"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
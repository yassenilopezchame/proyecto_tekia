import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptySpace, PageIntro, pageHead } from "@/components/tekia/shared";

export const Route = createFileRoute("/asesor")({ head: () => pageHead("Asesor tecnológico", "Cuéntanos tus necesidades y presupuesto para preparar la elección de tu computadora portátil."), component: Advisor });

function Advisor() {
  const [submitted, setSubmitted] = useState(false);
  return <>
    <PageIntro section="Asesor tecnológico" title="Encuentra la computadora ideal para ti">Tu uso, tus actividades y tu presupuesto son el punto de partida para elegir. Cuéntanos qué necesitas.</PageIntro>
    <div className="split-layout">
      <form className="form-stack" onSubmit={event => { event.preventDefault(); setSubmitted(true); }}>
        <label className="field"><span className="field-label">¿Para qué utilizarás tu computadora?</span><select name="use" required defaultValue=""><option value="" disabled>Selecciona el uso principal</option><option>Estudio</option><option>Trabajo y oficina</option><option>Diseño y creación de contenido</option><option>Programación</option><option>Videojuegos</option><option>Uso cotidiano</option><option>Otro</option></select></label>
        <label className="field"><span className="field-label">¿Qué actividades o programas necesitas utilizar?</span><textarea name="activities" rows={3} required placeholder="Por ejemplo: videollamadas, Excel, edición de video…" /></label>
        <label className="field"><span className="field-label">¿Cuál es tu presupuesto aproximado?</span><input name="budget" type="number" required placeholder="Escribe un monto en tu moneda" /><span className="text-sm text-muted-foreground">Monto orientativo en tu moneda local.</span></label>
        <fieldset><legend>¿Qué características son importantes para ti?</legend><div className="check-options">{["Ligera y fácil de transportar", "Batería de larga duración", "Buen rendimiento", "Amplio almacenamiento", "Buena pantalla", "Buena calidad de audio"].map(label => <label className="check-option" key={label}><input type="checkbox" name="features" value={label} />{label}</label>)}</div></fieldset>
        <div><Button type="submit" size="lg">Obtener recomendación</Button>{submitted && <p role="status" className="status-message">Formulario completado. Las recomendaciones estarán disponibles en una próxima etapa; tus respuestas no se han guardado.</p>}</div>
      </form>
      <section aria-labelledby="recommendation-heading"><h2 id="recommendation-heading" className="placeholder-heading">Tu recomendación</h2><EmptySpace title="Aún no hay una recomendación">Aquí se mostrarán las computadoras sugeridas según tus necesidades y presupuesto.</EmptySpace></section>
    </div>
  </>;
}
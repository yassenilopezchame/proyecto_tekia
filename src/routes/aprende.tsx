import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptySpace, PageIntro, pageHead } from "@/components/tekia/shared";

export const Route = createFileRoute("/aprende")({ head: () => pageHead("Aprende tecnología", "Artículos, guías, consejos y un pequeño cuestionario para entender la tecnología de forma sencilla."), component: Learn });

const content = [
  { title: "Artículos", description: "Conceptos básicos sobre computadoras y sus componentes.", action: "Consultar artículos" },
  { title: "Guías", description: "Temas para acompañarte al elegir tu próxima computadora.", action: "Consultar guías" },
  { title: "Consejos", description: "Cuidados y buenas prácticas para tu equipo en el día a día.", action: "Consultar consejos" },
];

function Learn() {
  const [selected, setSelected] = useState<string>();
  const [quiz, setQuiz] = useState(false);
  return <><PageIntro section="Aprende" title="Aprende tecnología de forma sencilla">Comprende lo esencial, resuelve tus dudas y toma decisiones con más confianza.</PageIntro>
    <div className="learning-grid">{content.map(item => <section className="learning-item" key={item.title}><h2>{item.title}</h2><p>{item.description}</p><Button variant="outline" onClick={() => setSelected(item.title)}>{item.action}</Button></section>)}</div>
    {selected && <section className="mb-10" aria-live="polite"><EmptySpace title={selected}>Los contenidos de esta sección se incorporarán en una próxima etapa.</EmptySpace></section>}
    <section className="quiz-section"><h2>Pon a prueba tus conocimientos</h2><p>Un pequeño cuestionario sobre los conceptos básicos de tu computadora.</p><div className="actions"><Button variant="outline" onClick={() => setQuiz(true)}>Consultar cuestionario</Button></div><div className="mt-6" aria-live="polite"><EmptySpace title={quiz ? "Cuestionario próximamente" : "Cuestionario de tecnología"}>Aquí se mostrarán las preguntas y las opciones de respuesta del quiz.</EmptySpace></div></section>
  </>;
}
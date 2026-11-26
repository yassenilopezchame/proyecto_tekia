import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EmptySpace, PageIntro, pageHead } from "@/components/tekia/shared";

export const Route = createFileRoute("/componentes")({ head: () => pageHead("Explorador de componentes", "Conoce los componentes internos y externos de una computadora y descubre para qué sirven."), component: Components });

const groups = [
  { title: "Componentes internos", items: ["Procesador (CPU)", "Memoria RAM", "Almacenamiento (SSD)", "Tarjeta gráfica (GPU)", "Tarjeta madre", "Batería", "Sistema de refrigeración"] },
  { title: "Componentes externos", items: ["Mouse", "Teclado", "Monitor", "Cámara web", "Audífonos y altavoces"] },
];

function Components() {
  const [selected, setSelected] = useState<string>();
  return <><PageIntro section="Explorador de componentes" title="Conoce tu computadora">Cada componente tiene una función. Explora las piezas que están dentro de tu computadora y los accesorios que la acompañan.</PageIntro>
    <div className="split-layout"><div>{groups.map(group => <section className="component-group" key={group.title}><h2>{group.title}</h2><div className="component-list">{group.items.map(item => <div className="component-row" key={item}><span>{item}</span><Button variant="outline" aria-label={`Conocer más sobre ${item}`} onClick={() => setSelected(item)}>Conocer más</Button></div>)}</div></section>)}</div>
      <section aria-labelledby="component-detail"><h2 className="placeholder-heading" id="component-detail">Detalle del componente</h2><div aria-live="polite"><EmptySpace title={selected ?? "Selecciona un componente"}>{selected ? `La explicación de ${selected} se incorporará en una próxima etapa.` : "Aquí se mostrará una explicación de su función y de lo que conviene tener en cuenta."}</EmptySpace></div></section>
    </div></>;
}
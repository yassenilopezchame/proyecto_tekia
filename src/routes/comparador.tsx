import { createFileRoute } from "@tanstack/react-router";
import { EmptySpace, PageIntro, pageHead } from "@/components/tekia/shared";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/comparador")({ head: () => pageHead("Comparador de computadoras", "Un espacio para seleccionar dos computadoras y consultar sus características lado a lado."), component: Comparator });

function Comparator() {
  return <><PageIntro section="Comparador" title="Compara computadoras">Dos opciones, una decisión. Revisa sus componentes y características para identificar cuál se adapta mejor a ti.</PageIntro>
    <div className="comparison-fields">{[1, 2].map(number => <label className="field" key={number}><span className="field-label">Computadora {number}</span><select disabled aria-label={`Seleccionar computadora ${number}`}><option>Selecciona una computadora</option></select></label>)}</div>
    <Button disabled size="lg">Comparar</Button><p className="status-message">La selección estará disponible cuando se agregue el catálogo de computadoras.</p>
    <section className="comparison-results" aria-labelledby="comparison-heading"><h2 className="placeholder-heading" id="comparison-heading">Características de las computadoras</h2><div className="comparison-fields">{[1, 2].map(number => <EmptySpace title={`Computadora ${number}`} key={number}>Aquí se mostrarán el procesador, la memoria RAM, el almacenamiento, la pantalla, la batería y el precio.</EmptySpace>)}</div></section>
  </>;
}
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/components/tekia/shared";

export const Route = createFileRoute("/")({
  head: () => pageHead("¿Qué tecnología necesitas?", "Tekia te ayuda a elegir una computadora portátil según tus necesidades y presupuesto y a comprender sus componentes."),
  component: Index,
});

const sections = [
  { number: "01", title: "Asesor tecnológico", text: "Cuéntanos para qué necesitas tu computadora y qué presupuesto tienes.", label: "Ir al asesor", to: "/asesor" },
  { number: "02", title: "Explorador de componentes", text: "Conoce las piezas de tu computadora y la función de cada una.", label: "Explorar componentes", to: "/componentes" },
  { number: "03", title: "Comparador", text: "Un espacio para revisar dos computadoras, una junto a la otra.", label: "Ir al comparador", to: "/comparador" },
  { number: "04", title: "Aprende tecnología", text: "Artículos, guías y consejos para entender la tecnología sin complicaciones.", label: "Ir a Aprende", to: "/aprende" },
] as const;

function Index() {
  return <>
    <section className="welcome">
      <div className="page-intro"><p className="eyebrow">Inicio / Tekia</p><h1>¿Qué tecnología necesitas?</h1><p>Elegir una computadora no tiene por qué ser complicado. En Tekia te ayudamos a entender sus componentes y a encontrar una portátil que se adapte a lo que necesitas y a tu presupuesto.</p>
        <div className="actions"><Button asChild size="lg"><Link to="/asesor">Descubrir mi recomendación<ArrowRight aria-hidden="true" /></Link></Button><Button variant="outline" size="lg" asChild><Link to="/componentes">Conocer los componentes</Link></Button></div>
      </div>
    </section>
    <section aria-labelledby="explore-heading"><h2 className="section-heading" id="explore-heading">Tu punto de partida</h2><p className="section-description">Elige por dónde quieres comenzar.</p>
      <div className="explore-grid">{sections.map(item => <article className="explore-item" key={item.to}><span className="item-number">{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p><Link to={item.to} className="text-link">{item.label}<ArrowRight size={15} aria-hidden="true" /></Link></div></article>)}</div>
    </section>
  </>;
}
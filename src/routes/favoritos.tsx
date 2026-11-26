import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptySpace, PageIntro, pageHead } from "@/components/tekia/shared";

export const Route = createFileRoute("/favoritos")({ head: () => pageHead("Mis dispositivos favoritos", "Un espacio para reunir las computadoras que te interesan y consultarlas más adelante."), component: Favorites });

function Favorites() {
  return <><PageIntro section="Favoritos" title="Mis dispositivos favoritos">Un lugar para reunir las computadoras que te interesan y volver a consultarlas.</PageIntro><EmptySpace title="Aún no hay dispositivos favoritos" icon={<Heart size={30} strokeWidth={1.5} aria-hidden="true" />}>Aquí se mostrarán las computadoras guardadas. La opción de guardar dispositivos se incorporará en una próxima etapa.</EmptySpace><div className="actions"><Button variant="outline" asChild><Link to="/asesor">Ir al asesor tecnológico</Link></Button></div></>;
}
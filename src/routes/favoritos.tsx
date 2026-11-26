import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftRight, Compass, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ComputerCard, EmptySpace, PageIntro, pageHead } from "@/components/tekia/shared";
import { TEKIA_CATALOG } from "@/lib/tekia-catalog";
import { useFavorites } from "@/lib/tekia-favorites";

export const Route = createFileRoute("/favoritos")({
  head: () =>
    pageHead(
      "Mis dispositivos favoritos",
      "Consulta, compara y administra las computadoras que guardaste en Tekia.",
    ),
  component: Favorites,
});

function Favorites() {
  const { favoriteIds, hydrated } = useFavorites();
  const savedComputers = hydrated
    ? TEKIA_CATALOG.filter((item) => favoriteIds.includes(item.id))
    : [];

  const firstFav = savedComputers[0];
  const secondFav = savedComputers[1];

  return (
    <div className="tekia-shell py-10 sm:py-12">
      <PageIntro section="Favoritos" title="Mis dispositivos favoritos">
        Aquí se guardan las computadoras que más llamaron tu atención para que puedas revisarlas o compararlas cuando quieras.
      </PageIntro>

      {savedComputers.length === 0 ? (
        <EmptySpace
          title="Todavía no tienes computadoras guardadas"
          icon={<Heart className="h-7 w-7" aria-hidden="true" />}
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg">
                <Link to="/asesor">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  Ir al asesor tecnológico
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link to="/comparador">Explorar el comparador</Link>
              </Button>
            </div>
          }
        >
          Responde el asesor tecnológico o explora el comparador y presiona «Guardar en favoritos» en cualquier equipo para conservarlo aquí.
        </EmptySpace>
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
            <p className="text-sm font-semibold text-primary">
              Tienes {savedComputers.length} {savedComputers.length === 1 ? "computadora guardada" : "computadoras guardadas"} en este navegador.
            </p>
            {firstFav && secondFav && (
              <Button variant="secondary" asChild>
                <Link to="/comparador" search={{ a: firstFav.id, b: secondFav.id }}>
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                  Comparar mis dos primeras favoritas
                </Link>
              </Button>
            )}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {savedComputers.map((computer, index) => (
              <ComputerCard
                key={computer.id}
                computer={computer}
                {...(index === 0 && secondFav
                  ? { comparePartnerId: secondFav.id }
                  : firstFav && firstFav.id !== computer.id
                    ? { comparePartnerId: firstFav.id }
                    : {})}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
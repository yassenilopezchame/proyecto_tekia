import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, Cpu, Sparkles } from "lucide-react";
import heroIllustration from "@/assets/tekia-hero-illustration.png";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/components/tekia/shared";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "La tecnología es más fácil cuando la entiendes",
      "Descubre qué computadora necesitas, conoce sus componentes y aprende tecnología a tu ritmo con Tekia.",
    ),
  component: Index,
});

const benefits = [
  {
    icon: Compass,
    title: "Encuentra tu computadora ideal",
    description: "Responde un cuestionario visual por pasos y recibe opciones adaptadas a tus actividades y presupuesto en pesos mexicanos.",
    cta: "Ir al asesor tecnológico",
    to: "/asesor",
  },
  {
    icon: BookOpen,
    title: "Aprende sin complicaciones",
    description: "Descubre qué hace cada pieza de una computadora con ejemplos cotidianos, datos curiosos y retos interactivos.",
    cta: "Conocer los componentes",
    to: "/explora",
  },
  {
    icon: Cpu,
    title: "Construye tu computadora virtual",
    description: "Combina procesador, memoria RAM, almacenamiento y gráficos en un simulador interactivo para ver cómo se arma un equipo.",
    cta: "Abrir constructor virtual",
    to: "/explora",
    search: { tab: "constructor" as const },
  },
] as const;

function Index() {
  return (
    <>
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="tekia-shell grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-accent/35 px-4 py-1.5 text-sm font-semibold text-primary">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Plataforma educativa de tecnología
            </p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              La tecnología es más fácil cuando la entiendes
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Descubre qué computadora necesitas, conoce sus componentes y aprende tecnología a tu ritmo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button asChild size="lg" variant="default">
                <Link to="/asesor">
                  Encuentra mi computadora
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/explora">Explorar y aprender</Link>
              </Button>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-border bg-background p-3 shadow-[var(--shadow-soft)]">
              <img
                src={heroIllustration}
                alt="Ilustración educativa de una computadora portátil rodeada por sus componentes principales: procesador, memoria RAM, almacenamiento SSD, tarjeta gráfica y batería"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="tekia-band py-14 sm:py-16" aria-labelledby="benefits-heading">
        <div className="tekia-shell">
          <div className="max-w-2xl">
            <h2 id="benefits-heading">Todo lo que necesitas para decidir con confianza</h2>
            <p className="mt-2.5 text-muted-foreground">
              Sin términos complicados ni tablas confusas: avanza paso a paso según lo que quieres lograr.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {benefits.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="tekia-card tekia-card-interactive flex flex-col justify-between p-6">
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-complementary text-complementary-foreground shadow-sm">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-primary">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to={item.to}
                      {...("search" in item ? { search: item.search } : {})}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:text-complementary hover:underline"
                    >
                      {item.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
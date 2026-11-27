import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, CheckCircle2, Compass, Cpu, Sparkles } from "lucide-react";
import heroIllustration from "@/assets/tekia-hero-illustration-dark.png";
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
      <section className="tekia-hero py-12 sm:py-16 lg:py-20">
        <div className="tekia-shell relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-background/80 px-4 py-1.5 text-sm font-semibold text-primary shadow-sm">
              <Sparkles className="h-4 w-4 text-complementary" aria-hidden="true" />
              Tecnología clara, decisiones seguras
            </p>
            <h1 className="mt-5 max-w-2xl text-balance text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
              La tecnología es más fácil <span className="text-complementary">cuando la entiendes</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Descubre qué computadora necesitas, conoce sus componentes y aprende tecnología a tu ritmo.
            </p>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <Button asChild size="lg" variant="default" className="w-full sm:w-auto">
                <Link to="/asesor">
                  Encuentra mi computadora
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
                <Link to="/explora">Explorar y aprender</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-primary sm:text-sm">
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-complementary" aria-hidden="true" /> Orientación paso a paso</span>
              <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-complementary" aria-hidden="true" /> Explicaciones sin tecnicismos</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md px-1 pb-5 pt-3">
            <span className="tekia-hero-chip absolute right-0 top-0 z-10 sm:-right-3">
              <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
              Aprende haciendo
            </span>
            <div className="tekia-hero-frame overflow-hidden rounded-[2rem] p-3">
              <div className="flex items-center gap-1.5 px-2 pb-2.5 pt-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="h-2 w-2 rounded-full bg-secondary" />
                <span className="h-2 w-2 rounded-full bg-complementary" />
                <span className="ml-auto h-1.5 w-16 rounded-full bg-muted" />
              </div>
              <img
                src={heroIllustration}
                alt="Ilustración educativa de una computadora portátil rodeada por sus componentes principales: procesador, memoria RAM, almacenamiento SSD, tarjeta gráfica y batería"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
            <span className="tekia-hero-chip absolute bottom-0 left-0 sm:-left-4">
              <Cpu className="h-3.5 w-3.5 text-complementary" aria-hidden="true" />
              Conoce cada componente
            </span>
          </div>
        </div>
      </section>

      <section className="tekia-band py-14 sm:py-16" aria-labelledby="benefits-heading">
        <div className="tekia-shell">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-complementary">Tu ruta de aprendizaje</p>
            <h2 id="benefits-heading" className="mt-2">Todo lo que necesitas para decidir con confianza</h2>
            <p className="mt-2.5 text-muted-foreground">
              Sin términos complicados ni tablas confusas: avanza paso a paso según lo que quieres lograr.
            </p>
          </div>
          <div className="mt-8 grid items-stretch gap-6 md:grid-cols-3">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="tekia-card tekia-card-interactive group flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm transition-colors group-hover:bg-complementary">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className="font-display text-sm font-bold text-complementary">0{index + 1}</span>
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-primary">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <Link
                      to={item.to}
                      {...("search" in item ? { search: item.search } : {})}
                      className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-primary underline-offset-4 hover:text-complementary hover:underline"
                    >
                      {item.cta}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="tekia-shell">
          <div className="tekia-teal-panel flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">Empieza a tu ritmo</p>
              <h2 className="mt-2 text-2xl sm:text-3xl">¿No sabes qué computadora elegir?</h2>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
                Cuéntanos qué necesitas y recibe una orientación clara según tus actividades y presupuesto.
              </p>
            </div>
            <Button asChild size="lg" variant="secondary" className="w-full shrink-0 md:w-auto">
              <Link to="/asesor">Comenzar el asesor <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

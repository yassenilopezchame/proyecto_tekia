import { Link, useRouterState } from "@tanstack/react-router";
import { Cpu, Heart, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/lib/tekia-favorites";

const navigation = [
  { to: "/", label: "Inicio" },
  { to: "/asesor", label: "Asesor tecnológico" },
  { to: "/explora", label: "Explora y aprende" },
  { to: "/comparador", label: "Comparador" },
] as const;

export function TekiaLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { favoriteIds, hydrated } = useFavorites();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const favCount = hydrated ? favoriteIds.length : 0;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Ir al contenido principal
      </a>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 shadow-xs backdrop-blur-md">
        <div className="tekia-shell flex min-h-20 items-center justify-between gap-4 py-3">
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 rounded-xl py-1"
            aria-label="Tekia, ir al inicio"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight text-primary">
              Tekia
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
            {navigation.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-xl px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface hover:text-primary [&.active]:bg-accent/35 [&.active]:font-semibold [&.active]:text-primary"
                activeProps={{ className: "active" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="outline" asChild className="hidden sm:inline-flex">
              <Link to="/favoritos">
                <Heart className={favCount > 0 ? "fill-secondary text-primary" : "text-primary"} aria-hidden="true" />
                <span>Favoritos</span>
                {favCount > 0 && (
                  <span className="ml-0.5 inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 py-0.5 text-xs font-bold text-primary-foreground">
                    {favCount}
                  </span>
                )}
              </Link>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon"
              className="lg:hidden"
              aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="menu-movil"
            aria-label="Navegación móvil"
            className="border-t border-border bg-surface px-4 py-4 shadow-lg lg:hidden"
          >
            <div className="tekia-shell flex flex-col gap-1.5 px-0">
              {navigation.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  className="rounded-xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-background [&.active]:bg-primary [&.active]:text-primary-foreground"
                  activeProps={{ className: "active" }}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/favoritos"
                className="mt-1 flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-base font-semibold text-primary [&.active]:bg-primary [&.active]:text-primary-foreground"
                activeProps={{ className: "active" }}
              >
                <span className="inline-flex items-center gap-2">
                  <Heart className="h-4 w-4" aria-hidden="true" />
                  Favoritos
                </span>
                {favCount > 0 && (
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-accent-foreground">
                    {favCount}
                  </span>
                )}
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1" id="contenido">{children}</main>

      <footer className="border-t border-border bg-surface">
        <div className="tekia-shell flex flex-col justify-between gap-8 py-10 md:flex-row md:items-center">
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2 font-display text-xl font-extrabold text-primary">
              <Cpu className="h-5 w-5" aria-hidden="true" />
              Tekia
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Plataforma educativa para elegir la computadora ideal, conocer sus componentes y aprender tecnología a tu ritmo.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-primary" aria-label="Navegación del pie de página">
            {navigation.map((item) => (
              <Link key={item.to} to={item.to} className="hover:underline underline-offset-4">
                {item.label}
              </Link>
            ))}
            <Link to="/favoritos" className="hover:underline underline-offset-4">Favoritos</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
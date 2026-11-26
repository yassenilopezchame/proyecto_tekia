import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

const navigation = [
  { to: "/", label: "Inicio" },
  { to: "/asesor", label: "Asesor tecnológico" },
  { to: "/componentes", label: "Componentes" },
  { to: "/comparador", label: "Comparador" },
  { to: "/aprende", label: "Aprende" },
] as const;

export function TekiaLayout({ children }: { children: ReactNode }) {
  return <>
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" aria-label="Tekia, inicio">Tekia</Link>
        <nav className="main-nav" aria-label="Navegación principal">
          {navigation.map(item => <Link key={item.to} to={item.to} activeOptions={{ exact: true }}>{item.label}</Link>)}
        </nav>
        <Button variant="outline" asChild className="favorites-link"><Link to="/favoritos"><Heart aria-hidden="true" />Favoritos</Link></Button>
      </div>
    </header>
    <main className="content" id="contenido">{children}</main>
    <footer className="site-footer">
      <div className="footer-inner">
        <div><Link to="/" className="footer-brand">Tekia</Link><p className="footer-copy">Tecnología que entiendes. Decisiones que se adaptan a tus necesidades y a tu presupuesto.</p></div>
        <nav className="footer-nav" aria-label="Navegación del pie de página">
          {navigation.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <Link to="/favoritos">Favoritos</Link>
        </nav>
      </div>
    </footer>
  </>;
}
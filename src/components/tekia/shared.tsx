import type { ReactNode } from "react";

export function pageHead(title: string, description: string) {
  return { meta: [
    { title: `${title} | Tekia` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Tekia` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] };
}

export function PageIntro({ section, title, children }: { section: string; title: string; children: ReactNode }) {
  return <div className="page-intro"><p className="eyebrow">{section}</p><h1>{title}</h1><p>{children}</p></div>;
}

export function EmptySpace({ title, children, icon }: { title: string; children: ReactNode; icon?: ReactNode }) {
  return <div className="placeholder">{icon && <div className="placeholder-symbol">{icon}</div>}<h3>{title}</h3><p>{children}</p></div>;
}
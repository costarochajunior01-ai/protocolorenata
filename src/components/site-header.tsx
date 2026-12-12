import { Link } from "@tanstack/react-router";

import { LeafMark } from "@/components/brand";

const tabClass =
  "flex-1 rounded-full px-4 py-2 text-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-card data-[status=active]:text-foreground data-[status=active]:shadow-soft sm:flex-none";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <LeafMark className="shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-none font-semibold">
              Protocolo Desincha
            </span>
            <span className="block truncate text-xs tracking-[0.18em] text-muted-foreground uppercase">
              por Renata Almeida
            </span>
          </span>
        </Link>
        <nav aria-label="Principal" className="flex rounded-full bg-muted p-1">
          <Link to="/" activeOptions={{ exact: true }} className={tabClass}>
            O Método
          </Link>
          <Link to="/renata" className={tabClass}>
            Renata Almeida
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-5xl px-4 pt-6 pb-10 text-center text-sm text-muted-foreground">
      <p>© {new Date().getFullYear()} Renata Almeida. Todos os direitos reservados.</p>
      <p className="mt-1">
        Conteúdo educativo sobre hábitos e alimentação. Não substitui consulta médica ou
        nutricional.
      </p>
    </footer>
  );
}

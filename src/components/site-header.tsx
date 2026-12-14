import { Link } from "@tanstack/react-router";

import { LeafMark } from "@/components/brand";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <LeafMark className="shrink-0" />
          <span className="min-w-0">
            <span className="block truncate font-display text-xl leading-none font-semibold">
              Protocolo Seca Barriga 50+
            </span>
            <span className="block truncate text-xs tracking-[0.18em] text-muted-foreground uppercase">
              por Renata Almeida
            </span>
          </span>
        </Link>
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

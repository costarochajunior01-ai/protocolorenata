import { UserRound } from "lucide-react";

import logoMark from "@/assets/logo-mark.png.asset.json";

import { cn } from "@/lib/utils";

const LOGO_WIDTH = 228;

/** Símbolo da logo (rosto com folhas). O favicon em public/favicon.png vem da mesma arte. */
export function LeafMark({ className }: { className?: string }) {
  return (
    <img
      src={logoMark.url}
      alt=""
      width={LOGO_WIDTH}
      height={320}
      className={cn("h-11 w-auto", className)}
    />
  );
}

/**
 * Espaço reservado para a foto real da especialista. Quando a foto chegar, trocar o conteúdo
 * por um <img> aqui: todas as telas usam este componente.
 */
export function ExpertPortrait({ className }: { className?: string; priority?: boolean }) {
  return (
    <div
      role="img"
      aria-label="Espaço para a foto de Renata Almeida"
      className={cn(
        "@container flex flex-col items-center justify-center gap-2 overflow-hidden border-2 border-dashed border-gold/70 bg-secondary text-primary",
        className,
      )}
    >
      <UserRound className="size-1/3 max-h-16 max-w-16 opacity-70" aria-hidden="true" />
      <span className="hidden px-3 text-center text-sm font-semibold @[8rem]:block">
        Foto da Renata
      </span>
    </div>
  );
}

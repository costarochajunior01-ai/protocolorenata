import renataPhoto from "@/assets/uploads/39283.png";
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

/** Foto da especialista exibida nos espaços reservados em todas as telas. */
export function ExpertPortrait({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <img
      src={renataPhoto}
      alt="Renata Almeida"
      fetchPriority={priority ? "high" : "auto"}
      loading={priority ? "eager" : "lazy"}
      className={cn("h-full w-full object-cover", className)}
    />
  );
}

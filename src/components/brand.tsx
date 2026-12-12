import { cn } from "@/lib/utils";

export function LeafMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-9", className)}>
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <path
        d="M32 50c0-14 4-24 14-32-2 14-5 24-14 32Zm0 0c0-10-3-17-12-24 1 11 4 18 12 24Z"
        className="fill-primary-foreground"
      />
    </svg>
  );
}

/** Monograma usado enquanto a foto real da especialista não é enviada. */
export function ExpertPortrait({ className, large = false }: { className?: string; large?: boolean }) {
  return (
    <div
      role="img"
      aria-label="Monograma de Renata Almeida"
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-primary text-primary-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute inset-2 rounded-[inherit] border border-gold/60"
      />
      <span
        className={cn(
          "font-display font-semibold tracking-wide italic",
          large ? "text-8xl" : "text-2xl",
        )}
      >
        RA
      </span>
    </div>
  );
}

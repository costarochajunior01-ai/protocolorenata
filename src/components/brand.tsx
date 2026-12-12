import renata from "@/assets/renata.jpg.asset.json";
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

/** Foto da especialista (ilustrativa até a foto real ser enviada). */
export function ExpertPortrait({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={renata.url}
      alt="Renata Almeida sorrindo em uma cozinha clara"
      width={1152}
      height={1440}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("bg-secondary object-cover object-top", className)}
    />
  );
}

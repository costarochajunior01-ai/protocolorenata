import { Check } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export const ANALYZING_STEPS = [
  "Organizando as suas respostas",
  "Lendo o seu mapa do corpo",
  "Cruzando sono, fome e retenção",
  "Montando o seu perfil",
  "Preparando os seus 3 focos",
];

/** Duração total da análise antes de mostrar o resultado. */
export const ANALYZING_DURATION_MS = 10000;
const DONE_PAUSE_MS = 1100;

const RADIUS = 86;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function Analyzing({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let frame = 0;
    let timeout = 0;
    const tick = (now: number) => {
      const linear = Math.min((now - start) / ANALYZING_DURATION_MS, 1);
      // Suaviza o avanço: rápido no começo, calmo no final.
      setProgress(1 - Math.pow(1 - linear, 1.6));
      if (linear < 1) frame = requestAnimationFrame(tick);
      else timeout = window.setTimeout(onDone, DONE_PAUSE_MS);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
    };
  }, [onDone]);

  const percent = Math.round(progress * 100);
  const done = percent >= 100;
  const active = Math.min(Math.floor(progress * ANALYZING_STEPS.length), ANALYZING_STEPS.length - 1);

  return (
    <section
      aria-labelledby="analyzing-title"
      className="mx-auto flex w-full max-w-xl flex-col items-center gap-8 rounded-[2rem] border border-border bg-card px-6 py-10 text-center shadow-soft motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-700 sm:px-10 sm:py-14"
    >
      <div className="relative flex size-56 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-4 animate-halo rounded-full bg-secondary blur-xl"
        />
        <svg viewBox="0 0 200 200" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
          <defs>
            <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--gold)" />
              <stop offset="100%" stopColor="var(--primary)" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r={RADIUS} fill="none" stroke="var(--muted)" strokeWidth="8" />
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="url(#ring)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          />
        </svg>
        <div
          role="progressbar"
          aria-label="Montando o diagnóstico"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="relative flex flex-col items-center"
        >
          {done ? (
            <span className="flex size-20 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-500">
              <Check className="size-10" aria-hidden="true" />
            </span>
          ) : (
            <>
              <span className="font-display text-6xl leading-none font-semibold tabular-nums">
                {percent}
                <span className="text-3xl text-muted-foreground">%</span>
              </span>
              <span className="mt-1 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                analisando
              </span>
            </>
          )}
        </div>
      </div>

      <div>
        <h2
          id="analyzing-title"
          className="font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl"
        >
          {done ? "Seu diagnóstico está pronto" : "Estamos montando o seu diagnóstico"}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {done ? "Abrindo o seu resultado…" : "Só um instante, estamos olhando cada resposta com cuidado."}
        </p>
      </div>

      <ul className="flex w-full flex-col gap-2 text-left" aria-live="polite">
        {ANALYZING_STEPS.map((step, index) => {
          const complete = done || index < active;
          const current = !done && index === active;
          return (
            <li
              key={step}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-base transition-all duration-500",
                current && "bg-secondary font-semibold",
                !complete && !current && "opacity-40",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-input transition-colors duration-500",
                  complete && "border-primary bg-primary text-primary-foreground",
                  current && "border-primary",
                )}
              >
                {complete && <Check className="size-4" />}
                {current && <span className="size-2 rounded-full bg-primary motion-safe:animate-pulse" />}
              </span>
              {step}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

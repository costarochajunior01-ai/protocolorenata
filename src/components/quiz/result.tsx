import { ArrowRight, BadgeCheck, Check, MessageCircle, Sparkles } from "lucide-react";

import protocolo from "@/assets/protocolo.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { OFFER_ITEMS } from "@/data/quiz";
import type { Diagnosis } from "@/lib/diagnosis";
import {
  CHECKOUT_URL,
  PRICE_FROM,
  PRICE_NOW,
  PRODUCT_NAME,
  WHATSAPP_URL,
  whatsappPlanUrl,
} from "@/lib/site";

export function Result({ diagnosis, onRestart }: { diagnosis: Diagnosis; onRestart: () => void }) {
  const bars = diagnosis.ranking.filter((item) => item.points > 0).slice(0, 3);

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
      <section
        aria-labelledby="diagnosis-title"
        className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft"
      >
        <div className="bg-gradient-primary px-6 py-10 text-center text-primary-foreground sm:px-10">
          <p className="text-xs font-bold tracking-[0.22em] uppercase opacity-80">Seu diagnóstico</p>
          <p className="mx-auto mt-4 w-fit rounded-full border border-primary-foreground/30 px-4 py-1 text-sm font-semibold">
            Perfil identificado
          </p>
          <h2
            id="diagnosis-title"
            className="mt-4 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            {diagnosis.profile}
          </h2>
        </div>
        <div className="flex flex-col gap-6 p-6 sm:p-10">
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Com base nas suas respostas, estes são os focos que mais fazem sentido para o seu
            momento.
          </p>
          {bars.length > 0 && (
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold">Como o seu perfil se distribui</p>
              <ul className="flex flex-col gap-4">
                {bars.map((item) => (
                  <li key={item.theme} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span>{item.profile}</span>
                      <span className="font-semibold text-muted-foreground">{item.percent}%</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-primary"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section
        aria-labelledby="approved-title"
        className="flex flex-col gap-4 rounded-[2rem] border border-gold bg-card p-6 shadow-lift sm:p-8"
      >
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground">
            <BadgeCheck className="size-6" aria-hidden="true" />
          </span>
          <h2 id="approved-title" className="font-display text-3xl leading-tight font-semibold">
            Você está apta ao método
          </h2>
        </div>
        <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
          Você passou no teste. Toque no botão para falar com a Renata e receber o seu plano
          personalizado no WhatsApp, já com o seu perfil.
        </p>
        <Button asChild variant="hero" size="xl" className="h-auto min-h-14 w-full py-3 whitespace-normal">
          <a href={whatsappPlanUrl(diagnosis.profile)} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Receber meu plano no WhatsApp
          </a>
        </Button>
      </section>

      <section
        aria-labelledby="desire-title"
        className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-[2rem] bg-secondary p-6 sm:p-8"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-card text-primary">
          <Sparkles className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h2 id="desire-title" className="font-display text-2xl leading-tight font-semibold">
            O que pode mudar em 7 dias
          </h2>
          <p className="mt-2 text-lg leading-relaxed text-pretty">{diagnosis.desire}</p>
        </div>
      </section>

      <section aria-labelledby="focus-title" className="flex flex-col gap-4">
        <h2 id="focus-title" className="font-display text-3xl font-semibold">
          Seus 3 focos recomendados
        </h2>
        <ol className="flex flex-col gap-4">
          {diagnosis.focuses.map((item, index) => (
            <li
              key={item.theme}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <span className="font-display text-4xl leading-none font-semibold text-gold italic">
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{item.focus}</h3>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Offer />

      <p className="rounded-2xl border border-gold/50 bg-background p-4 text-sm leading-relaxed text-muted-foreground">
        Este diagnóstico é de perfil e hábitos. Ele não é uma avaliação médica ou nutricional e não
        substitui o acompanhamento de um profissional de saúde.
      </p>
      <div className="flex justify-center">
        <Button type="button" variant="ghost" className="h-12 text-base" onClick={onRestart}>
          Refazer o diagnóstico
        </Button>
      </div>
    </div>
  );
}

function Offer() {
  return (
    <section
      aria-labelledby="offer-title"
      className="overflow-hidden rounded-[2rem] border border-gold bg-card shadow-lift"
    >
      <img
        src={protocolo.url}
        alt="Sete refeições leves e coloridas dispostas lado a lado sobre linho claro"
        width={1792}
        height={1008}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-col gap-6 p-6 sm:p-10">
        <div>
          <p className="eyebrow">Seu próximo passo</p>
          <h2
            id="offer-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance"
          >
            {PRODUCT_NAME}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
            Um plano alimentar completo para 7 dias, feito para o seu perfil e para a sua fase da
            vida. Simples, prático e sem passar fome.
          </p>
        </div>
        <ul className="flex flex-col gap-3">
          {OFFER_ITEMS.map((item) => (
            <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base leading-relaxed">
              <span
                aria-hidden="true"
                className="mt-1 flex size-6 items-center justify-center rounded-full bg-secondary text-primary"
              >
                <Check className="size-3.5" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl bg-background p-5 text-center">
          <p className="text-base text-muted-foreground">
            De <s>{PRICE_FROM}</s> por
          </p>
          <p className="font-display text-6xl font-semibold">{PRICE_NOW}</p>
          <p className="mt-1 text-sm text-muted-foreground">Pagamento único</p>
        </div>
        <div className="flex flex-col gap-3">
          <Button asChild variant="hero" size="xl" className="h-auto min-h-14 w-full py-3 whitespace-normal">
            <a href={CHECKOUT_URL}>
              Quero o {PRODUCT_NAME}
              <ArrowRight />
            </a>
          </Button>
          <Button asChild variant="soft" size="lg" className="h-auto min-h-12 w-full py-3 whitespace-normal">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle />
              Tirar dúvidas no WhatsApp da Renata
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

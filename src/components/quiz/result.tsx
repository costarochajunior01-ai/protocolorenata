import { ArrowRight, Check, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { LeafMark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { OFFER_ITEMS } from "@/data/quiz";
import type { AnswerReview, Diagnosis } from "@/lib/diagnosis";
import {
  CHECKOUT_URL,
  PRICE_FROM,
  PRICE_NOW,
  PRODUCT_NAME,
  whatsappPlanUrl,
} from "@/lib/site";

export function Result({ diagnosis, onRestart }: { diagnosis: Diagnosis; onRestart: () => void }) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
      <header className="flex flex-col items-center gap-4 px-2 pt-2 pb-4 text-center">
        <p className="eyebrow">Seu relatório está pronto</p>
        <LeafMark className="size-16" />
        <h1 className="font-display text-5xl leading-tight font-semibold sm:text-6xl">Parabéns!</h1>
        <p className="text-lg text-pretty">
          Seu perfil é <strong className="font-semibold">{diagnosis.profile}</strong> · apta ao
          método
        </p>
        <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
          {diagnosis.desire}
        </p>
      </header>

      <ReportCard title="Resumo do seu perfil">
        {diagnosis.goal && (
          <p className="text-base leading-relaxed text-muted-foreground">
            Seu objetivo principal:{" "}
            <strong className="font-semibold text-foreground">{diagnosis.goal}</strong>
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Stat value="7" label="dias de plano" />
          <Stat value={String(diagnosis.focuses.length)} label="focos para você" />
        </div>
        <ol className="flex flex-col gap-2">
          {diagnosis.focuses.map((item, index) => (
            <li key={item.theme} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base">
              <span className="font-display text-xl leading-none font-semibold text-gold italic">
                {index + 1}
              </span>
              <span className="font-medium">{item.focus}</span>
            </li>
          ))}
        </ol>
        <Button asChild variant="hero" size="xl" className="h-auto min-h-14 w-full py-3 whitespace-normal">
          <a href={whatsappPlanUrl(diagnosis.profile)} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Receber meu plano no WhatsApp
          </a>
        </Button>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Você passou no teste. A Renata recebe o seu perfil e envia o plano personalizado.
        </p>
      </ReportCard>

      {diagnosis.strengths.length > 0 && (
        <ReportCard title="Seus pontos fortes">
          <PointList items={diagnosis.strengths} />
        </ReportCard>
      )}

      {diagnosis.considerations.length > 0 && (
        <ReportCard title="Pontos para considerar">
          <PointList items={diagnosis.considerations} />
        </ReportCard>
      )}

      <ReportCard title="Suas respostas e análises">
        <ol className="flex flex-col divide-y divide-border">
          {diagnosis.review.map((item) => (
            <li key={item.id} className="flex flex-col gap-1.5 py-5 first:pt-0 last:pb-0">
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                Pergunta {item.number}
              </p>
              <h3 className="text-lg leading-snug font-semibold">{item.prompt}</h3>
              <p className="text-base text-primary">{item.answer}</p>
              <p className="text-base leading-relaxed text-muted-foreground">{item.insight}</p>
            </li>
          ))}
        </ol>
      </ReportCard>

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

function ReportCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5 rounded-[1.75rem] border border-border bg-card p-6 shadow-soft sm:p-8">
      <h2 className="font-display text-3xl leading-tight font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl bg-secondary px-3 py-5 text-center">
      <p className="font-display text-4xl leading-none font-semibold">{value}</p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function PointList({ items }: { items: AnswerReview[] }) {
  return (
    <ul className="flex flex-col gap-4">
      {items.map((item) => (
        <li key={item.id}>
          <h3 className="text-base leading-snug font-semibold">{item.prompt}</h3>
          <p className="mt-1 text-base leading-relaxed text-muted-foreground">{item.insight}</p>
        </li>
      ))}
    </ul>
  );
}

function Offer() {
  return (
    <section
      aria-labelledby="offer-title"
      className="flex flex-col gap-5 rounded-[1.75rem] border border-gold bg-card p-6 shadow-lift sm:p-8"
    >
      <div>
        <p className="eyebrow">Seu próximo passo</p>
        <h2 id="offer-title" className="mt-2 font-display text-3xl leading-tight font-semibold">
          {PRODUCT_NAME}
        </h2>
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
      <div className="rounded-2xl bg-secondary p-5 text-center">
        <p className="text-base text-muted-foreground">
          De <s>{PRICE_FROM}</s> por
        </p>
        <p className="font-display text-5xl font-semibold">{PRICE_NOW}</p>
        <p className="mt-1 text-sm text-muted-foreground">Pagamento único</p>
      </div>
      <Button asChild variant="hero" size="xl" className="h-auto min-h-14 w-full py-3 whitespace-normal">
        <a href={CHECKOUT_URL}>
          Quero o {PRODUCT_NAME}
          <ArrowRight />
        </a>
      </Button>
    </section>
  );
}

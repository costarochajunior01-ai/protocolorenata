import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { LeafMark } from "@/components/brand";
import { Button } from "@/components/ui/button";
import type { AnswerReview, Diagnosis } from "@/lib/diagnosis";
import { HEALTH_NOTICE } from "@/data/quiz";
import { whatsappDiagnosisUrl } from "@/lib/site";

export function Result({ diagnosis, onRestart }: { diagnosis: Diagnosis; onRestart: () => void }) {
  const mainFocus = diagnosis.focuses[0];

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-700">
      <header className="flex flex-col items-center gap-4 px-2 pt-2 pb-4 text-center">
        <p className="eyebrow">Seu relatório está pronto</p>
        <LeafMark className="h-24" />
        <h1 className="font-display text-5xl leading-tight font-semibold sm:text-6xl">Parabéns!</h1>
        {mainFocus && (
          <p className="text-lg text-pretty">
            Seu foco principal é <strong className="font-semibold">{mainFocus.title}</strong> · apta
            ao método
          </p>
        )}
        {diagnosis.summary && (
          <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted-foreground">
            {diagnosis.summary}
          </p>
        )}
      </header>

      <ReportCard title="Resumo do seu perfil">
        {diagnosis.goal && (
          <p className="text-base leading-relaxed text-muted-foreground">
            Seu objetivo principal:{" "}
            <strong className="font-semibold text-foreground">{diagnosis.goal}</strong>
          </p>
        )}
        <div className="grid grid-cols-2 gap-3">
          <Stat value={diagnosis.level.label} label="nível de inchaço" />
          <Stat value={String(diagnosis.focuses.length)} label="focos principais" />
        </div>
        <p className="text-base leading-relaxed text-muted-foreground">
          {diagnosis.level.description}
        </p>
        <ol className="flex flex-col gap-4">
          {diagnosis.focuses.map((item, index) => (
            <li key={item.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-base">
              <span className="font-display text-xl leading-none font-semibold text-gold italic">
                {index + 1}
              </span>
              <span>
                <span className="block font-semibold">{item.title}</span>
                <span className="block leading-relaxed text-muted-foreground">
                  {item.description}
                </span>
              </span>
            </li>
          ))}
        </ol>
        {diagnosis.healthNotice && (
          <p
            role="note"
            className="rounded-2xl border-l-4 border-gold bg-background px-5 py-4 text-base leading-relaxed"
          >
            {HEALTH_NOTICE}
          </p>
        )}
        <Button asChild variant="hero" size="xl" className="h-auto min-h-14 w-full py-3 whitespace-normal">
          <a href={whatsappDiagnosisUrl(diagnosis.whatsapp)} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            Quero meu plano no WhatsApp
          </a>
        </Button>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Vagas limitadas para análise no WhatsApp. A mensagem já vai com o seu resultado, é só
          enviar.
        </p>
      </ReportCard>

      {diagnosis.strengths.length > 0 && (
        <ReportCard title="Seus pontos fortes">
          <PointList items={diagnosis.strengths} />
        </ReportCard>
      )}

      {diagnosis.considerations.length > 0 && (
        <ReportCard title="O que está travando você">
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

      <p className="rounded-2xl border border-gold/50 bg-background p-4 text-sm leading-relaxed text-muted-foreground">
        Esta é uma análise de perfil e hábitos. Ela não é um diagnóstico médico ou nutricional e não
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

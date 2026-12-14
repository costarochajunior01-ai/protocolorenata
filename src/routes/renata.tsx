import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ClipboardCheck,
  Dumbbell,
  HeartHandshake,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";

import { ExpertPortrait } from "@/components/brand";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { EXERCISES, FAQ, TESTIMONIALS } from "@/data/renata";
import { EXPERT_NAME, EXPERT_ROLE } from "@/lib/site";

const title = "Renata Almeida | Criadora do Protocolo Seca Barriga 50+";
const description =
  "Conheça Renata Almeida, criadora do método para mulheres 50+. Faça o teste, veja se você está apta e receba o seu plano personalizado no WhatsApp.";

export const Route = createFileRoute("/renata")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RenataPage,
});

const steps = [
  {
    icon: ClipboardCheck,
    title: "Faça o teste",
    text: "18 perguntas simples sobre o seu corpo, os seus hábitos e o seu momento. Leva uns 3 minutos.",
  },
  {
    icon: Sparkles,
    title: "Veja se você está apta",
    text: "No final, você descobre o seu perfil e se o método é indicado para você agora.",
  },
  {
    icon: MessageCircle,
    title: "Receba o seu plano",
    text: "Passou? Um botão abre o WhatsApp da Renata, e o plano personalizado chega por lá.",
  },
];

const principles = [
  {
    icon: Utensils,
    title: "Sem dieta maluca",
    text: "Um plano simples, que cabe na rotina e dá para sustentar depois dos 7 dias.",
  },
  {
    icon: HeartHandshake,
    title: "Sem passar fome",
    text: "Refeições que saciam de verdade, com trocas inteligentes para a fome da noite e a vontade de doce.",
  },
  {
    icon: Dumbbell,
    title: "Sem academia",
    text: "Movimento leve em casa, sem impacto e sem equipamento.",
  },
  {
    icon: ShieldCheck,
    title: "Com segurança",
    text: "Ajustes pensados para cada fase da vida, dos 40+ à menopausa.",
  },
];

function TestButton({ className }: { className?: string }) {
  return (
    <Button asChild variant="hero" size="xl" className={className ?? "w-full sm:w-fit"}>
      <Link to="/">
        Testar se estou apta
        <ArrowRight />
      </Link>
    </Button>
  );
}

function RenataPage() {
  return (
    <div className="flex flex-col gap-16 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 sm:gap-24">
      <section
        aria-labelledby="renata-title"
        className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14"
      >
        <div className="relative mx-auto w-full max-w-sm">
          <span
            aria-hidden="true"
            className="absolute -inset-3 rounded-[3rem] border border-gold/60"
          />
          <ExpertPortrait
            priority
            className="relative aspect-4/5 w-full rounded-[2.5rem] shadow-lift"
          />
        </div>
        <div className="flex flex-col gap-5">
          <p className="eyebrow">A criadora do método</p>
          <h1
            id="renata-title"
            className="font-display text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl"
          >
            {EXPERT_NAME}
          </h1>
          <p className="font-display text-2xl leading-snug text-primary italic">{EXPERT_ROLE}</p>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Barriga inchada, roupa apertando, menopausa e vergonha de foto: Renata criou um
            caminho simples para mulheres 50+ lidarem com isso sem dieta maluca, sem passar fome
            e sem academia. Antes de começar, ela quer saber se o método é para você.
          </p>
          <div className="flex flex-col gap-2">
            <TestButton />
            <p className="text-sm text-muted-foreground">
              Passe no teste e receba o seu plano personalizado no WhatsApp da Renata.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="flex flex-col gap-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Como funciona</p>
          <h2
            id="steps-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            Do teste ao seu plano em três passos
          </h2>
        </div>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title: name, text }, index) => (
            <li
              key={name}
              className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-6 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-5xl leading-none font-semibold text-gold italic">
                  {index + 1}
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold">{name}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="principles-title" className="flex flex-col gap-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Como ela trabalha</p>
          <h2
            id="principles-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            Os quatro pilares do método da Renata
          </h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {principles.map(({ icon: Icon, title: name, text }) => (
            <li
              key={name}
              className="flex flex-col gap-3 rounded-[1.75rem] border border-border bg-card p-6 shadow-soft"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-2xl font-semibold">{name}</h3>
              <p className="text-base leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="workout-title"
        className="flex flex-col gap-8 rounded-[2rem] bg-secondary p-6 sm:p-10"
      >
        <div className="max-w-2xl">
          <p className="eyebrow">O treino do método</p>
          <h2
            id="workout-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            Cinco exercícios leves para fazer em casa
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Só uma cadeira, uma parede e duas garrafas de água. Sem impacto e no seu ritmo.
          </p>
        </div>
        <ol className="flex flex-col gap-3">
          {EXERCISES.map((exercise, index) => (
            <li
              key={exercise.name}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl bg-card p-5 shadow-soft sm:items-center"
            >
              <span className="w-8 font-display text-4xl leading-none font-semibold text-gold italic">
                {index + 1}
              </span>
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-6">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold">{exercise.name}</h3>
                  <p className="mt-1 text-base text-muted-foreground">{exercise.focus}</p>
                </div>
                <div className="sm:text-right">
                  <p className="w-fit rounded-full bg-secondary px-3 py-1 text-sm font-semibold sm:ml-auto">
                    {exercise.amount}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">{exercise.effort}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="testimonials-title" className="flex flex-col gap-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Depoimentos</p>
          <h2
            id="testimonials-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            O que dizem as alunas da Renata
          </h2>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <li key={item.name}>
              <figure className="flex h-full flex-col gap-4 rounded-[1.75rem] border border-border bg-card p-6 shadow-soft">
                <Quote className="size-7 text-gold" aria-hidden="true" />
                <blockquote className="flex-1 text-lg leading-relaxed text-pretty">
                  {item.quote}
                </blockquote>
                <figcaption className="border-t border-border pt-4">
                  <span className="block font-display text-2xl font-semibold">{item.name}</span>
                  <span className="block text-sm text-muted-foreground">{item.detail}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="faq-title" className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <div className="text-center">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2
            id="faq-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            Tire as suas dúvidas
          </h2>
        </div>
        <Accordion
          type="single"
          collapsible
          className="rounded-[1.75rem] border border-border bg-card px-6 shadow-soft"
        >
          {FAQ.map((item) => (
            <AccordionItem key={item.question} value={item.question} className="last:border-b-0">
              <AccordionTrigger className="gap-4 py-5 text-lg font-semibold">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="rounded-[2rem] bg-gradient-primary px-6 py-12 text-center text-primary-foreground shadow-lift sm:px-10 sm:py-16">
        <h2 className="mx-auto max-w-xl font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl">
          Descubra se o método é para você
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed opacity-90">
          Faça o teste em 3 minutos. Passando, você recebe o seu plano personalizado direto no
          WhatsApp da Renata.
        </p>
        <Button
          asChild
          size="xl"
          className="mt-8 w-full rounded-full bg-card font-semibold text-foreground hover:bg-card/90 sm:w-fit"
        >
          <Link to="/">
            Testar se estou apta
            <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}

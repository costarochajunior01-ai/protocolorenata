import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Leaf, Quote, ShieldCheck } from "lucide-react";

import hero from "@/assets/hero.jpg.asset.json";
import stepCorpo from "@/assets/step-corpo.jpg.asset.json";
import stepHabitos from "@/assets/step-habitos.jpg.asset.json";
import stepMomento from "@/assets/step-momento.jpg.asset.json";
import { ExpertPortrait } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { PHASES } from "@/data/quiz";
import { TESTIMONIALS } from "@/data/renata";
import { EXPERT_NAME, EXPERT_ROLE } from "@/lib/site";

const stepImages = [
  { src: stepCorpo.url, alt: "Toalha de linho, fita métrica e lavanda sobre uma mesa clara" },
  { src: stepHabitos.url, alt: "Prato leve com folhas, frango e abóbora ao lado de um copo de água" },
  { src: stepMomento.url, alt: "Caderno aberto, xícara de chá e óculos perto da janela" },
];

const promises = [
  { icon: Clock, label: "Leva cerca de 3 minutos" },
  { icon: Leaf, label: "Sem dieta maluca e sem academia" },
  { icon: ShieldCheck, label: "Suas respostas não são salvas" },
];

export function QuizIntro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col gap-14 sm:gap-20">
      <section
        aria-labelledby="intro-title"
        className="grid items-center gap-8 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 md:grid-cols-2 md:gap-12"
      >
        <div className="flex flex-col gap-6">
          <p className="eyebrow">Diagnóstico gratuito</p>
          <h1
            id="intro-title"
            className="font-display text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl"
          >
            Protocolo Desincha <em className="text-primary">7 Dias</em>
          </h1>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Conduzido pela Renata, especialista em emagrecimento feminino para mulheres 50+. Um
            caminho simples, sem dieta maluca, sem passar fome e sem academia, feito para você com
            segurança.
          </p>
          <div className="flex flex-col gap-3">
            <Button variant="hero" size="xl" className="w-full sm:w-fit" onClick={onStart}>
              Começar meu diagnóstico
              <ArrowRight />
            </Button>
            <p className="text-sm text-muted-foreground">
              Suas respostas ficam apenas na sua tela e não são salvas.
            </p>
          </div>
        </div>
        <div className="relative">
          <img
            src={hero.url}
            alt="Mesa com jarra de água com limão e hortelã, chá e frutas frescas à luz da manhã"
            width={1472}
            height={1104}
            fetchPriority="high"
            className="aspect-4/3 w-full rounded-[2rem] object-cover shadow-lift"
          />
          <Link
            to="/renata"
            className="absolute -bottom-6 left-4 grid max-w-[calc(100%-2rem)] grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-border bg-card p-3 pr-5 shadow-soft transition-transform hover:-translate-y-0.5"
          >
            <ExpertPortrait className="size-12 shrink-0 rounded-xl" />
            <span className="min-w-0">
              <span className="block truncate font-display text-lg leading-tight font-semibold">
                {EXPERT_NAME}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                Conheça a criadora do método
              </span>
            </span>
          </Link>
        </div>
      </section>

      <ul className="grid gap-3 sm:grid-cols-3">
        {promises.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3 text-sm font-medium"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            {label}
          </li>
        ))}
      </ul>

      <section aria-labelledby="method-title" className="flex flex-col gap-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">O protocolo</p>
          <h2
            id="method-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            Como funciona
          </h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-3">
          {PHASES.map((phase, index) => {
            const image = stepImages[index];
            return (
              <li
                key={phase.title}
                className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft"
              >
                {image && (
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={1472}
                    height={1104}
                    loading="lazy"
                    className="aspect-4/3 w-full object-cover"
                  />
                )}
                <div className="flex flex-col gap-2 p-5">
                  <span className="font-display text-3xl leading-none font-semibold text-gold italic">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-2xl font-semibold">{phase.title}</h3>
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {phase.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section
        aria-labelledby="expert-title"
        className="grid items-center gap-6 rounded-[2rem] bg-secondary p-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10 sm:p-10"
      >
        <ExpertPortrait className="mx-auto aspect-4/5 w-full max-w-60 rounded-[1.75rem] bg-card sm:w-56" />
        <div className="flex flex-col gap-3">
          <p className="eyebrow">Quem conduz</p>
          <h2 id="expert-title" className="font-display text-4xl font-semibold">
            {EXPERT_NAME}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">{EXPERT_ROLE}.</p>
          <Button asChild variant="soft" size="lg" className="mt-1 h-12 w-full sm:w-fit">
            <Link to="/renata">
              Conhecer a Renata
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="home-testimonials-title" className="flex flex-col gap-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Depoimentos</p>
          <h2
            id="home-testimonials-title"
            className="mt-3 font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl"
          >
            O que dizem as alunas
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

      <section className="rounded-[2rem] bg-gradient-primary px-6 py-12 text-center text-primary-foreground shadow-lift sm:px-10 sm:py-16">
        <h2 className="mx-auto max-w-xl font-display text-4xl leading-tight font-semibold text-balance sm:text-5xl">
          Descubra o seu perfil e por onde começar
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed opacity-90">
          18 perguntas simples. No final, você vê o seu diagnóstico e os três focos que mais fazem
          sentido para o seu momento.
        </p>
        <Button
          size="xl"
          className="mt-8 w-full rounded-full bg-card font-semibold text-foreground hover:bg-card/90 sm:w-fit"
          onClick={onStart}
        >
          Começar meu diagnóstico
          <ArrowRight />
        </Button>
      </section>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Dumbbell, HeartHandshake, MessageCircle, ShieldCheck, Utensils } from "lucide-react";

import stepMomento from "@/assets/step-momento.jpg.asset.json";
import { ExpertPortrait } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { EXPERT_NAME, EXPERT_ROLE, PRODUCT_NAME, WHATSAPP_URL } from "@/lib/site";

const title = "Renata Almeida | Criadora do Protocolo Desincha 7 Dias";
const description =
  "Conheça Renata Almeida, especialista em emagrecimento feminino para mulheres 50+ e criadora do Protocolo Desincha 7 Dias.";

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

function RenataPage() {
  return (
    <div className="flex flex-col gap-16 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 sm:gap-24">
      <section
        aria-labelledby="renata-title"
        className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14"
      >
        <ExpertPortrait
          large
          className="mx-auto aspect-4/5 w-full max-w-sm rounded-[2.5rem] shadow-lift"
        />
        <div className="flex flex-col gap-5">
          <p className="eyebrow">A especialista do método</p>
          <h1
            id="renata-title"
            className="font-display text-5xl leading-[1.02] font-semibold text-balance sm:text-6xl"
          >
            {EXPERT_NAME}
          </h1>
          <p className="font-display text-2xl leading-snug text-primary italic">{EXPERT_ROLE}</p>
          <p className="text-lg leading-relaxed text-pretty text-muted-foreground">
            Renata é quem conduz o {PRODUCT_NAME}: um caminho simples para desinchar e emagrecer
            com leveza, sem dieta maluca, sem passar fome e sem academia, feito para você com
            segurança.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="hero" size="xl" className="w-full sm:w-fit">
              <Link to="/">
                Fazer meu diagnóstico
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="soft" size="xl" className="w-full sm:w-fit">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                Falar com a Renata
              </a>
            </Button>
          </div>
        </div>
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

      <section className="grid items-center gap-6 overflow-hidden rounded-[2rem] bg-secondary md:grid-cols-2">
        <img
          src={stepMomento.url}
          alt="Caderno aberto, xícara de chá e óculos perto da janela"
          width={1472}
          height={1104}
          loading="lazy"
          className="aspect-4/3 size-full object-cover"
        />
        <div className="flex flex-col gap-4 p-6 pt-0 sm:p-10 md:pt-10">
          <p className="eyebrow">Por onde começar</p>
          <h2 className="font-display text-4xl leading-tight font-semibold text-balance">
            Primeiro, a Renata quer entender você
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            O diagnóstico gratuito olha para o seu corpo, os seus hábitos e o seu momento, e
            mostra os três focos que mais fazem sentido para você agora.
          </p>
          <Button asChild variant="hero" size="xl" className="w-full sm:w-fit">
            <Link to="/">
              Começar meu diagnóstico
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

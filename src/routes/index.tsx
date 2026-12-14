import { createFileRoute } from "@tanstack/react-router";

import { QuizFlow } from "@/components/quiz/quiz-flow";

const title = "Protocolo Seca Barriga 50+ | Renata Almeida";
const description =
  "Para mulheres 50+ que acordam inchadas, com a roupa apertando e vontade de doce à noite. Faça o diagnóstico gratuito com Renata Almeida.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <QuizFlow />;
}

import { createFileRoute } from "@tanstack/react-router";

import { QuizFlow } from "@/components/quiz/quiz-flow";

const title = "Protocolo Desincha 7 Dias | Renata Almeida";
const description =
  "Descubra o seu perfil e o caminho para desinchar e emagrecer com leveza. Diagnóstico gratuito com a especialista Renata Almeida.";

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

// Conteúdo da página da Renata: treino, depoimentos e perguntas frequentes.

export interface Exercise {
  name: string;
  focus: string;
  amount: string;
  effort: string;
}

export const EXERCISES: Exercise[] = [
  {
    name: "Agachamento na cadeira",
    focus: "Pernas, glúteos e metabolismo",
    amount: "15 repetições",
    effort: "Pare quando ainda aguentaria mais 2",
  },
  {
    name: "Flexão de braço na parede",
    focus: "Peitoral, braços (tríceps) e postura",
    amount: "12 a 15 repetições",
    effort: "Pare quando ainda aguentaria mais 3",
  },
  {
    name: "Corrida estacionária (sem salto)",
    focus: "Cárdio e queima de gordura direta",
    amount: "40 segundos ativos",
    effort: "Esforço moderado a alto",
  },
  {
    name: "Remada com garrafas de água",
    focus: "Costas, ombros e combate à flacidez",
    amount: "12 repetições",
    effort: "Pare quando ainda aguentaria mais 2",
  },
  {
    name: "Prancha isométrica na parede ou no sofá",
    focus: "Abdômen profundo e proteção lombar",
    amount: "30 a 45 segundos",
    effort: "Até o abdômen tremer",
  },
];

export interface Testimonial {
  name: string;
  detail: string;
  quote: string;
}

// Depoimentos de exemplo: trocar pelos depoimentos reais das alunas antes de publicar.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Márcia",
    detail: "56 anos, Belo Horizonte",
    quote:
      "Eu achava que na minha idade não tinha mais jeito. Na primeira semana já senti a barriga menos estufada e a roupa mais folgada.",
  },
  {
    name: "Sônia",
    detail: "61 anos, Curitiba",
    quote:
      "O que mais gostei foi não passar fome. A Renata explica tudo com calma, e os exercícios eu faço na sala, com uma cadeira.",
  },
  {
    name: "Cláudia",
    detail: "52 anos, Recife",
    quote:
      "Depois da menopausa nada funcionava comigo. O plano chegou no meu WhatsApp do jeito que eu precisava, simples de seguir.",
  },
];

export const FAQ: { question: string; answer: string }[] = [
  {
    question: "Para quem é o método da Renata?",
    answer:
      "Para mulheres a partir dos 40, e principalmente 50+, que sentem inchaço, fome à noite ou dificuldade para emagrecer depois da menopausa e querem um caminho simples.",
  },
  {
    question: "Como eu sei se estou apta?",
    answer:
      "Você faz um teste de 18 perguntas sobre o seu corpo, os seus hábitos e o seu momento. Leva cerca de 3 minutos e, no final, você vê o seu perfil e se pode começar.",
  },
  {
    question: "Como recebo o meu plano personalizado?",
    answer:
      "Ao passar no teste, aparece um botão que abre o WhatsApp da Renata já com o seu perfil. É por lá que você recebe o plano feito para você.",
  },
  {
    question: "Preciso ir à academia ou comprar aparelhos?",
    answer:
      "Não. São cinco exercícios leves para fazer em casa, usando uma cadeira, a parede e duas garrafas de água.",
  },
  {
    question: "Vou ter que passar fome ou cortar tudo?",
    answer:
      "Não. O método usa refeições que saciam de verdade e trocas inteligentes para a fome da noite e a vontade de doce.",
  },
  {
    question: "Tenho um problema de saúde. Posso fazer?",
    answer:
      "Converse antes com o seu médico. O conteúdo é educativo, sobre hábitos e alimentação, e não substitui consulta médica ou nutricional.",
  },
];

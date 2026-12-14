// Conteúdo do diagnóstico: tópicos, perguntas, frases da Renata e focos.

export interface QuizOption {
  label: string;
  /** Comentário curto mostrado depois da resposta e no relatório. */
  insight: string;
  /** Quanto a resposta pede atenção (0 = ponto forte). */
  attention?: number;
  /** Trecho usado na frase de resumo do relatório. */
  summary?: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  /** Pergunta de contexto: não entra em pontos fortes nem em pontos para considerar. */
  neutral?: boolean;
  options: QuizOption[];
}

export interface Phase {
  title: string;
  description: string;
  /** Frase da Renata mostrada ao fim do tópico. */
  note: string;
}

export const PHASES: Phase[] = [
  {
    title: "Mapa do corpo",
    description: "Onde a barriga incha, quando pesa mais e como a roupa está fechando",
    note: "Já vi onde a barriga incha e em que hora do dia a roupa aperta. Agora quero ver o que na sua rotina está segurando esse inchaço.",
  },
  {
    title: "Seus hábitos",
    description: "Água, sal, doce à noite, intestino preso, sono e falta de movimento",
    note: "Sua rotina já mostra o que costuma travar a barriga. Falta entender o quanto isso pesa em você e o que dá para manter.",
  },
  {
    title: "Seu momento",
    description: "Cansaço, vergonha de foto, o que já tentou e o que consegue manter",
    note: "Agora sei o que mais te derruba e quanto tempo cabe no seu dia. Falta só uma pergunta para fechar o seu diagnóstico.",
  },
];

export const QUESTIONS_PER_PHASE = 6;

export const QUESTIONS: QuizQuestion[] = [
  // Tópico 01, Mapa do corpo
  {
    id: "idade",
    prompt: "Quantos anos você tem hoje?",
    neutral: true,
    options: [
      {
        label: "Menos de 40",
        summary: "menos de 40 anos",
        insight: "Nessa fase, a rotina costuma pesar mais no inchaço do que parece.",
      },
      {
        label: "40 a 49",
        summary: "entre 40 e 49 anos",
        insight: "Depois dos 40, muitas mulheres notam o corpo retendo mais do que antes.",
      },
      {
        label: "50 a 59",
        summary: "entre 50 e 59 anos",
        insight: "Nessa faixa, o plano precisa respeitar o ritmo do corpo e a disposição do dia.",
      },
      {
        label: "60 ou mais",
        summary: "60 anos ou mais",
        insight: "Aqui o caminho é leve e constante, com hábitos simples de manter.",
      },
    ],
  },
  {
    id: "fase",
    prompt: "A menopausa já chegou para você?",
    neutral: true,
    options: [
      {
        label: "Ainda menstruo regularmente",
        summary: "ainda menstrua regularmente",
        insight: "Com o ciclo regular, o inchaço costuma variar ao longo do mês.",
      },
      {
        label: "Meu ciclo está irregular",
        summary: "está com o ciclo irregular",
        insight: "O ciclo irregular costuma vir junto com mudanças no sono e na disposição.",
      },
      {
        label: "Já entrei na menopausa",
        summary: "já entrou na menopausa",
        insight: "Na menopausa, a rotina de alimentação e descanso ganha ainda mais importância.",
      },
      {
        label: "Não sei dizer",
        summary: "ainda não sabe dizer em que fase está",
        insight: "Sem problema. O plano olha para os seus hábitos, que é o que dá para ajustar.",
      },
    ],
  },
  {
    id: "onde",
    prompt: "Onde o inchaço mais te incomoda?",
    neutral: true,
    options: [
      {
        label: "Barriga",
        summary: "na barriga",
        insight: "A barriga costuma refletir o que e como você comeu ao longo do dia.",
      },
      {
        label: "Pernas e pés",
        summary: "nas pernas e nos pés",
        insight: "Pernas e pés pesados costumam aparecer com pouca água e muito tempo parada.",
      },
      {
        label: "Rosto e mãos",
        summary: "no rosto e nas mãos",
        insight: "Rosto e mãos inchados costumam aparecer depois de dias com mais sal.",
      },
      {
        label: "Corpo todo",
        summary: "no corpo todo",
        insight: "Quando o corpo todo sente, vale olhar água, sal e movimento juntos.",
      },
    ],
  },
  {
    id: "momento",
    prompt: "Em que hora do dia você se sente mais inchada?",
    neutral: true,
    options: [
      {
        label: "Ao acordar",
        summary: "ao acordar",
        insight: "O inchaço da manhã costuma ter relação com o jantar e com a noite de sono.",
      },
      {
        label: "Depois das refeições",
        summary: "depois das refeições",
        insight: "Quando aparece depois de comer, a digestão e o intestino entram na conversa.",
      },
      {
        label: "No fim do dia",
        summary: "no fim do dia",
        insight: "O inchaço do fim do dia costuma acompanhar pouca água e mais sal.",
      },
      {
        label: "O dia todo",
        summary: "ao longo do dia todo",
        insight: "Quando acompanha o dia todo, o plano precisa olhar a rotina inteira.",
      },
    ],
  },
  {
    id: "roupas",
    prompt: "Sua roupa fecha igual antes?",
    options: [
      { label: "Fecha normal", insight: "Bom sinal: o seu corpo está estável nas últimas semanas." },
      {
        label: "Aperta no fim do dia",
        attention: 1,
        insight: "Roupa que aperta só no fim do dia costuma ser sinal de retenção ao longo do dia.",
      },
      {
        label: "Tive que trocar de numeração",
        attention: 2,
        insight: "Trocar de numeração incomoda, e é um bom motivo para organizar a rotina.",
      },
      {
        label: "Escondo a barriga com roupa larga",
        attention: 2,
        insight: "Esconder a barriga na roupa mostra o quanto o inchaço está pesando no seu dia a dia.",
      },
    ],
  },
  {
    id: "estufada",
    prompt: "Sua barriga estufa mesmo quando você come pouco?",
    options: [
      { label: "Quase nunca", insight: "Ótimo: a sua digestão parece lidar bem com as refeições." },
      {
        label: "Algumas vezes na semana",
        attention: 1,
        insight: "Algumas vezes na semana já vale observar o que você comeu nesses dias.",
      },
      {
        label: "Quase todos os dias",
        attention: 2,
        insight: "Barriga estufada quase todo dia pede atenção ao intestino e ao jeito de comer.",
      },
      {
        label: "Todos os dias",
        attention: 3,
        insight: "Sentir isso todo dia é um dos pontos centrais do seu plano.",
      },
    ],
  },

  // Tópico 02, Seus hábitos
  {
    id: "agua",
    prompt: "Quantos copos de água você bebe de verdade por dia?",
    options: [
      {
        label: "Menos de 4",
        attention: 2,
        insight: "Com pouca água, o corpo tende a segurar mais líquido.",
      },
      {
        label: "4 a 6",
        attention: 1,
        insight: "Você está no caminho. Mais alguns copos por dia já fazem diferença na rotina.",
      },
      { label: "7 a 8", insight: "Boa hidratação: esse é um hábito a seu favor." },
      { label: "Mais de 8", insight: "Ótimo hábito. A água já joga a seu favor." },
    ],
  },
  {
    id: "sal",
    prompt: "Quantas vezes na semana você come comida pronta, salgada ou de restaurante?",
    options: [
      { label: "Raramente", insight: "Pouca comida pronta na rotina é um ponto a seu favor." },
      {
        label: "1 a 2 vezes na semana",
        attention: 1,
        insight: "Uma ou duas vezes na semana cabe na rotina, com atenção ao dia seguinte.",
      },
      {
        label: "3 a 4 vezes na semana",
        attention: 2,
        insight: "Com essa frequência, o sal escondido na comida pronta começa a pesar.",
      },
      {
        label: "Quase todos os dias",
        attention: 3,
        insight: "Comida pronta quase todo dia costuma andar junto com a retenção.",
      },
    ],
  },
  {
    id: "doce",
    prompt: "O doce à noite te vence?",
    options: [
      { label: "Quase nunca", insight: "A sua noite é tranquila com a comida, um ponto a seu favor." },
      {
        label: "Algumas noites",
        attention: 1,
        insight: "Em algumas noites a vontade aparece, geralmente depois de dias mais corridos.",
      },
      {
        label: "Quase toda noite",
        attention: 2,
        insight: "Quando a vontade vem quase toda noite, vale olhar o jantar e o cansaço do dia.",
      },
      {
        label: "Toda noite, é meu ponto fraco",
        attention: 3,
        insight: "Saber qual é o seu ponto fraco já ajuda: o plano começa por ele.",
      },
    ],
  },
  {
    id: "intestino",
    prompt: "Seu intestino funciona ou vive travando?",
    options: [
      { label: "Funciona bem", insight: "Intestino em dia ajuda muito na sensação de leveza." },
      {
        label: "Preso",
        attention: 2,
        insight: "Intestino preso costuma aumentar a sensação de barriga estufada.",
      },
      {
        label: "Solto ou irregular",
        attention: 2,
        insight: "Um intestino irregular pede atenção às fibras, à água e aos horários.",
      },
      {
        label: "Alterna entre preso e solto",
        attention: 2,
        insight: "Essa alternância mostra que a rotina de refeições merece um olhar com calma.",
      },
    ],
  },
  {
    id: "movimento",
    prompt: "Você se mexe no dia a dia ou passa o dia parada?",
    options: [
      {
        label: "Quase nada",
        attention: 2,
        insight: "Com pouco movimento, o corpo tende a ficar mais pesado ao longo do dia.",
      },
      {
        label: "Caminho um pouco",
        attention: 1,
        insight: "Caminhar um pouco já é um começo. Dá para somar sem sair de casa.",
      },
      { label: "Caminho quase todo dia", insight: "Caminhar quase todo dia é um hábito a seu favor." },
      { label: "Faço exercício regular", insight: "Ótima rotina de movimento. O plano soma com ela." },
    ],
  },
  {
    id: "sono",
    prompt: "Você dorme de verdade ou passa a noite acordando?",
    options: [
      { label: "Durmo bem", insight: "Dormir bem ajuda na fome e na disposição do dia seguinte." },
      {
        label: "Acordo algumas vezes",
        attention: 1,
        insight: "Acordar durante a noite costuma deixar o dia seguinte com mais fome.",
      },
      {
        label: "Acordo de madrugada e custo a voltar",
        attention: 2,
        insight: "Madrugadas em claro pesam na disposição e na vontade de beliscar.",
      },
      {
        label: "Durmo mal quase toda noite",
        attention: 3,
        insight: "O sono é um dos pontos que mais mexem com a sua rotina hoje.",
      },
    ],
  },

  // Tópico 03, Seu momento
  {
    id: "cansaco",
    prompt: "Você já acorda cansada, sem energia para cuidar de você?",
    options: [
      { label: "Quase nunca", insight: "Acordar disposta facilita seguir qualquer plano." },
      {
        label: "Algumas vezes",
        attention: 1,
        insight: "Alguns dias de cansaço são comuns, e a rotina da noite ajuda.",
      },
      {
        label: "Na maioria dos dias",
        attention: 2,
        insight: "Acordar cansada na maioria dos dias tira a energia para cuidar de você.",
      },
      {
        label: "Todos os dias",
        attention: 3,
        insight: "Com esse cansaço, o plano precisa ser bem simples para caber no seu dia.",
      },
    ],
  },
  {
    id: "foto",
    prompt: "Você evita foto por causa da barriga?",
    options: [
      { label: "Não, tiro foto tranquila", insight: "Bom sinal: a barriga ainda não tirou você das fotos." },
      {
        label: "Às vezes me escondo atrás de alguém",
        attention: 1,
        insight: "Se esconder na foto já mostra que a barriga está incomodando.",
      },
      {
        label: "Só tiro foto do rosto",
        attention: 2,
        insight: "Fugir da foto de corpo inteiro cansa. Isso entra no seu plano.",
      },
      {
        label: "Fujo de foto e de espelho",
        attention: 3,
        insight: "Fugir da foto e do espelho pesa todo dia. É hora de cuidar disso.",
      },
    ],
  },
  {
    id: "saude",
    prompt: "Você tem alguma condição de saúde ou usa remédio contínuo?",
    neutral: true,
    options: [
      { label: "Não", insight: "Certo. Seguimos com um plano de hábitos e alimentação leve." },
      {
        label: "Pressão alta",
        insight: "Obrigada por contar. Converse com seu médico antes de mudar a alimentação.",
      },
      {
        label: "Diabetes ou pré-diabetes",
        insight: "Obrigada por contar. Converse com seu médico antes de mudar a alimentação.",
      },
      {
        label: "Outra condição ou remédio contínuo",
        insight: "Obrigada por contar. Converse com seu médico antes de mudar a alimentação.",
      },
    ],
  },
  {
    id: "tentativas",
    prompt: "Você já tentou de tudo e voltou ao mesmo peso?",
    neutral: true,
    options: [
      { label: "Ainda não tentei nada", insight: "Você começa sem o peso de tentativas anteriores." },
      {
        label: "Sim, dietas por conta própria",
        insight: "Dieta por conta própria costuma ser difícil de manter por muito tempo.",
      },
      {
        label: "Sim, remédio ou chá milagroso",
        insight: "Atalhos cansam. Aqui o caminho é de hábitos, sem fórmula milagrosa.",
      },
      {
        label: "Sim, até com acompanhamento profissional",
        insight: "Você já tem uma boa referência. O plano de hábitos soma com esse cuidado.",
      },
    ],
  },
  {
    id: "dificuldade",
    prompt: "O que mais te derruba hoje?",
    neutral: true,
    options: [
      {
        label: "Fome à noite",
        summary: "a fome à noite",
        insight: "A fome da noite costuma começar em refeições pouco reforçadas durante o dia.",
      },
      {
        label: "Falta de constância",
        summary: "a falta de constância",
        insight: "Constância vem de um plano simples, que caiba na sua rotina.",
      },
      {
        label: "Não saber o que comer",
        summary: "não saber o que comer",
        insight: "Com um caminho claro, fica mais fácil decidir o que colocar no prato.",
      },
      {
        label: "Ansiedade e beliscar sem fome",
        summary: "a ansiedade e o beliscar sem fome",
        insight: "Beliscar sem fome costuma vir do cansaço e da ansiedade do dia.",
      },
    ],
  },
  {
    id: "compromisso",
    prompt: "Você se compromete com 15 minutos por dia, durante 7 dias, para mudar isso?",
    options: [
      { label: "Sim, consigo", insight: "Quinze minutos por dia é o que o plano pede." },
      {
        label: "Consigo na maioria dos dias",
        insight: "Na maioria dos dias já é um ótimo começo.",
      },
      {
        label: "Vai ser difícil, mas quero tentar",
        attention: 1,
        insight: "Querer tentar já conta. O plano é simples justamente para caber no seu dia.",
      },
      {
        label: "Hoje não consigo",
        attention: 2,
        insight: "Tudo bem. Vale conversar com a Renata sobre como começar com menos tempo.",
      },
    ],
  },
];

/** Pergunta final de objetivo: aparece antes do diagnóstico e não conta nas 18. */
export const GOAL_QUESTION: QuizQuestion = {
  id: "objetivo",
  prompt: "O que você mais quer de volta?",
  neutral: true,
  options: [
    {
      label: "Desinchar a barriga",
      insight: "Esse objetivo vai junto com as suas respostas para a Renata.",
    },
    {
      label: "Voltar a vestir minhas roupas",
      insight: "Esse objetivo vai junto com as suas respostas para a Renata.",
    },
    {
      label: "Ter mais disposição",
      insight: "Esse objetivo vai junto com as suas respostas para a Renata.",
    },
    {
      label: "Criar uma rotina que eu consiga manter",
      insight: "Esse objetivo vai junto com as suas respostas para a Renata.",
    },
  ],
};

export interface BloatLevel {
  label: string;
  description: string;
}

/** Níveis de inchaço, do mais leve ao mais alto. */
export const BLOAT_LEVELS: [BloatLevel, BloatLevel, BloatLevel] = [
  {
    label: "Leve",
    description: "O inchaço aparece, mas ainda não tomou conta da sua rotina. É a melhor hora para agir.",
  },
  {
    label: "Moderado",
    description: "O inchaço já pesa na roupa e na disposição em boa parte da semana.",
  },
  {
    label: "Alto",
    description: "O inchaço está presente quase todo dia e já mexe com a roupa, o sono e a sua vontade de aparecer.",
  },
];

export type FocusId = "retencao" | "intestino" | "noite" | "fase" | "rotina";

export interface Focus {
  title: string;
  description: string;
}

/** A ordem desta lista desempata os focos. */
export const FOCUS_ORDER: FocusId[] = ["retencao", "intestino", "noite", "fase", "rotina"];

export const FOCUSES: Record<FocusId, Focus> = {
  retencao: {
    title: "Retenção, líquidos e sal",
    description: "Olhar a água do dia e o sal escondido na comida pronta.",
  },
  intestino: {
    title: "Intestino e digestão",
    description: "Cuidar do intestino e do jeito de comer para a barriga pesar menos.",
  },
  noite: {
    title: "Noite, sono e belisco",
    description: "Organizar o jantar e a rotina da noite, quando a vontade aparece.",
  },
  fase: {
    title: "Fase da vida e disposição",
    description: "Ajustar a rotina ao momento do seu corpo e à sua energia.",
  },
  rotina: {
    title: "Rotina simples e movimento leve",
    description: "Um plano curto, com movimento leve, que dê para manter.",
  },
};

export const HEALTH_NOTICE =
  "Este plano é de hábitos e alimentação leve e não substitui acompanhamento médico. Se você usa remédio contínuo, converse com seu médico antes de mudanças na alimentação.";

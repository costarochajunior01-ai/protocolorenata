// Conteúdo do diagnóstico: perguntas, pontuação e perfis.
export type ThemeId =
  "inchaco" | "fome-noturna" | "sanfona" | "fase-vida" | "sono" | "movimento" | "doce";

export interface QuizOption {
  label: string;
  insight: string;
  scores?: Partial<Record<ThemeId, number>>;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
}

export interface ThemeProfile {
  profile: string;
  focus: string;
  description: string;
  desire: string;
}

export const PHASES: { title: string; description: string }[] = [
  {
    title: "Mapa do corpo",
    description: "Idade, fase hormonal, sono e onde você sente o inchaço",
  },
  {
    title: "Seus hábitos",
    description: "Fome, água, alimentação e movimento do dia a dia",
  },
  {
    title: "Seu momento",
    description: "Histórico de dietas, rotina e o que te move agora",
  },
];

export const QUESTIONS_PER_PHASE = 6;

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "idade",
    prompt: "Qual é a sua faixa de idade?",
    options: [
      {
        label: "35 a 39 anos",
        insight: "Nessa fase, a rotina já pesa mais no corpo do que parece.",
      },
      {
        label: "40 a 44 anos",
        insight: "Depois dos 40, retenção e fome da noite costumam aparecer juntas.",
        scores: {
          "fase-vida": 1,
        },
      },
      {
        label: "45 a 49 anos",
        insight: "Nessa idade, proteína e fibras fazem diferença real na saciedade.",
        scores: {
          "fase-vida": 2,
        },
      },
      {
        label: "50 anos ou mais",
        insight: "Depois dos 50, o foco é uma alimentação que sustenta massa magra e disposição.",
        scores: {
          "fase-vida": 3,
        },
      },
    ],
  },
  {
    id: "peso",
    prompt: "Quantos quilos você gostaria de perder?",
    options: [
      {
        label: "Até 5 quilos",
        insight: "Metas menores respondem bem a ajustes simples e constantes na rotina.",
      },
      {
        label: "De 5 a 10 quilos",
        insight: "Uma meta possível, desde que você consiga sustentar o plano sem dieta extrema.",
      },
      {
        label: "De 10 a 20 quilos",
        insight:
          "Essa meta pede um plano que você consiga manter por muito tempo, não por poucas semanas.",
        scores: {
          movimento: 1,
        },
      },
      {
        label: "Mais de 20 quilos",
        insight:
          "Quando a meta é grande, o caminho é sair do ciclo de dietas e criar um hábito estável.",
        scores: {
          movimento: 1,
          sanfona: 1,
        },
      },
    ],
  },
  {
    id: "acumulo",
    prompt: "Onde você sente mais acúmulo de gordura ou inchaço?",
    options: [
      {
        label: "Na barriga",
        insight: "A barriga costuma ser a região mais sensível à retenção e à alimentação do dia.",
        scores: {
          inchaco: 2,
        },
      },
      {
        label: "No quadril, nas coxas e no bumbum",
        insight: "Esse padrão está muito ligado a oscilações de peso e a dietas repetidas.",
        scores: {
          sanfona: 1,
        },
      },
      {
        label: "Nos braços e nas costas",
        insight: "Esse acúmulo aparece com frequência quando o corpo fica parado por muito tempo.",
        scores: {
          movimento: 1,
        },
      },
      {
        label: "Um pouco em todo o corpo",
        insight: "Quando o corpo todo sente, retenção e falta de movimento costumam andar juntas.",
        scores: {
          inchaco: 1,
          movimento: 1,
        },
      },
    ],
  },
  {
    id: "inchaco",
    prompt: "Com que frequência você sente a barriga inchada?",
    options: [
      {
        label: "Quase nunca",
        insight: "Ótimo sinal: seu corpo está lidando bem com o que você come.",
      },
      {
        label: "Só no fim do dia",
        insight: "O inchaço que chega à noite costuma vir do sal e da pouca água ao longo do dia.",
        scores: {
          inchaco: 1,
        },
      },
      {
        label: "Quase todos os dias",
        insight: "Quando o inchaço é diário, o corpo está pedindo ajustes na água e no sódio.",
        scores: {
          inchaco: 2,
        },
      },
      {
        label: "O tempo todo",
        insight: "Inchaço constante é um dos sinais mais claros de retenção de líquido.",
        scores: {
          inchaco: 3,
        },
      },
    ],
  },
  {
    id: "fase-hormonal",
    prompt: "Em que fase hormonal você está?",
    options: [
      {
        label: "Ainda menstruo com regularidade",
        insight: "Seu ciclo ainda ajuda a regular fome e retenção, o que facilita o plano.",
      },
      {
        label: "Perimenopausa, com ciclo irregular ou ondas de calor",
        insight: "Essa fase mexe com a fome, o sono e a forma como o corpo guarda líquido.",
        scores: {
          "fase-vida": 2,
          sono: 1,
        },
      },
      {
        label: "Já estou na menopausa",
        insight: "Na menopausa, o corpo pede mais proteína, fibras e um ritmo mais cuidadoso.",
        scores: {
          "fase-vida": 3,
          sono: 1,
        },
      },
      {
        label: "Não sei dizer",
        insight: "Sem problema. Mais à frente você vê como ajustar o plano ao seu momento.",
        scores: {
          "fase-vida": 1,
        },
      },
    ],
  },
  {
    id: "sono",
    prompt: "Como você costuma dormir?",
    options: [
      {
        label: "Bem, acordo descansada",
        insight: "Um sono bom ajuda a controlar a fome e a vontade de doce no dia seguinte.",
      },
      {
        label: "Acordo algumas vezes durante a noite",
        insight: "Acordar à noite aumenta a fome no dia seguinte e a vontade de algo doce.",
        scores: {
          sono: 1,
        },
      },
      {
        label: "Durmo mal quase todas as noites",
        insight: "Sono ruim deixa o corpo em alerta e favorece a retenção e a fome.",
        scores: {
          sono: 2,
        },
      },
      {
        label: "Tenho insônia com frequência",
        insight: "A insônia mexe diretamente com o apetite, por isso ela entra no seu diagnóstico.",
        scores: {
          sono: 3,
        },
      },
    ],
  },
  {
    id: "fome-noturna",
    prompt: "Você sente fome depois do jantar?",
    options: [
      {
        label: "Quase nunca",
        insight: "Você tem bom controle da fome à noite, um ponto a seu favor.",
      },
      {
        label: "Às vezes",
        insight: "Fome à noite costuma ser sinal de um jantar pouco saciante.",
        scores: {
          "fome-noturna": 1,
        },
      },
      {
        label: "Quase todas as noites",
        insight:
          "Quando a fome vem quase toda noite, o jantar provavelmente falta proteína e fibras.",
        scores: {
          "fome-noturna": 2,
        },
      },
      {
        label: "Sinto uma fome que não passa",
        insight: "Essa fome persistente pede um plano pensado especialmente para o fim do dia.",
        scores: {
          "fome-noturna": 3,
        },
      },
    ],
  },
  {
    id: "desejo",
    prompt: "Qual vontade aparece com mais força?",
    options: [
      {
        label: "Algo doce no fim do dia",
        insight: "A vontade de doce à tarde ou à noite costuma vir de refeições pouco saciantes.",
        scores: {
          doce: 3,
        },
      },
      {
        label: "Pão, massa ou biscoito",
        insight: "Carboidratos refinados dão energia rápida e fome logo depois.",
        scores: {
          doce: 1,
          "fome-noturna": 1,
        },
      },
      {
        label: "Algo salgado ou petisco",
        insight: "O salgado puxa retenção, e a vontade costuma aparecer com o cansaço do dia.",
        scores: {
          inchaco: 1,
        },
      },
      {
        label: "Nenhuma em especial",
        insight: "Sem vontade forte. O foco vai ser manter a constância no seu ritmo.",
      },
    ],
  },
  {
    id: "agua",
    prompt: "Quantos copos de água você costuma beber por dia?",
    options: [
      {
        label: "Menos de 4 copos",
        insight: "Pouca água faz o corpo reter líquido para se proteger.",
        scores: {
          inchaco: 2,
        },
      },
      {
        label: "De 4 a 6 copos",
        insight: "Você está perto do ideal, e pequenos ajustes já fazem diferença.",
        scores: {
          inchaco: 1,
        },
      },
      {
        label: "Entre 7 e 9 copos",
        insight: "Boa hidratação: o corpo tem a água que precisa para trabalhar.",
      },
      {
        label: "Esqueço de beber água",
        insight: "Quando a água fica para depois, retenção e fome costumam aumentar.",
        scores: {
          inchaco: 2,
          "fome-noturna": 1,
        },
      },
    ],
  },
  {
    id: "industrializados",
    prompt: "Com que frequência você come industrializados, como embutidos, biscoitos e lanches?",
    options: [
      {
        label: "Quase nunca",
        insight: "Pouco sódio escondido na rotina ajuda a desinchar.",
      },
      {
        label: "Às vezes",
        insight: "Industrializados em excesso aumentam a retenção de líquido.",
        scores: {
          inchaco: 1,
        },
      },
      {
        label: "Quase todos os dias",
        insight: "O sódio dos industrializados diários é um dos grandes vilões do inchaço.",
        scores: {
          inchaco: 2,
        },
      },
      {
        label: "Eles fazem parte de quase todas as refeições",
        insight: "Com eles em todas as refeições, o corpo vive em retenção constante.",
        scores: {
          inchaco: 2,
          doce: 1,
        },
      },
    ],
  },
  {
    id: "pular-refeicao",
    prompt: "Você costuma pular alguma refeição?",
    options: [
      {
        label: "Não, faço as refeições no horário",
        insight: "Refeições regulares ajudam a manter a fome sob controle.",
      },
      {
        label: "Às vezes, quando a rotina aperta",
        insight: "Pular refeição faz o corpo chegar faminto no jantar.",
        scores: {
          "fome-noturna": 1,
        },
      },
      {
        label: "Quase sempre pulo o café da manhã",
        insight: "Sem café da manhã, a fome se acumula e volta à noite com força.",
        scores: {
          "fome-noturna": 2,
        },
      },
      {
        label: "Pulo almoço ou jantar com frequência",
        insight: "Pular refeições é um dos principais gatilhos da fome e da vontade de doce.",
        scores: {
          "fome-noturna": 2,
          doce: 1,
        },
      },
    ],
  },
  {
    id: "movimento",
    prompt: "Como é a sua rotina de movimento hoje?",
    options: [
      {
        label: "Quase parada",
        insight: "Pouco movimento diário contribui para o inchaço e para a falta de disposição.",
        scores: {
          movimento: 2,
        },
      },
      {
        label: "Caminho de vez em quando",
        insight: "Um pouco de movimento já melhora a circulação e o humor.",
        scores: {
          movimento: 1,
        },
      },
      {
        label: "Caminho com regularidade",
        insight: "Você já tem uma base. O próximo passo é o movimento leve no dia a dia.",
      },
      {
        label: "Me exercito pelo menos 3 vezes por semana",
        insight: "Ótima rotina de movimento. O plano vai somar com ela.",
      },
    ],
  },
  {
    id: "dietas",
    prompt: "Você já fez dietas antes?",
    options: [
      {
        label: "Nunca fiz dieta",
        insight: "Você chega ao plano sem o peso das dietas repetidas, o que facilita muito.",
      },
      {
        label: "Fiz uma ou duas vezes",
        insight: "Algumas tentativas já mostram o que funciona para você.",
      },
      {
        label: "Já fiz várias e voltei a engordar",
        insight: "O efeito sanfona acontece quando a dieta é restritiva demais para durar.",
        scores: {
          sanfona: 3,
        },
      },
      {
        label: "Estou sempre de dieta e não consigo manter",
        insight: "Viver de dieta cansa e aumenta a fome. Dá para sair desse ciclo.",
        scores: {
          sanfona: 3,
          "fome-noturna": 1,
        },
      },
    ],
  },
  {
    id: "dificuldade",
    prompt: "Qual é a sua maior dificuldade hoje?",
    options: [
      {
        label: "Não sei o que comer e me perco",
        insight: "Falta de um cardápio claro faz você voltar ao ciclo de dietas.",
        scores: {
          sanfona: 1,
        },
      },
      {
        label: "Falta de tempo para cuidar da alimentação",
        insight: "Você precisa de um plano prático, com pouco tempo de preparo.",
        scores: {
          movimento: 1,
        },
      },
      {
        label: "Ansiedade e vontade de beliscar",
        insight: "Ansiedade costuma virar beliscar à noite, e isso tem solução com estratégia.",
        scores: {
          doce: 1,
          "fome-noturna": 1,
        },
      },
      {
        label: "Falta de constância para manter o plano",
        insight: "Constância vem de um plano simples, que caiba na sua rotina.",
        scores: {
          sanfona: 2,
        },
      },
    ],
  },
  {
    id: "estresse",
    prompt: "Como está o seu nível de estresse?",
    options: [
      {
        label: "Tranquila na maior parte do tempo",
        insight: "Com a mente mais calma, fica mais fácil seguir um plano.",
      },
      {
        label: "Oscila bastante",
        insight: "Dias de estresse costumam trazer vontade de comer por conforto.",
        scores: {
          doce: 1,
        },
      },
      {
        label: "Alto na maior parte do tempo",
        insight: "Estresse constante aumenta a fome e favorece a retenção.",
        scores: {
          sono: 1,
          doce: 1,
        },
      },
      {
        label: "Muito alto, me sinto esgotada",
        insight: "Esse cansaço pede uma rotina de cuidado antes de qualquer restrição.",
        scores: {
          sono: 2,
          doce: 2,
        },
      },
    ],
  },
  {
    id: "tempo",
    prompt: "Quanto tempo você tem para cozinhar por dia?",
    options: [
      {
        label: "Mais de 1 hora",
        insight: "Com esse tempo dá para variar as refeições e preparar o básico com calma.",
      },
      {
        label: "Entre 30 e 60 minutos",
        insight: "Esse tempo é suficiente para as receitas práticas do plano.",
      },
      {
        label: "Menos de 30 minutos",
        insight: "Você precisa de receitas rápidas. O protocolo foi pensado para isso.",
        scores: {
          "fome-noturna": 1,
        },
      },
      {
        label: "Quase nada, como o que aparece",
        insight: "Comer sem planejamento é o caminho mais rápido para a fome da noite.",
        scores: {
          "fome-noturna": 2,
          sanfona: 1,
        },
      },
    ],
  },
  {
    id: "motivacao",
    prompt: "O que mais te move a começar agora?",
    options: [
      {
        label: "Me sentir mais leve",
        insight: "Leveza é um ótimo ponto de partida para resultados que se sustentam.",
        scores: {
          inchaco: 1,
        },
      },
      {
        label: "Voltar a me olhar no espelho com alegria",
        insight: "Autoestima é um motor forte para manter o plano até o fim.",
        scores: {
          sanfona: 1,
        },
      },
      {
        label: "Mais energia e sono melhor",
        insight: "Energia e sono costumam melhorar quando a alimentação muda.",
        scores: {
          sono: 2,
        },
      },
      {
        label: "Saúde e disposição para a vida",
        insight: "Disposição no dia a dia é um dos melhores resultados que o corpo pode dar.",
        scores: {
          "fase-vida": 1,
        },
      },
    ],
  },
  {
    id: "compromisso",
    prompt: "Se existisse um plano de 7 dias simples e prático, o que você faria?",
    options: [
      {
        label: "Começaria hoje",
        insight: "Essa vontade de começar já é meio caminho andado.",
      },
      {
        label: "Começaria se fosse prático",
        insight: "Praticidade é essencial para você, e o plano foi feito exatamente assim.",
      },
      {
        label: "Quero ver o plano antes de decidir",
        insight: "Ótimo: no final você vê o que recebe antes de decidir.",
      },
      {
        label: "Já tentei de tudo e tenho receio",
        insight:
          "Receio é normal depois de tantas tentativas. O plano foi feito para ser sustentável.",
        scores: {
          sanfona: 2,
        },
      },
    ],
  },
];

export const THEME_ORDER: ThemeId[] = [
  "inchaco",
  "fome-noturna",
  "sanfona",
  "fase-vida",
  "sono",
  "movimento",
  "doce",
];

export const THEME_PROFILES: Record<ThemeId, ThemeProfile> = {
  inchaco: {
    profile: "Corpo que retém líquido",
    focus: "Desinchar a barriga",
    description:
      "Sódio em excesso, pouca água ao longo do dia e alimentos ultraprocessados costumam deixar o corpo retendo líquido. No protocolo você aprende trocas simples para sentir a diferença nos primeiros dias.",
    desire: "Imagine a barriga mais leve e a roupa entrando sem aperto já nos primeiros dias.",
  },
  "fome-noturna": {
    profile: "Fome que aparece à noite",
    focus: "Jantar que sacia de verdade",
    description:
      "A fome da noite costuma começar em um almoço leve demais ou em um jantar sem proteína e fibras. Você recebe ideias de jantar prontas e um plano para o momento da vontade.",
    desire: "Imagine jantar sem aquela fome que não passa e chegar à noite com tranquilidade.",
  },
  sanfona: {
    profile: "Ciclo de dietas e efeito sanfona",
    focus: "Sair do ciclo de dietas",
    description:
      "Dietas muito restritivas funcionam por pouco tempo, e depois o corpo reage. Você precisa de um plano que dê para sustentar, sem passar fome e sem contar tudo.",
    desire: "Imagine comer com tranquilidade, sem contar tudo e sem o ciclo de dieta e recaída.",
  },
  "fase-vida": {
    profile: "Corpo em transição",
    focus: "Alimentação para a sua fase",
    description:
      "Depois dos 40 e na menopausa, as necessidades de proteína, fibras e ritmo mudam. O protocolo traz ajustes específicos para a sua fase da vida.",
    desire: "Imagine um corpo que responde ao que a sua fase da vida pede, sem sofrimento.",
  },
  sono: {
    profile: "Noites mal dormidas",
    focus: "Rotina que ajuda o sono",
    description:
      "Noites mal dormidas aumentam a fome, a vontade de doce e a retenção. Pequenos ajustes na alimentação do fim do dia ajudam a descansar melhor.",
    desire: "Imagine acordar descansada e com menos vontade de doce ao longo do dia.",
  },
  movimento: {
    profile: "Rotina pouco ativa",
    focus: "Movimento leve em casa",
    description:
      "Você não precisa de academia. Pequenos movimentos diários, sem impacto e sem equipamento, fazem diferença no inchaço e na disposição.",
    desire: "Imagine se mexer todos os dias, sem academia, e sentir mais disposição.",
  },
  doce: {
    profile: "Vontade de doce no fim do dia",
    focus: "Controlar a vontade de doce",
    description:
      "Quando a vontade de doce chega com força, costuma ser sinal de refeições pouco saciantes. O protocolo traz estratégias práticas e substituições que não deixam você com fome.",
    desire: "Imagine o fim do dia sem a vontade de doce tirando você do plano.",
  },
};

export const OFFER_ITEMS: string[] = [
  "Cardápio refeição a refeição para 7 dias",
  "Lista de compras prática para a semana",
  "Trocas inteligentes para fome noturna, vontade de doce e retenção",
  "Ajustes por fase da vida: 20 a 35 anos, pós-parto, 40+ e menopausa 50+",
  "Bônus: movimento leve em casa, sem academia, sem impacto e sem equipamento",
  "E-book premium em PDF, enviado logo após a compra",
];

import {
  BLOAT_LEVELS,
  FOCUSES,
  FOCUS_ORDER,
  GOAL_QUESTION,
  QUESTIONS,
  type BloatLevel,
  type Focus,
  type FocusId,
} from "@/data/quiz";
import type { WhatsappSummary } from "@/lib/site";

/** Índice da opção escolhida para cada pergunta, pela id da pergunta. */
export type Answers = Record<string, number>;

export interface FocusResult extends Focus {
  id: FocusId;
  /** 3 = as duas condições da regra, 2 = só o sinal principal, 1 = só o hábito, 0 = nenhuma. */
  strength: number;
}

/** Uma resposta dada, com a análise dela e quanto ela pede atenção. */
export interface AnswerReview {
  id: string;
  number: number;
  prompt: string;
  answer: string;
  insight: string;
  points: number;
  neutral: boolean;
}

export interface Diagnosis {
  /** Resposta à pergunta final de objetivo. */
  goal: string | undefined;
  /** Frase que cita idade, fase, onde incha, momento do inchaço e maior dificuldade. */
  summary: string | undefined;
  /** Todas as respostas, na ordem das perguntas. */
  review: AnswerReview[];
  /** Até 3 respostas de hábito que não pedem atenção. */
  strengths: AnswerReview[];
  /** Até 3 respostas de hábito que mais pedem atenção. */
  considerations: AnswerReview[];
  /** Nível de inchaço, pela soma de atenção das respostas de hábito. */
  level: BloatLevel;
  /** Sempre 3 focos. */
  focuses: FocusResult[];
  /** Verdadeiro quando há condição de saúde ou remédio contínuo. */
  healthNotice: boolean;
  whatsapp: WhatsappSummary;
}

type Rule = (answers: Answers) => [signal: boolean, habit: boolean];

const is = (answers: Answers, id: string, ...indexes: number[]) => {
  const chosen = answers[id];
  return chosen !== undefined && indexes.includes(chosen);
};

/** Cada foco tem um sinal principal e um hábito que o reforça. */
const RULES: Record<FocusId, Rule> = {
  // Inchaço no fim do dia ou nas pernas, com pouca água ou muito sal e comida pronta.
  retencao: (a) => [is(a, "momento", 2) || is(a, "onde", 1), is(a, "agua", 0) || is(a, "sal", 2, 3)],
  // Barriga estufada depois das refeições, com intestino preso ou irregular.
  intestino: (a) => [is(a, "momento", 1) || is(a, "estufada", 2, 3), is(a, "intestino", 1, 2, 3)],
  // Fome à noite ou doce, com sono ruim.
  noite: (a) => [is(a, "dificuldade", 0) || is(a, "doce", 2, 3), is(a, "sono", 2, 3)],
  // Menopausa ou ciclo irregular, com cansaço ao acordar.
  fase: (a) => [is(a, "fase", 1, 2), is(a, "cansaco", 2, 3)],
  // Pouco movimento, com falta de constância.
  rotina: (a) => [is(a, "movimento", 0, 1), is(a, "dificuldade", 1)],
};

export function pickFocuses(answers: Answers): FocusResult[] {
  return FOCUS_ORDER.map((id) => {
    const [signal, habit] = RULES[id](answers);
    return { id, ...FOCUSES[id], strength: (signal ? 2 : 0) + (habit ? 1 : 0) };
  })
    .sort(
      (a, b) => b.strength - a.strength || FOCUS_ORDER.indexOf(a.id) - FOCUS_ORDER.indexOf(b.id),
    )
    .slice(0, 3);
}

export function reviewAnswers(answers: Answers): AnswerReview[] {
  const review: AnswerReview[] = [];
  QUESTIONS.forEach((question, index) => {
    const chosen = answers[question.id];
    if (chosen === undefined) return;
    const option = question.options[chosen];
    if (!option) return;
    review.push({
      id: question.id,
      number: index + 1,
      prompt: question.prompt,
      answer: option.label,
      insight: option.insight,
      points: option.attention ?? 0,
      neutral: question.neutral ?? false,
    });
  });
  return review;
}

/** Menos de 1/3 dos pontos possíveis = Leve, menos de 2/3 = Moderado, o resto = Alto. */
export function bloatLevel(answers: Answers): BloatLevel {
  const max = QUESTIONS.reduce(
    (sum, question) => sum + Math.max(0, ...question.options.map((option) => option.attention ?? 0)),
    0,
  );
  const points = reviewAnswers(answers).reduce((sum, item) => sum + item.points, 0);
  const ratio = max === 0 ? 0 : points / max;
  return BLOAT_LEVELS[ratio < 1 / 3 ? 0 : ratio < 2 / 3 ? 1 : 2];
}

function chosenOption(answers: Answers, id: string) {
  const chosen = answers[id];
  if (chosen === undefined) return undefined;
  return QUESTIONS.find((question) => question.id === id)?.options[chosen];
}

function buildSummary(answers: Answers): string | undefined {
  const part = (id: string) => chosenOption(answers, id)?.summary;
  const idade = part("idade");
  const fase = part("fase");
  const onde = part("onde");
  const momento = part("momento");
  const dificuldade = part("dificuldade");
  if (!idade || !fase || !onde || !momento || !dificuldade) return undefined;
  return `Você tem ${idade}, ${fase} e sente o inchaço mais ${onde}, principalmente ${momento}. Hoje a sua maior dificuldade é ${dificuldade}.`;
}

export function buildDiagnosis(answers: Answers): Diagnosis {
  const review = reviewAnswers(answers);
  const habits = review.filter((item) => !item.neutral);
  const focuses = pickFocuses(answers);
  const label = (id: string) => chosenOption(answers, id)?.label;
  const goalIndex = answers[GOAL_QUESTION.id];

  return {
    goal: goalIndex === undefined ? undefined : GOAL_QUESTION.options[goalIndex]?.label,
    summary: buildSummary(answers),
    review,
    strengths: habits.filter((item) => item.points === 0).slice(0, 3),
    considerations: habits
      .filter((item) => item.points > 0)
      .sort((a, b) => b.points - a.points || a.number - b.number)
      .slice(0, 3),
    level: bloatLevel(answers),
    focuses,
    healthNotice: is(answers, "saude", 1, 2, 3),
    whatsapp: {
      nivel: bloatLevel(answers).label,
      idade: label("idade"),
      fase: label("fase"),
      onde: label("onde"),
      momento: label("momento"),
      dificuldade: label("dificuldade"),
      sono: label("sono"),
      fomeNoite: label("doce"),
      compromisso: label("compromisso"),
      focos: focuses.map((focus) => focus.title),
    },
  };
}

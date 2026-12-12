import {
  QUESTIONS,
  THEME_ORDER,
  THEME_PROFILES,
  type ThemeId,
  type ThemeProfile,
} from "@/data/quiz";

const GOAL_QUESTION_ID = "motivacao";

/** Índice da opção escolhida para cada pergunta, pela id da pergunta. */
export type Answers = Record<string, number>;

export interface ThemeResult extends ThemeProfile {
  theme: ThemeId;
  points: number;
  percent: number;
}

/** Uma resposta dada, com a análise dela e quantos pontos de atenção ela soma. */
export interface AnswerReview {
  id: string;
  number: number;
  prompt: string;
  answer: string;
  insight: string;
  points: number;
}

export interface Diagnosis {
  hasSignal: boolean;
  /** Resposta à pergunta "O que mais te move a começar agora?". */
  goal: string | undefined;
  /** Todas as respostas, na ordem das perguntas. */
  review: AnswerReview[];
  /** Até 3 respostas que não somam pontos de atenção. */
  strengths: AnswerReview[];
  /** Até 3 respostas que mais somam pontos de atenção. */
  considerations: AnswerReview[];
  profile: string;
  desire: string;
  focuses: ThemeResult[];
  ranking: ThemeResult[];
}

export function rankThemes(answers: Answers): ThemeResult[] {
  const totals = new Map<ThemeId, number>(THEME_ORDER.map((theme) => [theme, 0]));

  for (const question of QUESTIONS) {
    const chosen = answers[question.id];
    if (chosen === undefined) continue;
    const scores = question.options[chosen]?.scores;
    if (!scores) continue;
    for (const theme of THEME_ORDER) {
      const points = scores[theme];
      if (points) totals.set(theme, (totals.get(theme) ?? 0) + points);
    }
  }

  const max = Math.max(...THEME_ORDER.map((theme) => totals.get(theme) ?? 0));

  return [...THEME_ORDER]
    .sort(
      (a, b) =>
        (totals.get(b) ?? 0) - (totals.get(a) ?? 0) ||
        THEME_ORDER.indexOf(a) - THEME_ORDER.indexOf(b),
    )
    .map((theme) => {
      const points = totals.get(theme) ?? 0;
      return {
        theme,
        ...THEME_PROFILES[theme],
        points,
        percent: max > 0 ? Math.round((points / max) * 100) : 0,
      };
    });
}

export function reviewAnswers(answers: Answers): AnswerReview[] {
  const review: AnswerReview[] = [];
  QUESTIONS.forEach((question, index) => {
    const chosen = answers[question.id];
    if (chosen === undefined) return;
    const option = question.options[chosen];
    if (!option) return;
    const points = Object.values(option.scores ?? {}).reduce((sum, value) => sum + value, 0);
    review.push({
      id: question.id,
      number: index + 1,
      prompt: question.prompt,
      answer: option.label,
      insight: option.insight,
      points,
    });
  });
  return review;
}

export function buildDiagnosis(answers: Answers): Diagnosis {
  const ranking = rankThemes(answers);
  const top = ranking[0];
  const hasSignal = !!top && top.points > 0;
  const review = reviewAnswers(answers);

  return {
    hasSignal,
    goal: review.find((item) => item.id === GOAL_QUESTION_ID)?.answer,
    review,
    strengths: review.filter((item) => item.points === 0).slice(0, 3),
    considerations: review
      .filter((item) => item.points > 0)
      .sort((a, b) => b.points - a.points || a.number - b.number)
      .slice(0, 3),
    profile: hasSignal && top ? top.profile : "Perfil em formação",
    desire:
      hasSignal && top
        ? top.desire
        : "Responda ao diagnóstico para ver como o seu corpo responde ao plano.",
    focuses: ranking.slice(0, 3),
    ranking,
  };
}

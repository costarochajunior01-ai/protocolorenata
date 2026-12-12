import {
  QUESTIONS,
  THEME_ORDER,
  THEME_PROFILES,
  type ThemeId,
  type ThemeProfile,
} from "@/data/quiz";

/** Índice da opção escolhida para cada pergunta, pela id da pergunta. */
export type Answers = Record<string, number>;

export interface ThemeResult extends ThemeProfile {
  theme: ThemeId;
  points: number;
  percent: number;
}

export interface Diagnosis {
  hasSignal: boolean;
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

export function buildDiagnosis(answers: Answers): Diagnosis {
  const ranking = rankThemes(answers);
  const top = ranking[0];
  const hasSignal = !!top && top.points > 0;

  return {
    hasSignal,
    profile: hasSignal && top ? top.profile : "Perfil em formação",
    desire:
      hasSignal && top
        ? top.desire
        : "Responda ao diagnóstico para ver como o seu corpo responde ao plano.",
    focuses: ranking.slice(0, 3),
    ranking,
  };
}

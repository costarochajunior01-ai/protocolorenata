import { describe, expect, it } from "vitest";

import { QUESTIONS } from "@/data/quiz";
import { buildDiagnosis, type Answers } from "@/lib/diagnosis";

const answerAll = (index: number): Answers =>
  Object.fromEntries(QUESTIONS.map((question) => [question.id, index]));

describe("diagnóstico", () => {
  it("sem respostas não aponta perfil", () => {
    const diagnosis = buildDiagnosis({});
    expect(diagnosis.hasSignal).toBe(false);
    expect(diagnosis.profile).toBe("Perfil em formação");
  });

  it("inchaço diário e pouca água apontam para retenção de líquido", () => {
    const diagnosis = buildDiagnosis({ acumulo: 0, inchaco: 3, agua: 0, industrializados: 2 });
    expect(diagnosis.profile).toBe("Corpo que retém líquido");
    expect(diagnosis.focuses[0]?.percent).toBe(100);
    expect(diagnosis.focuses).toHaveLength(3);
  });

  it("histórico de várias dietas aponta para efeito sanfona", () => {
    const diagnosis = buildDiagnosis({ dietas: 2, dificuldade: 3, compromisso: 3 });
    expect(diagnosis.profile).toBe("Ciclo de dietas e efeito sanfona");
  });

  it("empate é decidido pela ordem dos temas", () => {
    // sono: 3 pontos em "sono"; desejo: 3 pontos em "doce" -> "sono" vem antes.
    const diagnosis = buildDiagnosis({ sono: 3, desejo: 0 });
    expect(diagnosis.focuses[0]?.theme).toBe("sono");
    expect(answerAll(0)).toBeTypeOf("object");
  });
});

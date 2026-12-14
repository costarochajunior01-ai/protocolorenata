import { describe, expect, it } from "vitest";

import { GOAL_QUESTION, HEALTH_NOTICE, QUESTIONS } from "@/data/quiz";
import { bloatLevel, buildDiagnosis, pickFocuses } from "@/lib/diagnosis";

const ids = (answers: Record<string, number>) => pickFocuses(answers).map((focus) => focus.id);

describe("diagnóstico", () => {
  it("o quiz tem 18 perguntas e a de objetivo fica fora delas", () => {
    expect(QUESTIONS).toHaveLength(18);
    expect(QUESTIONS.map((question) => question.id)).not.toContain(GOAL_QUESTION.id);
  });

  it("sempre escolhe exatamente 3 focos", () => {
    expect(pickFocuses({})).toHaveLength(3);
    expect(pickFocuses({ momento: 2, agua: 0, estufada: 3, intestino: 1, doce: 3, sono: 3, fase: 2, cansaco: 3, movimento: 0, dificuldade: 1 })).toHaveLength(3);
  });

  it("inchaço no fim do dia com pouca água vira Retenção, líquidos e sal", () => {
    expect(pickFocuses({ momento: 2, agua: 0 })[0]?.title).toBe("Retenção, líquidos e sal");
  });

  it("inchaço nas pernas com muita comida pronta vira Retenção, líquidos e sal", () => {
    expect(ids({ onde: 1, sal: 3 })[0]).toBe("retencao");
  });

  it("barriga estufada após refeições com intestino preso vira Intestino e digestão", () => {
    expect(pickFocuses({ momento: 1, intestino: 1 })[0]?.title).toBe("Intestino e digestão");
  });

  it("fome à noite com sono ruim vira Noite, sono e belisco", () => {
    expect(pickFocuses({ dificuldade: 0, sono: 3 })[0]?.title).toBe("Noite, sono e belisco");
    expect(ids({ doce: 2, sono: 2 })[0]).toBe("noite");
  });

  it("menopausa ou ciclo irregular com cansaço ao acordar vira Fase da vida e disposição", () => {
    expect(pickFocuses({ fase: 2, cansaco: 2 })[0]?.title).toBe("Fase da vida e disposição");
    expect(ids({ fase: 1, cansaco: 3 })[0]).toBe("fase");
  });

  it("pouco movimento com falta de constância vira Rotina simples e movimento leve", () => {
    expect(pickFocuses({ movimento: 0, dificuldade: 1 })[0]?.title).toBe(
      "Rotina simples e movimento leve",
    );
  });

  it("regra completa vem antes de regra pela metade", () => {
    // retenção só com o sinal principal; fase com as duas condições.
    expect(ids({ momento: 2, agua: 3, sal: 0, fase: 2, cansaco: 3 }).slice(0, 2)).toEqual([
      "fase",
      "retencao",
    ]);
  });

  it("mostra o aviso médico só com condição de saúde ou remédio contínuo", () => {
    expect(buildDiagnosis({ saude: 0 }).healthNotice).toBe(false);
    expect(buildDiagnosis({ saude: 1 }).healthNotice).toBe(true);
    expect(buildDiagnosis({ saude: 3 }).healthNotice).toBe(true);
    expect(HEALTH_NOTICE).toContain("não substitui acompanhamento médico");
  });

  it("o resumo cita idade, fase, onde incha, momento e maior dificuldade", () => {
    const diagnosis = buildDiagnosis({ idade: 2, fase: 2, onde: 0, momento: 2, dificuldade: 0 });
    expect(diagnosis.summary).toBe(
      "Você tem entre 50 e 59 anos, já entrou na menopausa e sente o inchaço mais na barriga, principalmente no fim do dia. Hoje a sua maior dificuldade é a fome à noite.",
    );
  });

  it("relatório separa pontos fortes e pontos para considerar, sem as perguntas de contexto", () => {
    const diagnosis = buildDiagnosis({ idade: 0, agua: 3, sono: 3, objetivo: 2 });
    expect(diagnosis.review.map((item) => item.id)).toEqual(["idade", "agua", "sono"]);
    expect(diagnosis.strengths.map((item) => item.id)).toEqual(["agua"]);
    expect(diagnosis.considerations.map((item) => item.id)).toEqual(["sono"]);
    expect(diagnosis.goal).toBe("Ter mais disposição");
  });

  it("o nível de inchaço vai de Leve a Alto conforme as respostas", () => {
    expect(bloatLevel({}).label).toBe("Leve");
    expect(bloatLevel({ roupas: 3, estufada: 3, agua: 0, sal: 3, doce: 3 }).label).toBe("Moderado");
    expect(
      bloatLevel({ roupas: 3, estufada: 3, agua: 0, sal: 3, doce: 3, intestino: 1, movimento: 0, sono: 3, cansaco: 3, foto: 3 }).label,
    ).toBe("Alto");
    expect(buildDiagnosis({ estufada: 3 }).whatsapp.nivel).toBe("Leve");
  });

  it("monta os dados da mensagem do WhatsApp com as respostas e os 3 focos", () => {
    const diagnosis = buildDiagnosis({ idade: 1, doce: 2, compromisso: 0 });
    expect(diagnosis.whatsapp.idade).toBe("40 a 49");
    expect(diagnosis.whatsapp.fomeNoite).toBe("Quase toda noite");
    expect(diagnosis.whatsapp.compromisso).toBe("Sim, consigo");
    expect(diagnosis.whatsapp.sono).toBeUndefined();
    expect(diagnosis.whatsapp.focos).toHaveLength(3);
  });
});

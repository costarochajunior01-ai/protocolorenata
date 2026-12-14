import { describe, expect, it } from "vitest";

import { WHATSAPP_NUMBER, whatsappDiagnosisUrl, type WhatsappSummary } from "@/lib/site";

const full: WhatsappSummary = {
  nivel: "Alto",
  idade: "50 a 59",
  fase: "Já entrei na menopausa",
  onde: "Barriga",
  momento: "No fim do dia",
  dificuldade: "Fome à noite",
  sono: "Acordo algumas vezes",
  fomeNoite: "Quase toda noite",
  compromisso: "Sim, consigo",
  focos: ["Retenção, líquidos e sal", "Noite, sono e belisco", "Fase da vida e disposição"],
};

describe("mensagem do WhatsApp", () => {
  it("abre o WhatsApp da Renata com as respostas e os 3 focos", () => {
    const url = new URL(whatsappDiagnosisUrl(full));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    expect(url.searchParams.get("text")).toBe(
      [
        "Oi, Renata! Acabei de fazer meu diagnóstico no site.",
        "Nível de inchaço: Alto",
        "Idade: 50 a 59",
        "Fase: Já entrei na menopausa",
        "Onde mais incha: Barriga",
        "Momento do inchaço: No fim do dia",
        "Maior dificuldade: Fome à noite",
        "Sono: Acordo algumas vezes",
        "Fome à noite: Quase toda noite",
        "Compromisso de 15 min por dia: Sim, consigo",
        "Meus 3 focos: Retenção, líquidos e sal, Noite, sono e belisco e Fase da vida e disposição",
        "Quero meu plano do Protocolo Seca Barriga 50+.",
      ].join("\n"),
    );
  });

  it("omite a linha sem resposta", () => {
    const text =
      new URL(whatsappDiagnosisUrl({ ...full, sono: undefined })).searchParams.get("text") ?? "";
    expect(text).not.toContain("Sono:");
    expect(text).not.toContain("Nome:");
    expect(text).toContain("Idade: 50 a 59");
  });
});

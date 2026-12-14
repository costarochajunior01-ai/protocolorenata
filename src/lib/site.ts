export const EXPERT_NAME = "Renata Almeida";
export const EXPERT_ROLE = "Especialista em emagrecimento feminino para mulheres 50+";
export const PRODUCT_NAME = "Protocolo Seca Barriga 50+";

// O link de checkout ainda é de exemplo: trocar pelo real.
export const CHECKOUT_URL = "https://seu-checkout.com/protocolo-desincha-7-dias";
export const WHATSAPP_NUMBER = "557791725466";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappLink(
  `Oi Renata, quero saber mais sobre o ${PRODUCT_NAME}`,
);

/** Respostas que vão na mensagem do WhatsApp. Linha sem resposta fica de fora. */
export interface WhatsappSummary {
  nome?: string | undefined;
  nivel?: string | undefined;
  idade: string | undefined;
  fase: string | undefined;
  onde: string | undefined;
  momento: string | undefined;
  dificuldade: string | undefined;
  sono: string | undefined;
  fomeNoite: string | undefined;
  compromisso: string | undefined;
  focos: string[];
}

const listFocuses = (focos: string[]) =>
  focos.length > 1 ? `${focos.slice(0, -1).join(", ")} e ${focos[focos.length - 1] ?? ""}` : (focos[0] ?? "");

export function whatsappDiagnosisMessage(summary: WhatsappSummary) {
  const lines: [string, string | undefined][] = [
    ["Nome", summary.nome],
    ["Nível de inchaço", summary.nivel],
    ["Idade", summary.idade],
    ["Fase", summary.fase],
    ["Onde mais incha", summary.onde],
    ["Momento do inchaço", summary.momento],
    ["Maior dificuldade", summary.dificuldade],
    ["Sono", summary.sono],
    ["Fome à noite", summary.fomeNoite],
    ["Compromisso de 15 min por dia", summary.compromisso],
    [`Meus ${summary.focos.length} focos`, listFocuses(summary.focos) || undefined],
  ];
  return [
    "Oi, Renata! Acabei de fazer meu diagnóstico no site.",
    ...lines.filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`),
    `Quero meu plano do ${PRODUCT_NAME}.`,
  ].join("\n");
}

/** Link do botão principal do relatório, já com as respostas na mensagem. */
export function whatsappDiagnosisUrl(summary: WhatsappSummary) {
  return whatsappLink(whatsappDiagnosisMessage(summary));
}

export const PRICE_FROM = "R$ 47,90";
export const PRICE_NOW = "R$ 27,90";

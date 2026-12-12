export const EXPERT_NAME = "Renata Almeida";
export const EXPERT_ROLE = "Especialista em emagrecimento feminino para mulheres 50+";
export const PRODUCT_NAME = "Protocolo Desincha 7 Dias";

// Links e número de exemplo vindos do site original: trocar pelos reais.
export const CHECKOUT_URL = "https://seu-checkout.com/protocolo-desincha-7-dias";
export const WHATSAPP_NUMBER = "5511999999999";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const WHATSAPP_URL = whatsappLink(
  `Oi Renata, quero saber mais sobre o ${PRODUCT_NAME}`,
);

/** Link que a aprovada no teste usa para pedir o plano, já com o perfil dela na mensagem. */
export function whatsappPlanUrl(profile: string) {
  return whatsappLink(
    `Oi Renata! Fiz o teste e estou apta ao método. Meu perfil é "${profile}". Quero receber o meu plano personalizado.`,
  );
}

export const PRICE_FROM = "R$ 47,90";
export const PRICE_NOW = "R$ 27,90";

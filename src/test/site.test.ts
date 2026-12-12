import { describe, expect, it } from "vitest";

import { WHATSAPP_NUMBER, whatsappPlanUrl } from "@/lib/site";

describe("plano no WhatsApp", () => {
  it("abre o WhatsApp da Renata com o perfil da aprovada na mensagem", () => {
    const url = new URL(whatsappPlanUrl("Corpo que retém líquido"));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${WHATSAPP_NUMBER}`);
    const text = url.searchParams.get("text") ?? "";
    expect(text).toContain("Corpo que retém líquido");
    expect(text).toContain("plano personalizado");
  });
});

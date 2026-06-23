export interface BrandKit {
  orgId: string;
  nome_igreja: string;
  tom_de_voz: string;
  publico: string;
  hashtags_padrao: string[];
  paleta: string;
  idioma: string;
}

// Mock de banco de dados para a Fase 2 antes do Supabase Auth
export async function getBrandKit(orgId: string): Promise<BrandKit> {
  // Simulando um delay de banco
  await new Promise((resolve) => setTimeout(resolve, 200));

  // Retorna um Brand Kit padrão (Igreja Bethaville, como no design original)
  return {
    orgId,
    nome_igreja: "Igreja Presbiteriana Bethaville",
    tom_de_voz: "Acolhedor, teologicamente profundo mas acessível, pastoral e encorajador.",
    publico: "Famílias, jovens adultos e pessoas buscando entendimento bíblico claro.",
    hashtags_padrao: ["#IPBethaville", "#IgrejaPresbiteriana", "#DevocionalDiário", "#PalavraDeDeus"],
    paleta: "Roxo, dourado, tons escuros e elegantes (Sacred Light)",
    idioma: "Português do Brasil",
  };
}

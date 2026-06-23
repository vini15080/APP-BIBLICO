import { z } from 'zod';

export const LegendaIGSchema = z.object({
  gancho: z.string().describe("Primeira linha atraente que faz a pessoa parar de rolar o feed."),
  corpo: z.string().describe("2 a 4 parágrafos curtos desenvolvendo o tema, no tom de voz da igreja."),
  cta: z.string().describe("Chamada para ação clara (ex: comente, salve, compartilhe, link na bio)."),
  hashtags: z.array(z.string()).describe("Lista de hashtags relevantes, incluindo as padrões da igreja."),
  requer_revisao: z.literal(true),
});

export const CarrosselSlideSchema = z.object({
  ordem: z.number().describe("Ordem do slide (1, 2, 3...)"),
  titulo: z.string().describe("Título curto ou frase de impacto para a imagem do slide."),
  corpo: z.string().describe("1 ou 2 frases curtas desenvolvendo o ponto do slide."),
});

export const CarrosselSchema = z.object({
  titulo_carrossel: z.string().describe("Título geral do carrossel."),
  slides: z.array(CarrosselSlideSchema).describe("Lista com exatos 5 slides (Capa, desenvolvimento e fechamento/CTA)."),
  legenda_post: z.string().describe("Legenda concisa para acompanhar o carrossel no Instagram."),
  hashtags: z.array(z.string()),
  requer_revisao: z.literal(true),
});

export const IdeiaEstrategicaSchema = z.object({
  ideia: z.string().describe("Nome curto da campanha ou direcionamento semanal."),
  objetivo: z.string().describe("Objetivo do conteúdo na semana."),
  pilar: z.enum(['benefício', 'comunidade', 'convite']),
  pecas_sugeridas: z.array(z.object({
    dia: z.string().describe("Dia sugerido (Ex: Seg, Qua, Sex)"),
    formato: z.enum(['reels', 'carrossel', 'story', 'post']),
    resumo: z.string().describe("Ideia central do post em uma frase."),
  })),
  requer_revisao: z.literal(true),
});

export const SlideCardSchema = z.object({
  prompt_imagem: z.string().describe("Prompt em inglês detalhado para Midjourney/DALL-E gerar uma imagem de fundo, com base na paleta da igreja. Sem textos e sem logos."),
  titulo: z.string().describe("Frase de impacto principal."),
  corpo: z.string().describe("Texto complementar muito curto (opcional, pode ser vazio)."),
  alt: z.string().describe("Texto alternativo descritivo para acessibilidade da imagem gerada."),
  formato: z.literal('1:1'),
  requer_revisao: z.literal(true),
});

export const DevocionalSchema = z.object({
  titulo: z.string().describe("Título encorajador."),
  versiculo_referencia: z.string().describe("Referência bíblica principal (Ex: Salmos 23:1). Não invente referências."),
  texto: z.string().describe("Texto devocional inspirador de 3 a 5 frases."),
  oracao: z.string().describe("Uma oração curta de 1 ou 2 frases."),
  requer_revisao: z.literal(true),
  aviso_teologico: z.string().nullable().describe("Aviso para o revisor se o devocional tocar em temas teológicos sensíveis, caso contrário retorne null."),
});

export const BannerPregadorSchema = z.object({
  tema: z.string().describe("Título do sermão ou tema."),
  pregador: z.string().describe("Nome do pregador (pode ser inferido do sermão ou usar um placeholder 'A Definir' se não fornecido)."),
  data: z.string().describe("Data do culto sugerida (ex: 'Domingo, 19h' ou 'A Definir')."),
  horario: z.string().describe("Horário sugerido."),
  tipo_culto: z.string().describe("Tipo de culto (ex: 'Culto da Família', 'Culto de Jovens')."),
  prompt_imagem: z.string().describe("Prompt em inglês para gerar fundo abstrato/sacro para o banner do pregador."),
  requer_revisao: z.literal(true),
});

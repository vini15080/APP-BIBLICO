// ============================================================
// Mock Data — outputs do Estúdio (sem chamar IA de verdade)
// Segue os contratos JSON do ai-content-engine/SKILL.md
// ============================================================

import type {
  LegendaIG,
  Carrossel,
  IdeiaEstrategica,
  SlideCard,
  Devocional,
  BannerPregador,
} from './types';

export const MOCK_BANNER: BannerPregador = {
  tema: 'O Espírito Santo não é uma força, mas uma pessoa',
  pregador: 'Pr. Rafael Zacharias',
  data: '29 JUN',
  horario: '19H00',
  tipo_culto: 'Culto de Domingo',
  prompt_imagem:
    'Cartaz de conferência cristã, estilo editorial moderno, fundo escuro #0a0a0c, gradiente roxo e dourado sacro, luz dramática vinda de cima (luz do alto), espaço para foto do pregador à direita, título em destaque à esquerda, tipografia serifada elegante, sem logos de terceiros',
  requer_revisao: true,
};

export const MOCK_LEGENDA: LegendaIG = {
  gancho: 'Você já parou pra pensar quem é o Espírito Santo?',
  corpo:
    'Ele não é uma força distante — é uma pessoa que caminha com você todos os dias.\n\nTem intelecto, emoção e vontade. Conhece o seu nome. Intercede por você quando as palavras faltam.\n\nNeste domingo vamos mergulhar nisso juntos. Traga quem você ama — vai ser especial.',
  cta: 'Domingo · 19h · Igreja Bethaville. Compartilhe com alguém que precisa ouvir isso hoje.',
  hashtags: ['#EspíritoSanto', '#VidaCristã', '#IgrejaBethaville', '#Domingo', '#FéQueMove'],
  requer_revisao: true,
};

export const MOCK_CARROSSEL: Carrossel = {
  titulo_carrossel: 'Quem é o Espírito Santo? 5 verdades que mudam tudo',
  slides: [
    { ordem: 1, titulo: 'Capa', corpo: 'Quem é o Espírito Santo? 5 verdades que mudam tudo →' },
    { ordem: 2, titulo: 'Ele é uma pessoa', corpo: 'Tem intelecto, emoção e vontade. Não uma força — um Consolador. (Jo 14:26)' },
    { ordem: 3, titulo: 'Ele ora por você', corpo: 'Quando as palavras faltam, Ele intercede com gemidos inexprimíveis. (Rm 8:26)' },
    { ordem: 4, titulo: 'Ele habita em você', corpo: 'Seu corpo é templo do Espírito Santo. Isso muda como você se trata. (1Co 6:19)' },
    { ordem: 5, titulo: 'Convite', corpo: 'Domingo · 19h · Igreja Bethaville. Venha descobrir mais.' },
  ],
  legenda_post: 'Salva esse carrossel pra relembrar durante a semana ✨ #EspíritoSanto #IgrejaBethaville',
  hashtags: ['#EspíritoSanto', '#Bíblia', '#IgrejaBethaville', '#FéCristã'],
  requer_revisao: true,
};

export const MOCK_SLIDE_CARD: SlideCard = {
  prompt_imagem:
    'Card tipográfico 1:1, fundo escuro com gradiente sutil roxo-profundo, texto centralizado em destaque, tipografia serifada elegante, sem imagens ou logos, paleta escura + detalhes dourados',
  titulo: '"Ele tem intelecto, emoção e vontade."',
  corpo: 'O Espírito Santo é uma pessoa — deslize para entender →',
  alt: '"Ele tem intelecto, emoção e vontade." O Espírito Santo é uma pessoa — deslize para entender →',
  formato: '1:1',
  requer_revisao: true,
};

export const MOCK_DEVOCIONAL: Devocional = {
  titulo: 'Pão diário — O Consolador que não te deixa',
  versiculo_referencia: 'João 14:26',
  texto:
    'O Consolador não te deixa sozinho. Hoje, convide a presença d\'Ele em cada decisão — no trabalho, no lar, no coração. Ele conhece o seu nome e intercede por você quando as palavras faltam.',
  oracao:
    'Senhor, obrigado pelo dom do Seu Espírito. Que eu O reconheça em cada momento deste dia. Amém.',
  requer_revisao: true,
  aviso_teologico: null,
};

export const MOCK_IDEIA_ESTRATEGICA: IdeiaEstrategica = {
  ideia: 'Semana do Espírito Santo',
  objetivo: 'Preparar a comunidade espiritualmente e gerar expectativa para o culto de domingo',
  pilar: 'benefício',
  pecas_sugeridas: [
    { dia: 'Seg', formato: 'post',     resumo: 'Versículo de abertura (Jo 14:26) + reflexão curta' },
    { dia: 'Ter', formato: 'story',    resumo: 'Enquete: "Você já sentiu a presença do Espírito?" + resultado na quarta' },
    { dia: 'Qua', formato: 'carrossel',resumo: '5 verdades sobre o Espírito Santo (usar o carrossel gerado)' },
    { dia: 'Qui', formato: 'reels',    resumo: 'Trecho do sermão anterior sobre o Parakletos (60s)' },
    { dia: 'Sex', formato: 'post',     resumo: 'Devocional do dia — pão diário' },
    { dia: 'Sáb', formato: 'story',    resumo: 'Lembrete do culto de amanhã + banner do pregador' },
    { dia: 'Dom', formato: 'post',     resumo: 'Banner do pregador + legenda completa — dia do culto' },
  ],
  requer_revisao: true,
};

// ---------- Export consolidado ----------
export const MOCK_OUTPUTS = {
  banner_pregador:   MOCK_BANNER,
  legenda_ig:        MOCK_LEGENDA,
  carrossel:         MOCK_CARROSSEL,
  slide_card:        MOCK_SLIDE_CARD,
  devocional:        MOCK_DEVOCIONAL,
  ideia_estrategica: MOCK_IDEIA_ESTRATEGICA,
} as const;

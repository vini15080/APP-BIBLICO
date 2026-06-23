// ============================================================
// Types — Estúdio de Conteúdo
// Espelha os contratos JSON do ai-content-engine e os enums do schema.sql
// ============================================================

export type InputType = 'tema' | 'versiculo' | 'sermao';

export type OutputType =
  | 'legenda_ig'
  | 'carrossel'
  | 'ideia_estrategica'
  | 'slide_card'
  | 'devocional'
  | 'banner_pregador';

// ---------- Contratos JSON (ai-content-engine) ----------

export interface LegendaIG {
  gancho: string;
  corpo: string;
  cta: string;
  hashtags: string[];
  requer_revisao: true;
}

export interface CarrosselSlide {
  ordem: number;
  titulo: string;
  corpo: string;
}

export interface Carrossel {
  titulo_carrossel: string;
  slides: CarrosselSlide[];
  legenda_post: string;
  hashtags: string[];
  requer_revisao: true;
}

export interface IdeiaEstrategica {
  ideia: string;
  objetivo: string;
  pilar: 'benefício' | 'comunidade' | 'convite';
  pecas_sugeridas: Array<{
    dia: string;
    formato: 'reels' | 'carrossel' | 'story' | 'post';
    resumo: string;
  }>;
  requer_revisao: true;
}

export interface SlideCard {
  prompt_imagem: string;
  titulo: string;
  corpo: string;
  alt: string;
  formato: '1:1';
  requer_revisao: true;
}

export interface Devocional {
  titulo: string;
  versiculo_referencia: string;
  texto: string;
  oracao: string;
  requer_revisao: true;
  aviso_teologico: string | null;
}

export interface BannerPregador {
  tema: string;
  pregador: string;
  data: string;
  horario: string;
  tipo_culto: string;
  prompt_imagem: string;
  requer_revisao: true;
}

export type AnyOutput =
  | LegendaIG
  | Carrossel
  | IdeiaEstrategica
  | SlideCard
  | Devocional
  | BannerPregador;

// ---------- Estado de geração ----------

export type GenStatus = 'idle' | 'loading' | 'done' | 'error';

export interface GenerationState {
  status: GenStatus;
  inputType: InputType;
  inputText: string;
  selectedOutputs: OutputType[];
  outputs: Partial<Record<OutputType, AnyOutput>>;
  error?: string;
}

// ---------- Configuração de output (para o Composer) ----------

export interface OutputConfig {
  type: OutputType;
  label: string;
  columns: 4 | 6 | 12; // grid columns span
}

export const OUTPUT_CONFIGS: OutputConfig[] = [
  { type: 'banner_pregador',   label: 'Banner do pregador',  columns: 6 },
  { type: 'legenda_ig',        label: 'Legenda IG',          columns: 4 },
  { type: 'carrossel',         label: 'Carrossel',           columns: 4 },
  { type: 'slide_card',        label: 'Card de slide',       columns: 4 },
  { type: 'devocional',        label: 'Devocional',          columns: 4 },
  { type: 'ideia_estrategica', label: 'Ideia estratégica',   columns: 6 },
];

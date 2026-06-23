import { NextResponse } from 'next/server';
import { generateObject } from 'ai';
import { getLanguageModel } from '@/lib/ai/provider';
import { getBrandKit } from '@/lib/brand-kit';
import * as schemas from '@/lib/schemas';
import type { InputType, OutputType } from '@/lib/types';

export const maxDuration = 60; // Permite até 60 segundos na Vercel para gerações longas

interface GenerateRequest {
  inputType: InputType;
  inputText: string;
  selectedOutputs: OutputType[];
  orgId?: string; // Opcional por enquanto, será obrigatório na fase de Auth
}

export async function POST(req: Request) {
  try {
    const body: GenerateRequest = await req.json();
    const { inputType, inputText, selectedOutputs, orgId = 'mock-org-123' } = body;

    if (!inputText || !selectedOutputs || selectedOutputs.length === 0) {
      return NextResponse.json({ error: 'Faltam parâmetros obrigatórios.' }, { status: 400 });
    }

    // 1. Busca o Brand Kit da Igreja
    const brandKit = await getBrandKit(orgId);

    const model = getLanguageModel();

    // Contexto base para todas as chamadas
    const baseContext = `
Você é a IA assistente da ${brandKit.nome_igreja}.
Tom de voz: ${brandKit.tom_de_voz}.
Público alvo: ${brandKit.publico}.
Hashtags padrão: ${brandKit.hashtags_padrao.join(' ')}.
Paleta visual: ${brandKit.paleta}.
Idioma: ${brandKit.idioma}.

O usuário forneceu um ${inputType}: "${inputText}".
Responda APENAS com JSON válido conforme o schema solicitado. Não use formatação markdown como \`\`\`json.
`;

    // 2. Mapeia cada output para uma Promise de generateObject
    const generationPromises = selectedOutputs.map(async (outputType) => {
      let schema;
      let specificInstruction = '';

      switch (outputType) {
        case 'legenda_ig':
          schema = schemas.LegendaIGSchema;
          specificInstruction = "Atue como um Social Media cristão criando uma legenda envolvente para o Instagram.";
          break;
        case 'carrossel':
          schema = schemas.CarrosselSchema;
          specificInstruction = "Atue como um designer e redator. Crie um carrossel educativo/inspirativo de 5 slides para o Instagram.";
          break;
        case 'ideia_estrategica':
          schema = schemas.IdeiaEstrategicaSchema;
          specificInstruction = "Atue como um estrategista de conteúdo. Planeje peças complementares para a semana baseadas nesse tema.";
          break;
        case 'slide_card':
          schema = schemas.SlideCardSchema;
          specificInstruction = "Crie uma frase de impacto (estilo tipográfico) para um card 1:1, ideal para o feed do Instagram.";
          break;
        case 'devocional':
          schema = schemas.DevocionalSchema;
          specificInstruction = "Atue como um pastor. Escreva um devocional curto, profundo e encorajador focado para ser compartilhado no WhatsApp.";
          break;
        case 'banner_pregador':
          schema = schemas.BannerPregadorSchema;
          specificInstruction = "Extraia as informações principais para compor o banner de divulgação de quem vai pregar.";
          break;
        default:
          throw new Error(`Output type não suportado: ${outputType}`);
      }

      try {
        const result = await generateObject({
          model,
          schema,
          system: baseContext + '\n\n' + specificInstruction,
          prompt: `Gere a peça do tipo "${outputType}" baseada na entrada: "${inputText}"`,
        });

        return { type: outputType, data: result.object };
      } catch (err: any) {
        console.error(`Erro ao gerar ${outputType}:`, err);
        return { type: outputType, error: true, message: err.message };
      }
    });

    // 3. Executa todas as gerações em paralelo
    const results = await Promise.all(generationPromises);

    // 4. Formata o retorno para o frontend
    const outputs: Record<string, any> = {};
    results.forEach((res) => {
      if (!res.error) {
        outputs[res.type] = res.data;
      }
    });

    return NextResponse.json({ outputs });

  } catch (error: any) {
    console.error('Erro geral no AI Engine:', error);
    return NextResponse.json({ error: error.message || 'Erro interno no servidor' }, { status: 500 });
  }
}

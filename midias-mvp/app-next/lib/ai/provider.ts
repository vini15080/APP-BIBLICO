import { createGoogleGenerativeAI } from '@ai-sdk/google';
// import { createOpenAI } from '@ai-sdk/openai';

/**
 * Retorna o modelo de linguagem configurado de acordo com as variáveis de ambiente.
 * Atualmente suporta 'gemini' (padrão) e pode ser facilmente estendido para 'openai'.
 */
export function getLanguageModel() {
  const provider = process.env.AI_PROVIDER || 'gemini';

  if (provider === 'gemini') {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Missing GOOGLE_GENERATIVE_AI_API_KEY environment variable.");
    }
    const google = createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY,
    });
    // gemini-1.5-pro é melhor para schemas complexos, mas flash é mais rápido. 
    // Usaremos flash por padrão para responsividade, ou pro se precisar de mais raciocínio.
    return google('gemini-1.5-flash');
  }

  /*
  if (provider === 'openai') {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("Missing OPENAI_API_KEY environment variable.");
    }
    const openai = createOpenAI({ apiKey: process.env.OPENAI_API_KEY });
    return openai('gpt-4o-mini');
  }
  */

  throw new Error(`Unsupported AI provider: ${provider}`);
}

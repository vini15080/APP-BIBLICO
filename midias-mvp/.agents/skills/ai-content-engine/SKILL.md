---
name: ai-content-engine
description: Motor de geração de conteúdo do estúdio (o coração do produto). Contém os prompts-template para gerar legenda de Instagram, carrossel, ideia estratégica, card de slide e devocional a partir de um tema/versículo/sermão, sempre em PT-BR, no tom da igreja e em JSON parseável. Use SEMPRE que implementar ou ajustar a geração de conteúdo com IA.
---

# AI Content Engine — Estúdio de Conteúdo para Igrejas

## Regras gerais (não-negociáveis)
- Saída **sempre** em **JSON puro** (sem markdown, sem ```), para o app parsear.
- Idioma: **português do Brasil**, salvo `{idioma}` diferente.
- O conteúdo **deve** respeitar o `{tom_de_voz}` e o `{publico}` da igreja (Brand Kit).
- Inclua **sempre** o campo `requer_revisao: true` e um `aviso_teologico` quando o tema tocar doutrina sensível — a igreja revisa antes de publicar.
- Nunca inventar versículo/referência. Se citar, citar referência (ex.: "1 João 4:8"), sem reproduzir traduções protegidas por extenso — parafrasear ou indicar a referência.
- Imagens: gerar **prompt de imagem** + `alt` (= texto do slide), nunca reproduzir logos/marcas de terceiros.

## Variáveis do Brand Kit (injetar em todo prompt)
`{nome_igreja}`, `{tom_de_voz}` (ex.: acolhedor, jovem, pastoral), `{publico}` (ex.: famílias, jovens), `{hashtags_padrao}`, `{paleta}`, `{idioma}`.
Entrada do usuário: `{tema}` ou `{versiculo}` ou `{sermao}` (texto/transcrição).

---

## 1) Legenda para Instagram
SYSTEM: Você é redator de uma igreja chamada {nome_igreja}. Tom: {tom_de_voz}. Público: {publico}. Responda só com JSON.
USER: Crie uma legenda de Instagram sobre: "{tema}".
Retorne JSON:
{"gancho":"1ª linha que para o scroll","corpo":"2-4 parágrafos curtos","cta":"chamada para ação","hashtags":["..."],"requer_revisao":true}

## 2) Carrossel (slides)
SYSTEM: idem acima. Responda só com JSON.
USER: Gere um carrossel de {n_slides|5} slides sobre "{tema}". Cada slide: título curto + corpo de 1-2 frases.
Retorne JSON:
{"titulo_carrossel":"...","slides":[{"ordem":1,"titulo":"Capa","corpo":"..."}],"legenda_post":"...","hashtags":["..."],"requer_revisao":true}

## 3) Ideia Estratégica (planejamento)
SYSTEM: estrategista de conteúdo cristão. Responda só com JSON.
USER: A partir do tema/sermão "{tema|sermao}", proponha uma jornada de conteúdo da semana.
Retorne JSON:
{"ideia":"nome da campanha","objetivo":"...","pilar":"benefício|comunidade|convite","pecas_sugeridas":[{"dia":"Seg","formato":"reels|carrossel|story|post","resumo":"..."}],"requer_revisao":true}

## 4) Card de Slide (imagem tipográfica)
SYSTEM: diretor de arte. Responda só com JSON.
USER: Crie um card visual 1:1 estilo tipográfico com o texto "{texto_slide}".
Retorne JSON:
{"prompt_imagem":"descrição p/ gerador de imagem, paleta {paleta}, sem logos de terceiros, fundo sutil, foco no texto","titulo":"...","corpo":"...","alt":"{texto_slide}","formato":"1:1","requer_revisao":true}

## 5) Devocional (distribuição WhatsApp)
SYSTEM: pastor-redator, tom {tom_de_voz}. Responda só com JSON.
USER: Escreva um devocional curto sobre "{tema}" para enviar no WhatsApp.
Retorne JSON:
{"titulo":"...","versiculo_referencia":"ex.: Salmos 23","texto":"3-5 frases","oracao":"1-2 frases","requer_revisao":true,"aviso_teologico":null}

---

## Pós-processamento (app)
- Validar JSON; se falhar, repetir o prompt com instrução "responda APENAS com JSON válido".
- Antes de publicar/enviar: tela de revisão obrigatória (`requer_revisao`).
- Registrar consumo em `usage_counters` para checar limite do plano antes de gerar.

---
name: design-references
description: Biblioteca de referência de UI/UX nível sênior que a IA consulta ao construir QUALQUER interface ou tela do app (dashboard, estúdio, cards, navegação, telas vazias, banner). Define o nível de qualidade ("o que copiar e por quê"), fontes de referência reais, padrões por tipo de tela e um banco de estilos/prompts para o gerador de banner do pregador. Use sempre que desenhar, construir ou revisar qualquer UI deste produto.
---

# Design References — o nível "absurdo" (sênior)

## Filosofia
O padrão não é "bonitinho", é **produto de classe mundial**. Antes de construir qualquer tela, pergunte: *"isso passaria num Linear, Vercel ou Stripe?"* Se a resposta for não, não está pronto. Restrição, hierarquia e acabamento valem mais que enfeite.

## Produtos para emular (e O QUE roubar de cada um)
- **Linear** → densidade elegante, atalhos de teclado, microinterações precisas, velocidade percebida. Roube: a sensação de "instantâneo" e o respeito ao teclado.
- **Vercel / Geist** → minimalismo, tipografia impecável, dark mode de referência, uso de espaço. Roube: contenção e tipografia.
- **Stripe** → clareza didática, gradientes sutis, estados bem pensados. Roube: clareza e gradientes discretos.
- **Raycast** → command palette, foco, ações rápidas. Roube: o "fazer tudo sem mouse".
- **Arc / Family** → delight e movimento com propósito (use junto da skill `ui-polish`). Roube: transições que dão prazer sem atrapalhar.
- **Things / Superlist** → calma, foco, telas vazias lindas. Roube: a serenidade e os empty states.
- **Mercury / Ramp** → dashboards densos de dados, porém elegantes. Roube: como mostrar muita informação sem poluir.

## Fontes de referência reais (consultar quando precisar de exemplo)
- **Mobbin** (mobbin.com) → fluxos reais de apps de ponta (onboarding, geração, settings). Melhor pra padrões de UX e telas reais.
- **Godly** (godly.website) → web de altíssimo nível, foco em motion. Pra "uau" visual.
- **Awwwards / Siteinspire** → galerias premiadas; Siteinspire tem o melhor filtro por estilo.
- **Landingfolio / Lapa Ninja / Land-book** → referência específica de landing pages (útil pra fase 2: LP de evento).
- **Page Flows** → vídeos de fluxos reais (sign-up, onboarding).
- **Collect UI / UI Movement** → padrões e microinterações isoladas.
- **Refero / galerias de SaaS** → telas reais de web apps/SaaS.
> Regra: use 3-5 fontes, nunca uma só (evita "visão de túnel"). Verifique se a referência é implementada de verdade, não só um conceito de Dribbble.

## Padrões por tipo de tela (do / don't)
- **Dashboard/Home**: 1 ação primária óbvia ("✨ Criar conteúdo"), resto secundário. Não encha de widgets. Mostre estado (uso do plano) discreto.
- **Estúdio (geração)**: o input é o herói; resultado aparece com stagger. Loading com skeleton + microcopy ("Gerando suas peças…"), nunca tela branca travada.
- **Cards**: 1 ideia por card, ações no rodapé, hover sutil. Conteúdo longo → "ver mais"/copiar em 1 toque.
- **Empty states**: nunca um vazio triste. Ilustração/ícone + 1 frase + CTA ("Crie seu primeiro conteúdo"). Inspiração: Things/Superlist.
- **Loading**: skeleton com a forma do conteúdo real, não spinner genérico no meio da tela.
- **Mobile (bottom nav)**: 4-5 itens, alvos ≥44px, item ativo claro. Gestos e toques com feedback (ui-polish).
- **Sheets/Modais**: no mobile, prefira bottom sheet a modal central. Foco preso (focus trap), fecha no Esc e no clique fora.
- **Toasts/feedback**: confirmação curta após ação (copiar, salvar). Sucesso/erro com ícone + texto, nunca só cor.
- **Notas do pregador**: editor calmo e focado (estilo Bear/Things). Autosave visível ("salvo"), lista lateral, busca. Zero distração.

## Banco de estilos do BANNER do pregador (gerador de imagem)
> Regra de ouro: a foto do pregador é **subida pelo usuário e composta** no template (com tratamento) — NÃO gere o rosto por IA. O que a IA pode gerar é o **fundo/textura** e o **texto**. Exporte em 9:16 (story), 4:5 (feed), 1:1 e A3 (impressão).

Estilos nomeados (oferecer como presets):
1. **Editorial Sacro** — serif display grande (Fraunces), foto em duotone, muito espaço, faixa fina com data/hora. Ar de revista/conferência.
2. **Luz do Alto** — fundo escuro com halo radial (roxo+dourado, o tema do app), foto recortada com luz vinda de cima.
3. **Bold Conferência** — tipografia grotesca pesada, alto contraste, blocos de cor, nome do tema dominando.
4. **Minimal Claro** — fundo claro, muito branco, foto pequena, foco no versículo. Para igrejas de estética clean.
5. **Gradiente Moderno** — gradiente suave da paleta da igreja, foto com sombra longa, vibe app/tech.

Prompts-template para o FUNDO/TEXTURA (modelo de imagem):
- "fundo abstrato, luz suave vinda de cima, paleta {paleta_da_igreja}, textura granulada sutil, sem texto, sem pessoas, sem logos, cinematográfico, espaço negativo para título"
- "gradiente {cor1}→{cor2} com leve grão, atmosfera de adoração, minimalista, sem elementos religiosos clichê (sem cruzes de stock), espaço para foto à direita"

Composição (regras): título do tema dominante; nome do pregador como apoio; faixa de data/hora/local legível à distância; logo da igreja no canto; 1 CTA opcional. Tudo com os tokens da `design-system`.

## Anti-padrões (o que faz parecer amador/template)
- Gradiente arco-íris aleatório; stock genérico (mãos pro céu, cruz de banco de imagem); excesso de emoji; sombras pesadas; 4 fontes na mesma tela; tudo centralizado sem hierarquia; botão sem estado; empty state vazio; spinner no meio da tela; texto cinza ilegível.

## Checklist "está no nível?"
- [ ] Passaria num Linear/Vercel/Stripe?
- [ ] 1 ação primária clara por tela?
- [ ] Hierarquia tipográfica real (não tudo do mesmo tamanho)?
- [ ] Estados completos (hover/focus/active/loading/empty/error)?
- [ ] Motion com propósito (ui-polish), respeitando reduced-motion?
- [ ] Acessível (contraste AA, foco visível, ≥44px)?
- [ ] Parece feito por um designer sênior — não por um template?

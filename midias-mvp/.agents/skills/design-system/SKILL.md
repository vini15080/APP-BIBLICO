---
name: design-system-midiaslike
description: Design system implementável (tokens, componentes, estados e acessibilidade) para o app de estúdio de conteúdo com IA para igrejas. Visual inspirado no midias.app (tema escuro + roxo), porém acessível para todas as idades (WCAG 2.2 AA, tema claro opcional, fonte ampliável). Use SEMPRE que for criar ou alterar UI, componentes ou regras de estilo.
---

# Design System — Estúdio de Conteúdo (estilo midias.app, acessível)

## Intenção de design (uma frase)
Uma interface escura, calma e moderna como o midias.app, mas legível e operável por voluntários de qualquer idade — sem jargão, com alvos de toque grandes e contraste real.

## Princípios (não-negociáveis)
- O app **deve** funcionar em tema escuro (padrão) e tema claro (toggle), nunca só escuro.
- Texto **deve** atingir contraste WCAG 2.2 AA (4.5:1 corpo, 3:1 títulos grandes).
- Todo elemento interativo **deve** ter foco visível e alvo de toque ≥ 44×44px.
- O usuário **deve** poder aumentar a fonte (base 16px → "modo leitura" 18–20px) sem quebrar o layout.
- Não **deve** existir exceção de espaçamento/tipografia fora dos tokens.

## Tokens — Foundations

### Cores (semânticas — use o token, nunca o hex cru)
Tema ESCURO (padrão):
- `color.bg.base = #0a0a0c`  | fundo da página
- `color.bg.muted = #101014` | seções
- `color.bg.raised = #16161c`| cards / superfícies elevadas
- `color.text.primary = #fafafa`   (contraste 18:1 sobre base — OK)
- `color.text.secondary = #b4b4be` (≈7:1 sobre base — OK; mais claro que o cinza do midias para garantir AA)
- `color.border.default = #26262e`
- `color.accent = #8b5cf6`         (roxo de marca, versão acessível do #6b26d9)
- `color.accent.hover = #a78bfa`
- `color.accent.contrast = #ffffff` (texto sobre o roxo)
- `color.success = #34d399` | `color.warning = #fbbf24` | `color.danger = #f87171`

Tema CLARO:
- `color.bg.base = #ffffff` | `color.bg.muted = #f5f5f7` | `color.bg.raised = #ffffff`
- `color.text.primary = #0a0a0c` | `color.text.secondary = #52525b`
- `color.border.default = #e4e4e7`
- `color.accent = #6d28d9` (roxo mais escuro p/ contraste sobre branco) | `color.accent.contrast = #ffffff`

### Tipografia
- `font.family = "Inter", ui-sans-serif, system-ui, sans-serif` (Inter por ter ótima legibilidade em idades variadas)
- Escala: `xs=12 / sm=14 / md=16(base) / lg=18 / xl=24 / 2xl=32 / 3xl=48`
- Pesos: corpo 400, ênfase 500, título 600/700
- `lineHeight.base = 1.6` (mais "respiro" para leitura mais velha)
- Modo leitura: multiplica a escala por 1.125

### Espaçamento (4px base)
`space.1=4 / 2=8 / 3=12 / 4=16 / 5=20 / 6=24 / 7=32 / 8=48`

### Raio / sombra / movimento
- `radius.sm=10 / md=14 / lg=18 / pill=9999`
- `shadow.card = 0 10px 30px -12px rgba(0,0,0,.45)`
- `shadow.glow.accent = 0 -10px 80px 5px rgba(139,92,246,.20)` (o brilho roxo do midias)
- `motion.fast=150ms / motion.base=300ms`, sempre respeitar `prefers-reduced-motion`

## Componentes — regras (anatomia • variantes • estados)
Todo componente **deve** definir: default, hover, focus-visible, active, disabled, loading, error.

- **Botão** — variantes: primário (fundo `accent`, texto `accent.contrast`), secundário (borda `border.default`), ghost, danger. Altura mínima 44px. focus-visible: anel de 2px `accent` + offset 2px. loading: spinner + texto "Gerando…", botão desabilitado. Estados disabled: opacidade 0.5, cursor not-allowed.
- **Card** — `bg.raised`, `radius.lg`, `shadow.card`, padding `space.6`. Card de conteúdo gerado mostra: tipo (legenda/carrossel/slide), preview, ações (copiar, editar, enviar p/ WhatsApp).
- **Input / Textarea** — label sempre visível (nunca só placeholder), borda `border.default`, foco com anel `accent`, erro com borda `danger` + mensagem abaixo. Touch ≥44px.
- **Nav** — barra inferior em mobile (alvos grandes), lateral em desktop. Item ativo: roxo + indicador.
- **Toast / feedback** — sucesso/erro com ícone + texto; nunca só cor (daltonismo).

### Conteúdo longo / overflow / vazio
- Legenda/carrossel longos: usar "ver mais" + cópia em 1 toque, nunca cortar sem aviso.
- Estado vazio (sem conteúdo gerado): ilustração + CTA "Criar primeiro conteúdo".
- Erro de geração da IA: card de erro com "Tentar de novo", preservando o input do usuário.

## Acessibilidade — critérios testáveis (pass/fail)
- [ ] Todo texto de corpo passa 4.5:1 (testar com axe/Lighthouse) — **fail** se abaixo.
- [ ] Navegação 100% por teclado (Tab/Shift+Tab/Enter/Esc), foco nunca some.
- [ ] Imagens geradas recebem `alt` (o texto-fonte do card).
- [ ] Toggle de tema e de "modo leitura" presentes e persistentes.
- [ ] Alvos de toque ≥44px (auditar no mobile).
- [ ] `prefers-reduced-motion` desliga animações de brilho/transição.

## Anti-padrões (proibido)
- Tema só escuro sem opção clara. • Texto cinza claro <4.5:1. • Foco invisível. • Botão "fantasma" sem rótulo claro. • Ícone sem label em ação destrutiva.

## QA checklist
- [ ] Tokens usados (zero hex cru no código de componente).
- [ ] 7 estados definidos por componente interativo.
- [ ] Testado em tema claro e escuro.
- [ ] Lighthouse Acessibilidade ≥ 95.
- [ ] Testado com fonte ampliada (modo leitura) sem quebra.

# Estúdio de Conteúdo para Igrejas — pacote inicial

Descompacte esta pasta na **raiz do seu projeto** no Antigravity. A estrutura já está pronta.

```
midias-mvp/
├─ .agents/
│  └─ skills/                  ← o Antigravity lê as skills daqui
│     ├─ design-system/SKILL.md     (visual/tokens/acessibilidade)
│     ├─ ai-content-engine/SKILL.md (prompts do estúdio: legenda, carrossel, slide, devocional)
│     ├─ creative-standards/SKILL.md (padrões sênior + base teológica)
│     └─ ui-polish/SKILL.md          (animação/micro-interações/craft — baseado em Emil Kowalski)
├─ supabase/
│  └─ schema.sql              ← rode no SQL Editor do Supabase (cria tabelas + RLS)
├─ docs/
│  └─ mvp-screen-map.md       ← mapa de telas do MVP
└─ prototype/
   └─ estudio.html            ← abra no navegador: referência visual do app (clique "Gerar conteúdo")
```

## Passo a passo
1. Descompacte na raiz do projeto (a pasta `.agents` precisa ficar na raiz).
2. Abra o projeto no Antigravity e pergunte: **"quais skills estão disponíveis?"** — devem aparecer as 4.
3. No Supabase, rode `supabase/schema.sql` no SQL Editor.
4. Abra `prototype/estudio.html` no navegador pra ver o nível visual de referência.
5. Peça ao agente pra começar a construir o Estúdio usando as skills.

> Observação: a pasta `.agents` começa com ponto, então pode ficar "oculta" no Finder/Explorer.
> No Windows: ative "mostrar arquivos ocultos". No Mac: Cmd+Shift+. no Finder.

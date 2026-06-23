# Mapa de Telas — MVP (Estúdio de Conteúdo com IA para Igrejas)

Foco do MVP: **transformar 1 tema/versículo/sermão em uma semana de conteúdo pronto.**
Tudo que não serve a isso fica para a fase 2 (escala de voluntários, página pública de ministérios).

## Fluxo principal (o "uau" em 3 toques)
`Login → Nova geração (digita o tema) → Estúdio mostra as peças prontas → Revisar → Copiar / Enviar no WhatsApp`

---

## 1. Onboarding / Auth
- Entrar com e-mail (Supabase Auth) ou Google.
- 1º acesso: criar a **igreja** (organization) → cai no **Brand Kit**.
- Estados: carregando, erro de login, e-mail não confirmado.

## 2. Brand Kit (config da igreja) — CRÍTICO
- Nome, logo, **tom de voz**, **público**, paleta, hashtags padrão, número/instância de WhatsApp.
- Sem isso o conteúdo sai genérico. É o que injeta no `ai-content-engine`.

## 3. Dashboard
- Botão grande "✨ Criar conteúdo".
- Lista das últimas gerações (cards), uso do plano (ex.: "12/30 gerações este mês").
- Estado vazio: ilustração + CTA "Criar primeiro conteúdo".

## 4. Nova Geração (input)
- Escolher entrada: **Tema** | **Versículo** | **Colar sermão/transcrição**.
- Escolher o que gerar (checkbox): legenda IG, carrossel, ideia estratégica, card de slide, devocional.
- Botão "Gerar" → estado **loading** ("Gerando suas peças…").
- Edge cases: input vazio, limite do plano atingido (bloqueia + oferece upgrade).

## 5. Estúdio (output) — a tela-coração
- Abas/cards por tipo de peça:
  - **Legenda IG**: gancho + corpo + CTA + hashtags → botão Copiar.
  - **Carrossel**: slides navegáveis → Copiar texto / Gerar imagens.
  - **Card de slide**: preview da imagem 1:1 + texto → Baixar.
  - **Ideia estratégica**: plano da semana (dia × formato).
  - **Devocional**: texto + oração → **Enviar no WhatsApp**.
- Cada card: Editar (inline), Copiar, Regenerar, **Marcar como revisado** (etapa teológica).
- Estados: gerando, erro (com "Tentar de novo" preservando input), revisado ✓.

## 6. Biblioteca
- Histórico de tudo que foi gerado, filtros por tipo/data, busca.
- Reaproveitar peça antiga (duplicar/editar).

## 7. Distribuição (MVP leve)
- Copiar para colar no Instagram + **enviar devocional/post no WhatsApp** (Evolution API).
- Agendar (status draft/agendado) — pode ser fase 2 se apertar o prazo.

## 8. Configurações / Plano
- Membros e papéis (owner/admin/editor/viewer).
- Plano e limite de uso, upgrade.

---

## Mapa de telas → tabelas (Supabase)
| Tela | Tabelas |
|---|---|
| Brand Kit | `organizations` |
| Nova Geração | `generations`, `usage_counters` |
| Estúdio | `generation_outputs`, `assets` |
| Biblioteca | `generations`, `generation_outputs` |
| Distribuição | `scheduled_posts` |
| Configurações | `memberships`, `organizations` |

## Cortes conscientes (fora do MVP)
- Escala de voluntários, página pública de ministérios, agendamento avançado multi-rede, analytics. → Fase 2.

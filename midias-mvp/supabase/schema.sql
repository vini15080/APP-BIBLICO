-- =====================================================================
-- Estúdio de Conteúdo para Igrejas — Schema multi-tenant (Supabase / Postgres)
-- Padrão reaproveitado do Novus CRM: isolamento por organização (tenant) + RLS.
-- Tenant = igreja (organizations). Acesso por membership (org_id + user_id + role).
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------- Enums ----------
create type member_role as enum ('owner','admin','editor','viewer');
create type plan_tier   as enum ('free','starter','pro','church_plus');
create type gen_status   as enum ('queued','processing','done','error');
create type input_type   as enum ('tema','versiculo','sermao','manuscrito');
create type output_type  as enum ('legenda_ig','carrossel','ideia_estrategica','slide_card','devocional');

-- ---------- Perfis (espelha auth.users) ----------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);

-- ---------- Organizações (TENANT = igreja) ----------
create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  logo_url text,
  -- Brand Kit (o que faz o conteúdo não sair genérico):
  brand_voice text,                 -- ex.: "acolhedor, pastoral"
  brand_audience text,              -- ex.: "famílias e jovens"
  brand_palette jsonb default '{}', -- {"accent":"#8b5cf6", ...}
  default_hashtags text[] default '{}',
  whatsapp_instance text,           -- referência da Evolution API
  plan plan_tier not null default 'free',
  created_at timestamptz not null default now()
);

-- ---------- Membership (liga usuário ↔ igreja, com papel) ----------
create table public.memberships (
  org_id uuid not null references public.organizations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role member_role not null default 'editor',
  status text not null default 'active',
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);
create index on public.memberships(user_id);

-- ---------- Gerações (job de IA) ----------
create table public.generations (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  created_by uuid references public.profiles(id),
  input input_type not null,
  input_text text not null,
  status gen_status not null default 'queued',
  model text,
  created_at timestamptz not null default now()
);
create index on public.generations(org_id, created_at desc);

-- ---------- Saídas (cada peça gerada) ----------
create table public.generation_outputs (
  id uuid primary key default gen_random_uuid(),
  generation_id uuid not null references public.generations(id) on delete cascade,
  org_id uuid not null references public.organizations(id) on delete cascade, -- denormalizado p/ RLS rápido
  type output_type not null,
  content jsonb not null,           -- o JSON retornado pelo ai-content-engine
  approved boolean not null default false, -- etapa de revisão teológica
  created_at timestamptz not null default now()
);
create index on public.generation_outputs(org_id, created_at desc);

-- ---------- Assets (imagens geradas) ----------
create table public.assets (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  output_id uuid references public.generation_outputs(id) on delete set null,
  url text not null,
  alt text,
  format text default '1:1',
  created_at timestamptz not null default now()
);

-- ---------- Posts agendados / distribuição ----------
create table public.scheduled_posts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations(id) on delete cascade,
  output_id uuid not null references public.generation_outputs(id) on delete cascade,
  channel text not null,            -- 'instagram' | 'whatsapp' | 'facebook'
  scheduled_at timestamptz,
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

-- ---------- Limites de uso por plano (fecha a conta da mensalidade) ----------
create table public.usage_counters (
  org_id uuid not null references public.organizations(id) on delete cascade,
  period text not null,             -- ex.: '2026-06'
  generations_count int not null default 0,
  primary key (org_id, period)
);

-- =====================================================================
-- RLS — isolamento por tenant
-- =====================================================================
-- Helper: usuário é membro ativo da org?  (SECURITY DEFINER evita recursão)
create or replace function public.is_member(p_org uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.memberships m
    where m.org_id = p_org and m.user_id = auth.uid() and m.status = 'active'
  );
$$;

-- Helper: usuário tem papel suficiente?
create or replace function public.has_role(p_org uuid, p_roles member_role[])
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.memberships m
    where m.org_id = p_org and m.user_id = auth.uid()
      and m.status = 'active' and m.role = any(p_roles)
  );
$$;

alter table public.profiles            enable row level security;
alter table public.organizations       enable row level security;
alter table public.memberships         enable row level security;
alter table public.generations         enable row level security;
alter table public.generation_outputs  enable row level security;
alter table public.assets              enable row level security;
alter table public.scheduled_posts     enable row level security;
alter table public.usage_counters      enable row level security;

-- profiles: cada um lê/edita o seu
create policy "own profile" on public.profiles
  for all using (id = auth.uid()) with check (id = auth.uid());

-- organizations: membros leem; só owner/admin editam
create policy "org read"   on public.organizations for select using (public.is_member(id));
create policy "org write"  on public.organizations for update using (public.has_role(id, array['owner','admin']::member_role[]));

-- memberships: membros da org veem; admin/owner gerenciam
create policy "mem read"   on public.memberships for select using (public.is_member(org_id));
create policy "mem manage" on public.memberships for all
  using (public.has_role(org_id, array['owner','admin']::member_role[]))
  with check (public.has_role(org_id, array['owner','admin']::member_role[]));

-- Padrão para tabelas de conteúdo: ler se membro; escrever se editor+
create policy "gen read"  on public.generations for select using (public.is_member(org_id));
create policy "gen write" on public.generations for all
  using (public.has_role(org_id, array['owner','admin','editor']::member_role[]))
  with check (public.has_role(org_id, array['owner','admin','editor']::member_role[]));

create policy "out read"  on public.generation_outputs for select using (public.is_member(org_id));
create policy "out write" on public.generation_outputs for all
  using (public.has_role(org_id, array['owner','admin','editor']::member_role[]))
  with check (public.has_role(org_id, array['owner','admin','editor']::member_role[]));

create policy "asset rw"  on public.assets for all
  using (public.is_member(org_id))
  with check (public.has_role(org_id, array['owner','admin','editor']::member_role[]));

create policy "post rw"   on public.scheduled_posts for all
  using (public.is_member(org_id))
  with check (public.has_role(org_id, array['owner','admin','editor']::member_role[]));

create policy "usage read" on public.usage_counters for select using (public.is_member(org_id));
-- writes em usage_counters: feitos pelo backend (service role), que ignora RLS.

-- =====================================================================
-- Quando um usuário cria conta, vira membro owner de uma nova org (opcional)
-- Liga via trigger no signup, ou faça no onboarding pela aplicação.
-- =====================================================================

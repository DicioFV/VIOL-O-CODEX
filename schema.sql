-- Curso Mestre de Violao e Guitarra - MVP START
-- Execute este arquivo no Supabase SQL Editor depois de criar o projeto.

create extension if not exists "pgcrypto";

create type public.user_role as enum ('student', 'admin');
create type public.plan_code as enum ('free', 'premium_monthly', 'premium_yearly', 'lifetime');
create type public.payment_provider as enum ('manual', 'hotmart', 'mercado_pago', 'kiwify', 'eduzz', 'stripe');
create type public.publish_status as enum ('published', 'draft', 'hidden');
create type public.feature_status as enum ('visible', 'hidden');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role public.user_role not null default 'student',
  plan public.plan_code not null default 'free',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id)
);

create table if not exists public.plans (
  id uuid primary key default gen_random_uuid(),
  code public.plan_code not null unique,
  name text not null,
  price_cents integer not null default 0,
  billing_label text not null,
  payment_provider public.payment_provider not null default 'manual',
  external_checkout_url text,
  manual_status text not null default 'active',
  metadata jsonb not null default '{}'::jsonb,
  status public.publish_status not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id)
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null,
  instrument text not null check (instrument in ('violao', 'guitarra')),
  level text not null,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id)
);

create table if not exists public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  summary text not null,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.course_modules(id) on delete cascade,
  title text not null,
  summary text not null,
  duration_seconds integer not null default 0,
  video_url text,
  attachment_url text,
  premium boolean not null default false,
  sort_order integer not null default 0,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id)
);

create table if not exists public.cifras (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  artist text not null,
  genre text not null,
  original_key text not null,
  bpm integer,
  difficulty integer not null check (difficulty between 1 and 7),
  capo text,
  chords text[] not null default '{}',
  lyrics text not null,
  starter_tip text,
  status public.publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id)
);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entity_type text not null check (entity_type in ('course', 'cifra')),
  entity_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, entity_type, entity_id)
);

create table if not exists public.settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  status public.publish_status not null default 'published',
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id)
);

create table if not exists public.feature_flags (
  key text primary key,
  label text not null,
  description text not null,
  phase integer not null,
  status public.feature_status not null default 'hidden',
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id),
  action text not null,
  entity text not null,
  entity_id text not null,
  before_data jsonb,
  after_data jsonb,
  created_at timestamptz not null default now()
);

create index if not exists courses_status_idx on public.courses(status) where deleted_at is null;
create index if not exists cifras_search_idx on public.cifras using gin (to_tsvector('portuguese', title || ' ' || artist || ' ' || genre));
create index if not exists audit_entity_idx on public.audit_logs(entity, entity_id, created_at desc);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role = 'admin'
      and deleted_at is null
  );
$$;

alter table public.profiles enable row level security;
alter table public.plans enable row level security;
alter table public.courses enable row level security;
alter table public.course_modules enable row level security;
alter table public.lessons enable row level security;
alter table public.cifras enable row level security;
alter table public.favorites enable row level security;
alter table public.settings enable row level security;
alter table public.feature_flags enable row level security;
alter table public.audit_logs enable row level security;

create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

create policy "Admins manage profiles" on public.profiles
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read published plans" on public.plans
  for select using (status = 'published' and deleted_at is null);

create policy "Public can read published courses" on public.courses
  for select using (status = 'published' and deleted_at is null);

create policy "Public can read published modules" on public.course_modules
  for select using (status = 'published' and deleted_at is null);

create policy "Public can read published lessons" on public.lessons
  for select using (status = 'published' and deleted_at is null);

create policy "Public can read published cifras" on public.cifras
  for select using (status = 'published' and deleted_at is null);

create policy "Public can read visible flags" on public.feature_flags
  for select using (status = 'visible');

create policy "Users manage own favorites" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Admins manage plans" on public.plans
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage courses" on public.courses
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage modules" on public.course_modules
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage lessons" on public.lessons
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage cifras" on public.cifras
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage settings" on public.settings
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage flags" on public.feature_flags
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins read audit" on public.audit_logs
  for select using (public.is_admin());

create policy "Admins insert audit" on public.audit_logs
  for insert with check (public.is_admin());

insert into public.plans (code, name, price_cents, billing_label, payment_provider, status)
values
  ('free', 'Gratuito', 0, 'para comecar', 'manual', 'published'),
  ('premium_monthly', 'Premium Mensal', 2900, 'por mes', 'manual', 'published'),
  ('premium_yearly', 'Premium Anual', 19700, 'por ano', 'manual', 'published'),
  ('lifetime', 'Vitalicio', 49700, 'pagamento unico', 'manual', 'published')
on conflict (code) do nothing;

insert into public.feature_flags (key, label, description, phase, status)
values
  ('ai_teacher', 'IA Professor', 'Chat especializado com plano de estudos e explicacoes personalizadas.', 5, 'hidden'),
  ('audio_recognition', 'Reconhecimento de audio', 'Analise de execucao em tempo real com microfone.', 6, 'hidden'),
  ('community', 'Comunidade', 'Forum, desafios semanais e moderacao.', 4, 'hidden'),
  ('marketplace', 'Marketplace', 'Vitrine de professores, musicos e servicos.', 7, 'hidden'),
  ('automatic_payments', 'Pagamentos automaticos', 'Checkout e webhooks para provedores externos.', 3, 'hidden'),
  ('affiliates', 'Afiliados', 'Comissoes, cupons e rastreamento de indicacoes.', 8, 'hidden'),
  ('advanced_gamification', 'Gamificacao avancada', 'Streaks, ranking global e missoes avancadas.', 2, 'hidden'),
  ('advanced_ear_training', 'Treinamento auditivo avancado', 'Intervalos, acordes, escalas e ditado ritmico.', 6, 'hidden'),
  ('advanced_fretboard', 'Braco virtual avancado', 'Escalas, arpejos e visualizacao interativa.', 6, 'hidden'),
  ('white_label', 'White label', 'Instancias customizadas para escolas e professores.', 8, 'hidden'),
  ('multi_tenant', 'Multi-tenant', 'Arquitetura SaaS com isolamento por organizacao.', 8, 'hidden'),
  ('native_apps', 'Apps nativos', 'Aplicativos Android e iOS dedicados.', 8, 'hidden')
on conflict (key) do nothing;

-- EnglishFlow — Sprint 2 Supabase PostgreSQL Schema (Actualizado v2)
-- Diseñado para hispanohablantes con diagnóstico por 5 habilidades,
-- disciplina nativa (sin Google Calendar obligatorio) y grupos de amigos/pareja.

create table if not exists public.user_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  email text not null,
  avatar_emoji text not null default '🦊',
  avatar_color text not null default '#10B981',
  level text not null default 'A0' check (level in ('A0','A1','A2','B1','B2','C1','C2')),
  track text not null default 'survival' check (track in ('survival','social','career')),
  day_number int not null default 1,
  streak_days int not null default 0,
  streak_freezes_left int not null default 2,
  total_xp int not null default 0,
  total_missions_ever int not null default 0,
  express_mode boolean not null default false,
  preferred_start_time text not null default '19:30',
  daily_goal_min int not null default 30 check (daily_goal_min in (15, 30, 60)),
  reminder_channel text not null default 'app_push' check (reminder_channel in ('app_push','email','ics_manual','none')),
  calendar_connected boolean not null default false, -- 100% opcional
  skills jsonb not null default '{"listening":14,"speaking":12,"reading":18,"writing":14,"vocabulary":16}'::jsonb,
  diagnostic jsonb, -- reporte completo: overallLevel, accuracyPct, weakestSkills, strongestSkills, spanishSpeakerInsights
  updated_at timestamptz not null default now()
);

create table if not exists public.srs_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  phrase text not null,
  ipa text,
  translation text,
  example text,
  nuance text,
  spanish_trap text,
  level text not null default 'A1',
  source text not null default 'Mis frases' check (source in ('Esencial','Trampa común','Mis frases')),
  ease_factor numeric(3,2) not null default 2.50,
  interval_days int not null default 1,
  next_review_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.mission_completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mission_id text not null check (mission_id in ('1','2','3','4','5')),
  express_mode boolean not null default false,
  xp_awarded int not null default 0,
  completed_date date not null default current_date,
  created_at timestamptz not null default now(),
  unique (user_id, mission_id, completed_date)
);

-- Círculos de práctica (pareja, familia, amigos) sin presión tóxica
create table if not exists public.study_circles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  invite_code text unique not null,
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.study_circle_members (
  circle_id uuid not null references public.study_circles(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (circle_id, user_id)
);

alter table public.user_profiles enable row level security;
alter table public.srs_cards enable row level security;
alter table public.mission_completions enable row level security;
alter table public.study_circles enable row level security;
alter table public.study_circle_members enable row level security;

create policy "Users manage own profile" on public.user_profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own SRS cards" on public.srs_cards
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users manage own mission completions" on public.mission_completions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Members can view their circles" on public.study_circles
  for select using (
    exists (
      select 1 from public.study_circle_members m
      where m.circle_id = id and m.user_id = auth.uid()
    )
  );

create policy "Users manage own circle membership" on public.study_circle_members
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

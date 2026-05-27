create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  tiktok_handle text unique,
  tiktok_user_id text unique,
  plan text not null default 'free' check (plan in ('free', 'pro')),
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  followers integer not null default 0,
  following integer not null default 0,
  likes integer not null default 0,
  video_count integer not null default 0,
  bio text,
  avatar_url text,
  niche text,
  region text,
  last_scanned_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.videos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  tiktok_video_id text not null,
  views integer not null default 0,
  likes integer not null default 0,
  comments integer not null default 0,
  shares integer not null default 0,
  duration numeric,
  caption text,
  hashtags text[] not null default '{}',
  posted_at timestamptz,
  ai_score integer check (ai_score between 0 and 100),
  created_at timestamptz not null default now(),
  unique (user_id, tiktok_video_id)
);

create table if not exists public.growth_reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  week_start date not null,
  score integer not null check (score between 0 and 100),
  suggestions_json jsonb not null default '[]'::jsonb,
  competitors_json jsonb not null default '[]'::jsonb,
  trends_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  plan text not null check (plan in ('free', 'pro')),
  status text not null default 'pending',
  mpesa_ref text,
  stripe_sub_id text,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.ads_clicks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  tiktok_video_id text,
  utm_source text not null default 'tokpulse',
  utm_campaign text,
  affiliate_url text not null,
  created_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.profiles enable row level security;
alter table public.videos enable row level security;
alter table public.growth_reports enable row level security;
alter table public.subscriptions enable row level security;
alter table public.ads_clicks enable row level security;

create policy "Users can read own user row" on public.users
  for select using (auth.uid() = id);
create policy "Users can update own user row" on public.users
  for update using (auth.uid() = id);

create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = user_id);
create policy "Users can insert own profile" on public.profiles
  for insert with check (auth.uid() = user_id);
create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = user_id);

create policy "Users can read own videos" on public.videos
  for select using (auth.uid() = user_id);
create policy "Users can insert own videos" on public.videos
  for insert with check (auth.uid() = user_id);
create policy "Users can update own videos" on public.videos
  for update using (auth.uid() = user_id);

create policy "Users can read own reports" on public.growth_reports
  for select using (auth.uid() = user_id);
create policy "Users can insert own reports" on public.growth_reports
  for insert with check (auth.uid() = user_id);

create policy "Users can read own subscriptions" on public.subscriptions
  for select using (auth.uid() = user_id);

create policy "Users can create ad click rows" on public.ads_clicks
  for insert with check (auth.uid() = user_id or user_id is null);
create policy "Users can read own ad clicks" on public.ads_clicks
  for select using (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Table to store SMM orders placed by creators before forwarding to Exo Booster
create table if not exists public.smm_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  exo_service_id text,
  target_link text not null,
  category text not null,
  quantity integer not null default 1,
  exo_total_amount integer,
  amount_charged integer,
  exo_order_id text,
  status text not null default 'pending', -- pending, in_progress, completed, cancelled
  created_at timestamptz not null default now()
);

alter table public.smm_orders enable row level security;

create policy "Users can insert own smm orders" on public.smm_orders
  for insert with check (auth.uid() = user_id or user_id is null);
create policy "Users can read own smm orders" on public.smm_orders
  for select using (auth.uid() = user_id);

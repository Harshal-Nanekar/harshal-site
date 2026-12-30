-- Run this whole file once in Supabase: SQL Editor -> New query -> paste -> Run.
-- It is safe to run again: tables use "if not exists" and policies are re-created.

-- 1. EXPENSES (already created earlier; this keeps it in sync)
create table if not exists expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  amount numeric(12,2) not null check (amount > 0),
  category text not null,
  note text,
  spent_on date not null default current_date,
  created_at timestamptz default now()
);

-- 2. INCOME, SAVINGS, INVESTMENTS
create table if not exists income_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  entry_on date not null default current_date,
  source text not null,
  kind text not null default 'income' check (kind in ('income','saving','investment')),
  amount numeric(12,2) not null check (amount > 0),
  created_at timestamptz default now()
);

-- 3. GOALS (5-year, 1-year, quarterly)
create table if not exists goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  horizon text not null default '1y' check (horizon in ('5y','1y','quarter')),
  title text not null,
  plan text,
  target_date date,
  status text not null default 'todo' check (status in ('todo','doing','done')),
  progress integer not null default 0 check (progress between 0 and 100),
  created_at timestamptz default now()
);

-- 4. GYM
create table if not exists gym_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  logged_on date not null default current_date,
  workout text not null,
  duration_min integer check (duration_min > 0),
  notes text,
  created_at timestamptz default now()
);

-- 5. BOOKS
create table if not exists books (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  title text not null,
  author text,
  status text not null default 'to_read' check (status in ('to_read','reading','done')),
  pages_total integer check (pages_total > 0),
  pages_read integer not null default 0 check (pages_read >= 0),
  created_at timestamptz default now()
);

-- 6. LEARNING (courses, skills, certifications)
create table if not exists learning (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  title text not null,
  kind text not null default 'course' check (kind in ('course','skill','certification','article')),
  platform text,
  status text not null default 'todo' check (status in ('todo','doing','done')),
  progress integer not null default 0 check (progress between 0 and 100),
  notes text,
  created_at timestamptz default now()
);

-- 7. FAMILY TIME
create table if not exists family_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  logged_on date not null default current_date,
  activity text not null,
  minutes integer check (minutes > 0),
  notes text,
  created_at timestamptz default now()
);

-- 8. STOCK HOLDINGS (you type these in; no live prices yet)
create table if not exists holdings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id),
  symbol text not null,
  qty numeric(14,4) not null check (qty > 0),
  avg_price numeric(14,2) not null check (avg_price > 0),
  notes text,
  created_at timestamptz default now()
);

-- SECURITY: turn on Row Level Security and allow only the owner's rows, on every table.
do $$
declare t text;
begin
  foreach t in array array[
    'expenses','income_entries','goals','gym_logs','books','learning','family_log','holdings'
  ]
  loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "owner only" on %I', t);
    execute format(
      'create policy "owner only" on %I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)',
      t
    );
  end loop;
end $$;

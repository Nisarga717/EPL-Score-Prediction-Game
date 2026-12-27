-- ============================================================================
-- 1. TABLES
-- ============================================================================

-- 1.1 Profiles (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique not null,
  total_points integer not null default 0,
  exact_scores integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 1.2 Teams (matches FPL API team IDs)
create table public.teams (
  id integer primary key,
  name text not null,
  short_name text not null,
  code integer not null
);

-- 1.3 Players (matches FPL API element IDs)
create table public.players (
  id integer primary key,
  name text not null,
  web_name text not null,
  team_id integer not null references public.teams (id) on delete cascade,
  position text not null check (position in ('GKP', 'DEF', 'MID', 'FWD')),
  is_active boolean not null default true
);

-- 1.4 Fixtures (matches FPL API fixture IDs)
create table public.fixtures (
  id integer primary key,
  gameweek integer not null,
  home_team_id integer not null references public.teams (id),
  away_team_id integer not null references public.teams (id),
  kickoff_time timestamptz not null,
  home_score integer,
  away_score integer,
  is_finished boolean not null default false,
  is_scored boolean not null default false
);

-- 1.5 Predictions
create table public.predictions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  fixture_id integer not null references public.fixtures (id) on delete cascade,
  pred_home_score integer not null check (pred_home_score >= 0 and pred_home_score <= 9),
  pred_away_score integer not null check (pred_away_score >= 0 and pred_away_score <= 9),
  points_earned integer not null default 0,
  is_exact_score boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, fixture_id)
);

-- 1.6 Predicted Scorers
create table public.predicted_scorers (
  id uuid primary key default gen_random_uuid(),
  prediction_id uuid not null references public.predictions (id) on delete cascade,
  player_id integer not null references public.players (id) on delete cascade,
  team_id integer not null references public.teams (id),
  goals_predicted integer not null check (goals_predicted > 0),
  unique (prediction_id, player_id)
);

-- 1.7 Actual Scorers (populated automatically post-match)
create table public.actual_scorers (
  id uuid primary key default gen_random_uuid(),
  fixture_id integer not null references public.fixtures (id) on delete cascade,
  player_id integer not null references public.players (id) on delete cascade,
  goals_scored integer not null check (goals_scored > 0),
  unique (fixture_id, player_id)
);

-- Useful indexes for fast gameweek & scoring queries
create index idx_fixtures_gameweek on public.fixtures (gameweek);
create index idx_players_team_id on public.players (team_id);
create index idx_predictions_fixture_id on public.predictions (fixture_id);
create index idx_predictions_user_id on public.predictions (user_id);

-- ============================================================================
-- 2. AUTO-CREATE PROFILE ON SIGNUP TRIGGER
-- ============================================================================

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, total_points, exact_scores)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'username'), ''),
      split_part(new.email, '@', 1) || '_' || substr(new.id::text, 1, 4)
    ),
    0,
    0
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ============================================================================
-- 3. ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.profiles enable row level security;
alter table public.teams enable row level security;
alter table public.players enable row level security;
alter table public.fixtures enable row level security;
alter table public.predictions enable row level security;
alter table public.predicted_scorers enable row level security;
alter table public.actual_scorers enable row level security;

-- Public read access for catalog & leaderboard data
create policy "Public read teams" on public.teams for select using (true);
create policy "Public read players" on public.players for select using (true);
create policy "Public read fixtures" on public.fixtures for select using (true);
create policy "Public read actual_scorers" on public.actual_scorers for select using (true);
create policy "Public read profiles" on public.profiles for select using (true);

-- Users can update their own username (points are updated via service role)
create policy "Users update own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Predictions: Read own picks anytime; read others' picks ONLY after kickoff
create policy "Read own or kicked-off predictions"
  on public.predictions for select
  using (
    auth.uid() = user_id
    or exists (
      select 1 from public.fixtures f
      where f.id = fixture_id and now() >= f.kickoff_time
    )
  );

-- Predictions: Insert/Update ONLY for self AND strictly before kickoff
create policy "Insert own prediction before kickoff"
  on public.predictions for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.fixtures f
      where f.id = fixture_id and now() < f.kickoff_time
    )
  );

create policy "Update own prediction before kickoff"
  on public.predictions for update
  using (
    auth.uid() = user_id
    and exists (
      select 1 from public.fixtures f
      where f.id = fixture_id and now() < f.kickoff_time
    )
  )
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.fixtures f
      where f.id = fixture_id and now() < f.kickoff_time
    )
  );

-- Predicted Scorers: Follow the same ownership + kickoff lock rules
create policy "Read own or kicked-off predicted scorers"
  on public.predicted_scorers for select
  using (
    exists (
      select 1 from public.predictions p
      join public.fixtures f on f.id = p.fixture_id
      where p.id = prediction_id
        and (p.user_id = auth.uid() or now() >= f.kickoff_time)
    )
  );

create policy "Insert own predicted scorers before kickoff"
  on public.predicted_scorers for insert
  with check (
    exists (
      select 1 from public.predictions p
      join public.fixtures f on f.id = p.fixture_id
      where p.id = prediction_id
        and p.user_id = auth.uid()
        and now() < f.kickoff_time
    )
  );

create policy "Update own predicted scorers before kickoff"
  on public.predicted_scorers for update
  using (
    exists (
      select 1 from public.predictions p
      join public.fixtures f on f.id = p.fixture_id
      where p.id = prediction_id
        and p.user_id = auth.uid()
        and now() < f.kickoff_time
    )
  );

create policy "Delete own predicted scorers before kickoff"
  on public.predicted_scorers for delete
  using (
    exists (
      select 1 from public.predictions p
      join public.fixtures f on f.id = p.fixture_id
      where p.id = prediction_id
        and p.user_id = auth.uid()
        and now() < f.kickoff_time
    )
  );

-- ============================================================================
-- 4. GLOBAL LEADERBOARD VIEW
-- ============================================================================

create or replace view public.leaderboard
with (security_invoker = true) as
select
  rank() over (order by p.total_points desc, p.exact_scores desc) as rank,
  p.id as user_id,
  p.username,
  count(pr.id)::integer as predictions_made,
  p.exact_scores,
  p.total_points
from public.profiles p
left join public.predictions pr on pr.user_id = p.id
group by p.id, p.username, p.exact_scores, p.total_points
order by rank asc, p.username asc;
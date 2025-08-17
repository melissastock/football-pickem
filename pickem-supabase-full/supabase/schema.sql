-- Schema for pick'em app
create table if not exists players (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique,
  phone text unique
);

create table if not exists weeks (
  id bigint generated always as identity primary key,
  number int not null unique,
  start_date date,
  end_date date
);

create table if not exists games (
  id bigint generated always as identity primary key,
  week_id bigint references weeks(id) on delete cascade,
  home_team text not null,
  away_team text not null,
  winner text
);

create table if not exists picks (
  id bigint generated always as identity primary key,
  player_id uuid references players(id) on delete cascade,
  game_id bigint references games(id) on delete cascade,
  pick text not null
);
-- One row per person. The address is the one Reown checked when they signed in.
create table users (
  id uuid primary key default gen_random_uuid(),
  address text not null,
  name text not null,
  email text not null default '',
  phone text not null default '',
  team text not null default '',
  use text,
  team_size text,
  lang text not null,
  currency text not null default 'USD',
  balance numeric(16, 2) not null check (balance >= 0),
  plan text not null,
  plan_yearly boolean not null default false,
  plan_card text not null,
  alerts jsonb not null,
  two_step boolean not null default false,
  welcomed boolean not null default false,
  favorites text[] not null default '{}',
  liked_news text[] not null default '{}',
  saved_news text[] not null default '{}',
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
create unique index users_address on users (lower(address));

-- Only the fingerprint of a session is kept: the database alone does not open an account.
create table sessions (
  token_hash text primary key,
  user_id uuid not null references users on delete cascade,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index sessions_user on sessions (user_id);

create table cards (
  user_id uuid not null references users on delete cascade,
  id text not null,
  design text not null,
  frozen boolean not null,
  online boolean not null,
  spending_limit integer not null,
  primary key (user_id, id)
);

create table transactions (
  user_id uuid not null references users on delete cascade,
  id text not null,
  date timestamptz not null,
  label jsonb not null,
  category text not null,
  kind text not null,
  amount numeric(16, 2) not null,
  method text not null,
  card_id text,
  primary key (user_id, id)
);

create table notices (
  user_id uuid not null references users on delete cascade,
  id text not null,
  date timestamptz not null,
  kind text not null,
  note text not null,
  details jsonb,
  href text not null,
  read boolean not null,
  primary key (user_id, id)
);

create table invoices (
  user_id uuid not null references users on delete cascade,
  id text not null,
  number text not null,
  client text not null,
  way text not null,
  subject jsonb not null,
  amount numeric(16, 2) not null,
  date timestamptz not null,
  due timestamptz not null,
  paid boolean not null,
  primary key (user_id, id)
);

create table tickets (
  user_id uuid not null references users on delete cascade,
  id text not null,
  date timestamptz not null,
  subject text not null,
  message text not null,
  answered boolean not null default false,
  primary key (user_id, id)
);

-- The id is the one of FedaPay. A deposit is added to the balance once, when credited_at is set.
create table deposits (
  id text primary key,
  user_id uuid not null references users on delete cascade,
  francs integer not null,
  dollars numeric(16, 2) not null,
  state text not null default 'waiting',
  created_at timestamptz not null default now(),
  credited_at timestamptz
);
create index deposits_user on deposits (user_id);

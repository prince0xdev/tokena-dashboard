-- The photo is apart from the account, so that reading an account stays light. The version is in its address:
-- a new photo is then never hidden by an old copy in the browser.
create table photos (
  user_id uuid primary key references users on delete cascade,
  image bytea not null
);
alter table users add column photo_version text;

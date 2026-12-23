-- A plan is paid until a date. The way it is paid says if it can renew by itself.
alter table users
  add column plan_until timestamptz,
  add column plan_way text not null default 'balance',
  add column plan_renews boolean not null default true,
  alter column plan_card drop not null;
update users set plan_until = now() + case when plan_yearly then interval '1 year' else interval '1 month' end
where plan <> 'free';

-- What a payment at FedaPay is for, when it is not a simple deposit.
alter table deposits add column plan text, add column plan_yearly boolean;

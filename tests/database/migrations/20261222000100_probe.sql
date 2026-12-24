-- Synthetic fixture. Never apply to the product database.
create schema qb_probe;
create table qb_probe.samples (
  owner_id uuid primary key,
  marker text not null
);
alter table qb_probe.samples enable row level security;
revoke all on qb_probe.samples from public, anon, authenticated;
grant usage on schema qb_probe to anon, authenticated;
grant select on qb_probe.samples to anon, authenticated;
create policy read_own on qb_probe.samples for select to authenticated
  using (owner_id = (select auth.uid()));

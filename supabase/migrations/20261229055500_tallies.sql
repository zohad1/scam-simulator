-- Only sums are stored: how often each event ended in each way. There is no row for a person or a
-- day. The table is in a schema that the web interface of Supabase does not show.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table private.tallies (
  episode text not null,
  result text not null,
  count bigint not null default 0 check (count >= 0),
  primary key (episode, result)
);
alter table private.tallies enable row level security;

-- Every ending that the story has. A test compares this list with the story.
insert into private.tallies (episode, result) values
  ('rider', 'kept'), ('rider', 'missed'),
  ('wrong-money', 'safe'), ('wrong-money', 'lost'),
  ('job', 'safe'), ('job', 'lost'),
  ('interview', 'kept'), ('interview', 'missed'),
  ('puncture', 'kept'), ('puncture', 'missed'),
  ('lent-code', 'safe'), ('lent-code', 'taken'),
  ('parcel-fee', 'safe'), ('parcel-fee', 'lost'),
  ('blocked-account', 'safe'), ('blocked-account', 'lost'),
  ('receipt', 'kept'), ('receipt', 'missed'),
  ('inspector', 'safe'), ('inspector', 'lost');

create function public.read_tallies() returns jsonb
language sql stable security definer set search_path = ''
as $$
  select coalesce(jsonb_object_agg(episode, results), '{}'::jsonb)
  from (
    select episode, jsonb_object_agg(result, count) as results
    from private.tallies where count > 0 group by episode
  ) as counted
$$;

-- Counts one day: each event exactly once, with an ending that it has. All of it, or nothing.
create function public.add_day(day jsonb) returns jsonb
language plpgsql volatile security definer set search_path = ''
as $$
declare
  counted integer;
  expected integer;
begin
  if jsonb_typeof(day) is distinct from 'object' then
    raise exception 'This is not a day.' using errcode = '22023';
  end if;
  select pg_catalog.count(distinct episode) into expected from private.tallies;
  -- Always locked in the same order, so that two days at once cannot block each other.
  perform 1 from private.tallies as t
    where day ->> t.episode = t.result order by t.episode, t.result for update;
  update private.tallies as t set count = t.count + 1 where day ->> t.episode = t.result;
  get diagnostics counted = row_count;
  if counted <> expected
    or (select pg_catalog.count(*) from jsonb_object_keys(day)) <> expected then
    raise exception 'This is not a day.' using errcode = '22023';
  end if;
  return public.read_tallies();
end
$$;

revoke all on function public.read_tallies(), public.add_day(jsonb) from public, authenticated;
grant execute on function public.read_tallies(), public.add_day(jsonb) to anon;

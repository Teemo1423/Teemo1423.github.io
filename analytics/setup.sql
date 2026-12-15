-- Website statistics only. Does not modify existing ministry tables.
begin;
create schema if not exists msc_web_analytics;
revoke all on schema msc_web_analytics from public, anon, authenticated;
grant usage on schema msc_web_analytics to service_role;
create table if not exists msc_web_analytics.daily_counts (
 day date not null, content_key text not null,
 total_views bigint not null default 0 check(total_views >= 0),
 unique_views bigint not null default 0 check(unique_views >= 0 and unique_views <= total_views),
 primary key(day, content_key)
);
create table if not exists msc_web_analytics.daily_ip_seen (
 day date not null, content_key text not null,
 ip_hash text not null check(ip_hash ~ '^[0-9a-f]{64}$'),
 hits integer not null default 1 check(hits between 1 and 30),
 primary key(day, content_key, ip_hash)
);
alter table msc_web_analytics.daily_counts enable row level security;
alter table msc_web_analytics.daily_ip_seen enable row level security;
revoke all on all tables in schema msc_web_analytics from public, anon, authenticated;
grant select, insert, update, delete on all tables in schema msc_web_analytics to service_role;

create or replace function public.msc_web_record_view(p_key text, p_hash text, p_day date)
returns jsonb language plpgsql security invoker set search_path = pg_catalog
as $$
declare kday date := (clock_timestamp() at time zone 'Asia/Seoul')::date; n integer; result jsonb;
begin
 if p_day is distinct from kday or p_key is null or p_hash is null or
    p_key !~ '^(page:[a-z0-9_]{1,40}|post:(news|school|sharing|sermons):[0-9]{0,8}:[0-9a-f]{64})$' or
    p_hash !~ '^[0-9a-f]{64}$' then
   raise exception 'invalid analytics input';
 end if;
 -- Each IP/content/KST day contributes at most one unique view.
 -- Cap repeated raw views at 30 per IP/content/day as a basic anti-spam limit.
 insert into msc_web_analytics.daily_ip_seen(day,content_key,ip_hash,hits)
 values(kday,p_key,p_hash,1)
 on conflict(day,content_key,ip_hash) do update
 set hits=msc_web_analytics.daily_ip_seen.hits+1
 where msc_web_analytics.daily_ip_seen.hits<30
 returning hits into n;
 if n is not null then
   insert into msc_web_analytics.daily_counts(day,content_key,total_views,unique_views)
   values(kday,p_key,1,case when n=1 then 1 else 0 end)
   on conflict(day,content_key) do update set
      total_views=msc_web_analytics.daily_counts.total_views+1,
      unique_views=msc_web_analytics.daily_counts.unique_views+excluded.unique_views;
 end if;
 -- Keep only short-lived deduplication tokens; never store raw IPs.
 delete from msc_web_analytics.daily_ip_seen where day<kday-2;
 select jsonb_build_object('total',coalesce(sum(total_views),0),'unique',coalesce(sum(unique_views),0))
 into result from msc_web_analytics.daily_counts where content_key=p_key;
 return result;
end $$;
create or replace function public.msc_web_read_counts(p_keys text[])
returns jsonb language sql stable security invoker set search_path = pg_catalog
as $$
 select coalesce(jsonb_object_agg(q.content_key,jsonb_build_object(
  'total',q.total,'unique',q.uniq,'today_total',q.today_total,'today_unique',q.today_unique,
  'week_total',q.week_total,'week_unique',q.week_unique
 )), '{}'::jsonb)
 from (
  select d.content_key,sum(d.total_views) total,sum(d.unique_views) uniq,
  coalesce(sum(d.total_views) filter(where d.day=(now() at time zone 'Asia/Seoul')::date),0) today_total,
  coalesce(sum(d.unique_views) filter(where d.day=(now() at time zone 'Asia/Seoul')::date),0) today_unique,
  coalesce(sum(d.total_views) filter(where d.day between (now() at time zone 'Asia/Seoul')::date-6 and (now() at time zone 'Asia/Seoul')::date),0) week_total,
  coalesce(sum(d.unique_views) filter(where d.day between (now() at time zone 'Asia/Seoul')::date-6 and (now() at time zone 'Asia/Seoul')::date),0) week_unique
  from msc_web_analytics.daily_counts d
  where d.content_key=any(p_keys) and cardinality(p_keys)<=100
  group by d.content_key
 ) q
$$;
revoke all on function public.msc_web_record_view(text,text,date) from public, anon, authenticated;
revoke all on function public.msc_web_read_counts(text[]) from public, anon, authenticated;
grant execute on function public.msc_web_record_view(text,text,date) to service_role;
grant execute on function public.msc_web_read_counts(text[]) to service_role;
commit;

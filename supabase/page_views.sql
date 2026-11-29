-- Blog article view counter. Run once in Supabase → SQL Editor.
create table if not exists public.page_views (
  path text primary key,
  views bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.page_views enable row level security;

-- anyone may read the counters
drop policy if exists "page_views read" on public.page_views;
create policy "page_views read" on public.page_views for select using (true);

-- writes only through this function (+1 per call), never directly
create or replace function public.increment_page_view(p_path text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare v bigint;
begin
  if p_path is null or length(p_path) > 200 or p_path !~ '^/(en/)?blog/[a-z0-9-]+$' then
    return null;
  end if;
  insert into public.page_views as pv (path, views) values (p_path, 1)
  on conflict (path) do update set views = pv.views + 1, updated_at = now()
  returning pv.views into v;
  return v;
end;
$$;

revoke all on function public.increment_page_view(text) from public;
grant execute on function public.increment_page_view(text) to anon, authenticated;

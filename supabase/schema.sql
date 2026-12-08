-- KlasaUp 4 – opcjonalna synchronizacja (Supabase).
-- Wklej całość w Supabase → SQL Editor → New query → Run. Skrypt można uruchomić ponownie (nic nie zepsuje).
-- Model: rodzina (families) → członkowie (owner = rodzic, parent = drugi rodzic, child = urządzenie dziecka, viewer = podgląd)
--        → jeden wiersz z danymi aplikacji (app_state). Dostęp chronią reguły RLS.

create table if not exists public.families (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Rodzina',
  created_at timestamptz not null default now()
);

create table if not exists public.family_members (
  family_id uuid not null references public.families(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'parent', 'child', 'viewer')),
  label text,
  created_at timestamptz not null default now(),
  primary key (family_id, user_id)
);

create table if not exists public.family_invites (
  code text primary key,
  family_id uuid not null references public.families(id) on delete cascade,
  role text not null check (role in ('parent', 'child', 'viewer')),
  created_by uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null default now() + interval '24 hours',
  used_by uuid references auth.users(id) on delete set null,
  used_at timestamptz
);

create table if not exists public.app_state (
  family_id uuid primary key references public.families(id) on delete cascade,
  data jsonb not null default '{"keys": {}}'::jsonb,
  rev bigint not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id) on delete set null
);

-- 2026-12-08: rola „parent” (drugi rodzic) – dla baz założonych wcześniej (ponowne uruchomienie poprawia reguły)
alter table public.family_members drop constraint if exists family_members_role_check;
alter table public.family_members add constraint family_members_role_check check (role in ('owner', 'parent', 'child', 'viewer'));
alter table public.family_invites drop constraint if exists family_invites_role_check;
alter table public.family_invites add constraint family_invites_role_check check (role in ('parent', 'child', 'viewer'));

alter table public.families enable row level security;
alter table public.family_members enable row level security;
alter table public.family_invites enable row level security;
alter table public.app_state enable row level security;

-- rola zalogowanego użytkownika w rodzinie (null = brak dostępu)
create or replace function public.my_role(fid uuid) returns text
language sql stable security definer set search_path = public as $$
  select role from public.family_members where family_id = fid and user_id = auth.uid()
$$;

drop policy if exists fam_select on public.families;
create policy fam_select on public.families for select using (public.my_role(id) is not null);

drop policy if exists mem_select on public.family_members;
create policy mem_select on public.family_members for select using (public.my_role(family_id) is not null);
drop policy if exists mem_delete on public.family_members;
create policy mem_delete on public.family_members for delete using (public.my_role(family_id) = 'owner' or user_id = auth.uid());

drop policy if exists inv_select on public.family_invites;
create policy inv_select on public.family_invites for select using (public.my_role(family_id) in ('owner', 'parent'));
drop policy if exists inv_delete on public.family_invites;
create policy inv_delete on public.family_invites for delete using (public.my_role(family_id) in ('owner', 'parent'));

drop policy if exists st_select on public.app_state;
create policy st_select on public.app_state for select using (public.my_role(family_id) is not null);
drop policy if exists st_update on public.app_state;
create policy st_update on public.app_state for update
  using (public.my_role(family_id) in ('owner', 'parent', 'child'))
  with check (public.my_role(family_id) in ('owner', 'parent', 'child'));

-- kto ostatnio zapisał – ustawia baza, nie aplikacja
create or replace function public.app_state_stamp() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  -- ochrona bazy: jedna rodzina to najwyżej ~20 MB danych (głównie obrazki w fiszkach)
  if octet_length(new.data::text) > 20 * 1024 * 1024 then raise exception 'KLASAUP_TOO_BIG'; end if;
  new.updated_by := auth.uid(); new.updated_at := now(); return new;
end $$;
drop trigger if exists app_state_stamp on public.app_state;
create trigger app_state_stamp before update on public.app_state for each row execute function public.app_state_stamp();

-- rodzic: tworzy rodzinę przy pierwszym logowaniu (albo zwraca istniejącą)
create or replace function public.create_family(p_name text default 'Rodzina') returns uuid
language plpgsql security definer set search_path = public as $$
declare fid uuid;
begin
  if auth.uid() is null then raise exception 'Nie zalogowano'; end if;
  select family_id into fid from public.family_members where user_id = auth.uid() and role = 'owner' limit 1;
  if fid is not null then return fid; end if;
  insert into public.families(name) values (coalesce(nullif(trim(p_name), ''), 'Rodzina')) returning id into fid;
  insert into public.family_members(family_id, user_id, role, label) values (fid, auth.uid(), 'owner', 'rodzic');
  insert into public.app_state(family_id) values (fid);
  return fid;
end $$;

-- rodzic (albo drugi rodzic): jednorazowy kod / kod QR dla drugiego rodzica (parent), urządzenia dziecka (child)
-- albo podglądu (viewer), ważny 30 minut
create or replace function public.make_invite(p_role text) returns text
language plpgsql security definer set search_path = public as $$
declare fid uuid; c text;
begin
  if p_role not in ('parent', 'child', 'viewer') then raise exception 'Zła rola'; end if;
  select family_id into fid from public.family_members where user_id = auth.uid() and role in ('owner', 'parent') order by (role = 'owner') desc limit 1;
  if fid is null then raise exception 'Tylko rodzic może tworzyć kody'; end if;
  delete from public.family_invites where family_id = fid and (expires_at < now() or used_by is not null);
  c := upper(substr(md5(gen_random_uuid()::text || clock_timestamp()::text), 1, 8));
  insert into public.family_invites(code, family_id, role, created_by, expires_at) values (c, fid, p_role, auth.uid(), now() + interval '30 minutes');
  return c;
end $$;

-- urządzenie: dołącza do rodziny kodem
create or replace function public.join_family(p_code text) returns uuid
language plpgsql security definer set search_path = public as $$
declare inv public.family_invites;
begin
  if auth.uid() is null then raise exception 'Nie zalogowano'; end if;
  select * into inv from public.family_invites where code = upper(trim(p_code)) and used_by is null and expires_at > now();
  if not found then raise exception 'Kod jest nieprawidłowy albo wygasł'; end if;
  insert into public.family_members(family_id, user_id, role, label)
    values (inv.family_id, auth.uid(), inv.role, case inv.role when 'child' then 'urządzenie dziecka' when 'parent' then 'drugi rodzic' else 'podgląd' end)
    on conflict (family_id, user_id) do update set role = case when family_members.role = 'owner' then 'owner' else excluded.role end, label = excluded.label;
  update public.family_invites set used_by = auth.uid(), used_at = now() where code = inv.code;
  return inv.family_id;
end $$;

-- rodzic: usuwa wszystkie dane rodziny z chmury (dane w telefonach zostają)
create or replace function public.delete_family(p_family uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if public.my_role(p_family) is distinct from 'owner' then raise exception 'Tylko rodzic może usunąć dane'; end if;
  delete from public.families where id = p_family;
end $$;

-- każdy zalogowany: usuwa swoje konto (wymóg App Store). Rodzic usuwa przy tym dane całej rodziny z chmury;
-- urządzenie dziecka / podgląd usuwa tylko swoje konto. Dane w telefonach zostają.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'Nie zalogowano'; end if;
  delete from public.families f where exists (select 1 from public.family_members m where m.family_id = f.id and m.user_id = uid and m.role = 'owner');
  delete from auth.users where id = uid;
end $$;

revoke all on function public.create_family(text), public.make_invite(text), public.join_family(text), public.delete_family(uuid), public.delete_my_account() from public, anon;
grant execute on function public.create_family(text), public.make_invite(text), public.join_family(text), public.delete_family(uuid), public.delete_my_account(), public.my_role(uuid) to authenticated;
grant select on public.families, public.family_members, public.app_state to authenticated;
grant update on public.app_state to authenticated;
grant delete on public.family_members, public.family_invites to authenticated;
grant select on public.family_invites to authenticated;

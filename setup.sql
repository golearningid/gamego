-- =====================================================================
--  Juragan Copywriting: UMKM Tycoon — setup database LIVE (Supabase)
--  Cara pakai: Supabase Dashboard → SQL Editor → New query → tempel
--  SELURUH isi file ini → Run. Cukup dijalankan SEKALI.
--  Semua tabel memakai awalan jc_ supaya tidak bentrok dengan tabel lain.
-- =====================================================================

create table if not exists public.jc_sessions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code ~ '^[0-9]{6}$'),
  title text not null default 'Kelas Copywriting UMKM' check (char_length(title) between 1 and 80),
  status text not null default 'lobby' check (status in ('lobby','live','ended')),
  created_at timestamptz not null default now(),
  started_at timestamptz
);

create table if not exists public.jc_players (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.jc_sessions(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  stage int not null default 0 check (stage between 0 and 6),
  progress int not null default 0 check (progress between 0 and 16),
  omzet bigint not null default 0 check (omzet between 0 and 1000000000),
  combo int not null default 1 check (combo between 1 and 100),
  max_combo int not null default 1 check (max_combo between 1 and 100),
  rep numeric(2,1) not null default 5.0 check (rep between 0 and 5),
  badges int not null default 0 check (badges between 0 and 4),
  status text not null default 'lobby' check (status in ('lobby','playing','done')),
  joined_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  finished_at timestamptz
);
create index if not exists jc_players_session_idx on public.jc_players(session_id);

-- Token rahasia tiap peserta (tidak bisa dibaca siapa pun lewat API)
create table if not exists public.jc_player_secrets (
  player_id uuid primary key references public.jc_players(id) on delete cascade,
  token uuid not null default gen_random_uuid()
);

-- Daftar email yang boleh menjadi ADMIN
create table if not exists public.jc_admins (
  email text primary key
);

alter table public.jc_sessions enable row level security;
alter table public.jc_players enable row level security;
alter table public.jc_player_secrets enable row level security;
alter table public.jc_admins enable row level security;

create or replace function public.jc_is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.jc_admins a
    where lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

drop policy if exists jc_sessions_read on public.jc_sessions;
drop policy if exists jc_sessions_admin_insert on public.jc_sessions;
drop policy if exists jc_sessions_admin_update on public.jc_sessions;
drop policy if exists jc_sessions_admin_delete on public.jc_sessions;
drop policy if exists jc_players_read on public.jc_players;
drop policy if exists jc_players_admin_delete on public.jc_players;
drop policy if exists jc_admins_self_read on public.jc_admins;

-- Semua orang boleh melihat sesi & balapan; hanya admin yang mengubah sesi.
create policy jc_sessions_read on public.jc_sessions for select to anon, authenticated using (true);
create policy jc_sessions_admin_insert on public.jc_sessions for insert to authenticated with check (public.jc_is_admin());
create policy jc_sessions_admin_update on public.jc_sessions for update to authenticated using (public.jc_is_admin()) with check (public.jc_is_admin());
create policy jc_sessions_admin_delete on public.jc_sessions for delete to authenticated using (public.jc_is_admin());

create policy jc_players_read on public.jc_players for select to anon, authenticated using (true);
create policy jc_players_admin_delete on public.jc_players for delete to authenticated using (public.jc_is_admin());

create policy jc_admins_self_read on public.jc_admins for select to authenticated
  using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

-- Peserta bergabung dengan kode kelas 6 digit
create or replace function public.jc_join(p_code text, p_name text)
returns table (player_id uuid, token uuid, session_id uuid, session_status text, session_title text)
language plpgsql security definer set search_path = ''
as $$
declare
  s public.jc_sessions;
  v_name text := btrim(coalesce(p_name, ''));
  v_pid uuid;
  v_tok uuid;
begin
  if char_length(v_name) < 1 or char_length(v_name) > 40 then
    raise exception 'Nama harus 1-40 karakter';
  end if;
  select * into s from public.jc_sessions where code = btrim(p_code);
  if not found then
    raise exception 'Kode kelas tidak ditemukan';
  end if;
  if s.status = 'ended' then
    raise exception 'Sesi ini sudah ditutup admin';
  end if;
  if (select count(*) from public.jc_players p where p.session_id = s.id) >= 300 then
    raise exception 'Kelas sudah penuh';
  end if;
  insert into public.jc_players (session_id, name, status)
    values (s.id, v_name, case when s.status = 'live' then 'playing' else 'lobby' end)
    returning id into v_pid;
  insert into public.jc_player_secrets (player_id) values (v_pid)
    returning jc_player_secrets.token into v_tok;
  return query select v_pid, v_tok, s.id, s.status, s.title;
end;
$$;

-- Peserta mengirim progres live (dicek dengan token rahasia)
create or replace function public.jc_update(
  p_player uuid, p_token uuid,
  p_stage int, p_progress int, p_omzet bigint, p_combo int, p_max_combo int,
  p_rep numeric, p_badges int, p_status text
)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (select 1 from public.jc_player_secrets t where t.player_id = p_player and t.token = p_token) then
    raise exception 'Akses ditolak';
  end if;
  update public.jc_players set
    stage = least(greatest(coalesce(p_stage,0),0),6),
    progress = least(greatest(coalesce(p_progress,0),0),16),
    omzet = least(greatest(coalesce(p_omzet,0),0),1000000000),
    combo = least(greatest(coalesce(p_combo,1),1),100),
    max_combo = least(greatest(coalesce(p_max_combo,1),1),100),
    rep = least(greatest(coalesce(p_rep,5),0),5),
    badges = least(greatest(coalesce(p_badges,0),0),4),
    status = case when p_status in ('lobby','playing','done') then p_status else status end,
    finished_at = case when p_status = 'done' and finished_at is null then now() else finished_at end,
    updated_at = now()
  where id = p_player;
end;
$$;

revoke all on function public.jc_join(text, text) from public;
revoke all on function public.jc_update(uuid, uuid, int, int, bigint, int, int, numeric, int, text) from public;
revoke all on function public.jc_is_admin() from public;
grant execute on function public.jc_join(text, text) to anon, authenticated;
grant execute on function public.jc_update(uuid, uuid, int, int, bigint, int, int, numeric, int, text) to anon, authenticated;
grant execute on function public.jc_is_admin() to authenticated;

-- Aktifkan realtime agar balapan bergerak langsung
do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='jc_sessions') then
    alter publication supabase_realtime add table public.jc_sessions;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname='supabase_realtime' and tablename='jc_players') then
    alter publication supabase_realtime add table public.jc_players;
  end if;
end $$;

-- =====================================================================
--  LANGKAH TERAKHIR: daftarkan email ADMIN kamu.
--  1) Authentication → Users → Add user → Create new user
--     (isi email + password, centang "Auto Confirm User").
--  2) Ganti email di bawah dengan email tadi, lalu jalankan baris ini:
-- =====================================================================
-- insert into public.jc_admins (email) values ('emailkamu@gmail.com');

-- =====================================================================
--  UPDATE v2 (Desember 2026): pengaturan room + karakter peserta
--  (Sudah diterapkan di project gogame. Jalankan bagian ini hanya
--   kalau memasang di project Supabase lain.)
-- =====================================================================
alter table public.jc_sessions
  add column if not exists settings jsonb not null default '{}'::jsonb;
alter table public.jc_sessions drop constraint if exists jc_sessions_settings_size;
alter table public.jc_sessions add constraint jc_sessions_settings_size
  check (jsonb_typeof(settings) = 'object' and pg_column_size(settings) < 4000);

alter table public.jc_players
  add column if not exists avatar text not null default 'peci';
alter table public.jc_players drop constraint if exists jc_players_avatar_format;
alter table public.jc_players add constraint jc_players_avatar_format
  check (avatar ~ '^[a-z0-9-]{1,20}$');

create or replace function public.jc_set_avatar(p_player uuid, p_token uuid, p_avatar text)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not exists (select 1 from public.jc_player_secrets t where t.player_id = p_player and t.token = p_token) then
    raise exception 'Akses ditolak';
  end if;
  if p_avatar !~ '^[a-z0-9-]{1,20}$' then
    raise exception 'Karakter tidak valid';
  end if;
  update public.jc_players set avatar = p_avatar, updated_at = now() where id = p_player;
end;
$$;
revoke all on function public.jc_set_avatar(uuid, uuid, text) from public;
grant execute on function public.jc_set_avatar(uuid, uuid, text) to anon, authenticated;

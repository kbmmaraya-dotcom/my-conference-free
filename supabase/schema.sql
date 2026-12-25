-- Run once in Supabase SQL Editor.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 email text,
 role text not null default 'user' check (role in ('user','admin')),
 created_at timestamptz not null default now()
);
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
 insert into public.profiles(id,email,role) values(new.id,new.email,'user')
 on conflict(id) do update set email=excluded.email;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
 for each row execute procedure public.handle_new_user();

create table if not exists public.meetings (
 id uuid primary key default gen_random_uuid(),
 room_code text unique not null,
 created_by uuid not null references auth.users(id) on delete cascade,
 title text not null default 'Meeting',
 created_at timestamptz not null default now()
);
create table if not exists public.meeting_invites (
 id uuid primary key default gen_random_uuid(),
 meeting_id uuid not null references public.meetings(id) on delete cascade,
 invited_email text not null,
 token_hash text not null unique,
 expires_at timestamptz not null,
 used_at timestamptz,
 created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.meetings enable row level security;
alter table public.meeting_invites enable row level security;

create policy "Users can read own profile" on public.profiles for select to authenticated using(id=auth.uid());
create policy "Creators read own meetings" on public.meetings for select to authenticated using(created_by=auth.uid());
create policy "Users create own meetings" on public.meetings for insert to authenticated with check(created_by=auth.uid());
create policy "Creators update own meetings" on public.meetings for update to authenticated using(created_by=auth.uid()) with check(created_by=auth.uid());
create policy "Creators delete own meetings" on public.meetings for delete to authenticated using(created_by=auth.uid());
create policy "Creators read own invites" on public.meeting_invites for select to authenticated using(exists(select 1 from public.meetings m where m.id=meeting_id and m.created_by=auth.uid()));
create policy "Creators create invites" on public.meeting_invites for insert to authenticated with check(exists(select 1 from public.meetings m where m.id=meeting_id and m.created_by=auth.uid()));
create policy "Creators revoke invites" on public.meeting_invites for delete to authenticated using(exists(select 1 from public.meetings m where m.id=meeting_id and m.created_by=auth.uid()));
-- Invite token updates are performed through a privileged server-side function in a hardened production deployment.
-- Do not expose SUPABASE_SERVICE_ROLE_KEY to the browser.

-- FIRST ADMIN: after creating your own account, replace YOUR_AUTH_USER_UUID with that user's auth.users id:
-- update public.profiles set role='admin' where id='YOUR_AUTH_USER_UUID';

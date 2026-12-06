-- SHREE KRUPA SETU KENDRA
-- Run this entire script in Supabase Dashboard > SQL Editor.
-- Storage bucket is private. Never make customer documents public.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  mobile text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text not null unique,
  customer_id uuid not null references auth.users(id) on delete cascade,
  customer_name text not null,
  mobile text not null,
  service_id text not null,
  message text,
  status text not null default 'pending' check (status in ('pending','processing','completed','rejected')),
  amount numeric(10,2) not null default 0,
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid','partial','paid')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.request_documents (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.service_requests(id) on delete cascade,
  customer_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  storage_path text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer
set search_path = public
as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists service_requests_updated_at on public.service_requests;
create trigger service_requests_updated_at before update on public.service_requests
for each row execute procedure public.set_updated_at();

-- Create a profile whenever a customer signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles(id, full_name, mobile)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'mobile')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.service_requests enable row level security;
alter table public.request_documents enable row level security;
alter table public.feedback enable row level security;

-- Profiles: users can read/update their own profile; admin can read all.
drop policy if exists "profile self read" on public.profiles;
create policy "profile self read" on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());
drop policy if exists "profile self update" on public.profiles;
create policy "profile self update" on public.profiles for update to authenticated
using (id = auth.uid()) with check (id = auth.uid() and role = 'customer');

-- Requests: customers see their own requests; admin can see/manage all.
drop policy if exists "customer create own request" on public.service_requests;
create policy "customer create own request" on public.service_requests for insert to authenticated
with check (customer_id = auth.uid());
drop policy if exists "customer read own request or admin" on public.service_requests;
create policy "customer read own request or admin" on public.service_requests for select to authenticated
using (customer_id = auth.uid() or public.is_admin());
drop policy if exists "admin update requests" on public.service_requests;
create policy "admin update requests" on public.service_requests for update to authenticated
using (public.is_admin()) with check (public.is_admin());

-- Documents: customer can add/read own document metadata; admin can read all.
drop policy if exists "customer insert own document metadata" on public.request_documents;
create policy "customer insert own document metadata" on public.request_documents for insert to authenticated
with check (customer_id = auth.uid() and exists (
  select 1 from public.service_requests r where r.id = request_id and r.customer_id = auth.uid()
));
drop policy if exists "customer read own document metadata or admin" on public.request_documents;
create policy "customer read own document metadata or admin" on public.request_documents for select to authenticated
using (customer_id = auth.uid() or public.is_admin());

-- Feedback: customers can submit and read their own feedback; admin can read all.
drop policy if exists "customer submit feedback" on public.feedback;
create policy "customer submit feedback" on public.feedback for insert to authenticated
with check (customer_id = auth.uid());
drop policy if exists "customer read feedback or admin" on public.feedback;
create policy "customer read feedback or admin" on public.feedback for select to authenticated
using (customer_id = auth.uid() or public.is_admin());

-- Private storage bucket for customer uploads.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('customer-documents', 'customer-documents', false, 5242880, array['application/pdf','image/jpeg','image/png'])
on conflict (id) do update set public = false, file_size_limit = 5242880,
allowed_mime_types = array['application/pdf','image/jpeg','image/png'];

drop policy if exists "customer upload own files" on storage.objects;
create policy "customer upload own files" on storage.objects for insert to authenticated
with check (
  bucket_id = 'customer-documents'
  and (storage.foldername(name))[1] = auth.uid()::text
);

drop policy if exists "customer read own files or admin" on storage.objects;
create policy "customer read own files or admin" on storage.objects for select to authenticated
using (
  bucket_id = 'customer-documents'
  and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin())
);

-- IMPORTANT: after creating the owner's account, promote that account manually:
-- update public.profiles set role = 'admin' where id = 'OWNER_AUTH_USER_UUID';
-- Never expose a service_role key in frontend code.

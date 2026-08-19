-- Run this once in the Supabase SQL Editor before using the app.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  city text,
  state text,
  user_type text not null check (user_type in ('bhakt', 'pandit')) default 'bhakt',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  bhakt_id uuid not null references public.profiles(id) on delete cascade,
  -- Text preserves compatibility with the app's existing seeded/mock pandit IDs.
  pandit_id text not null,
  puja_id integer not null,
  booking_date date not null,
  booking_time text not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  amount numeric(10, 2) not null check (amount >= 0),
  location text not null,
  address text,
  notes text,
  is_online boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;

create policy "profiles are readable by signed-in users" on public.profiles
  for select to authenticated using (true);
create policy "users can update their own profile" on public.profiles
  for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "users can see their own bookings" on public.bookings
  for select to authenticated using (auth.uid() = bhakt_id or pandit_id = auth.uid()::text);
create policy "bhakts can create their own bookings" on public.bookings
  for insert to authenticated with check (auth.uid() = bhakt_id);
create policy "booking participants can update bookings" on public.bookings
  for update to authenticated using (auth.uid() = bhakt_id or pandit_id = auth.uid()::text)
  with check (auth.uid() = bhakt_id or pandit_id = auth.uid()::text);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, phone, city, state, user_type)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'phone', ''),
    coalesce(new.raw_user_meta_data->>'city', ''),
    coalesce(new.raw_user_meta_data->>'state', ''),
    coalesce(new.raw_user_meta_data->>'user_type', 'bhakt')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users for each row execute procedure public.handle_new_user();

-- Guest bookings + pandit authorization fields

alter table public.profiles
  add column if not exists authorization_status text
    check (authorization_status in ('none', 'pending', 'approved', 'rejected'))
    default 'none',
  add column if not exists pandit_experience integer,
  add column if not exists pandit_specializations text[],
  add column if not exists pandit_about text,
  add column if not exists profile_image_url text,
  add column if not exists cover_image_url text;

-- Pandits start unverified; onboarding sets status to 'pending'
create or replace function public.set_pandit_auth_status()
returns trigger language plpgsql as $$
begin
  if new.user_type = 'pandit' and new.authorization_status is null then
    new.authorization_status := 'none';
  end if;
  return new;
end;
$$;

drop trigger if exists set_pandit_auth_on_profile on public.profiles;
create trigger set_pandit_auth_on_profile
  before insert or update on public.profiles
  for each row execute procedure public.set_pandit_auth_status();

-- Allow guest bookings (nullable bhakt_id)
alter table public.bookings
  alter column bhakt_id drop not null;

alter table public.bookings
  add column if not exists guest_name text,
  add column if not exists guest_email text,
  add column if not exists guest_phone text;

alter table public.bookings
  add constraint bookings_has_customer check (
    bhakt_id is not null
    or (guest_name is not null and guest_email is not null and guest_phone is not null)
  );

-- Guest booking policies
create policy "guests can create bookings" on public.bookings
  for insert to anon, authenticated
  with check (
    (auth.uid() is not null and auth.uid() = bhakt_id)
    or (bhakt_id is null and guest_email is not null)
  );

drop policy if exists "bhakts can create their own bookings" on public.bookings;

-- Guests can read their own booking during checkout (by id, no auth)
create policy "anyone can read booking by id for payment" on public.bookings
  for select to anon, authenticated
  using (true);

-- ============================================================================
-- FORTUNE NEST — OWNER BOOKING MANAGEMENT SYSTEM (PostgreSQL / Supabase)
-- ============================================================================
-- 1. Enables btree_gist for database-level non-overlapping booking constraints
-- 2. Restricts all reads/writes to the single authorized owner via RLS
-- 3. Preconfigures the 3 verified accommodation categories (verify unit count
--    before adding additional independently bookable units)
-- ============================================================================

create extension if not exists btree_gist;

-- ----------------------------------------------------------------------------
-- 1. Single Authorized Owner Registry
-- After creating your single owner user in Supabase Auth (Authentication -> Users),
-- insert their UUID once via the Supabase SQL Editor:
--   insert into public.authorized_owners (user_id, email)
--   values ('Y709aae08-96bc-41e2-89c9-a5d0739d5838', 'fortunenestvythiri@gmail.com');
-- ----------------------------------------------------------------------------
create table if not exists public.authorized_owners (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.authorized_owners enable row level security;

create or replace function public.is_authorized_owner()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.authorized_owners
    where user_id = auth.uid()
  );
$$;

drop policy if exists "Owner can view own owner record" on public.authorized_owners;
create policy "Owner can view own owner record"
  on public.authorized_owners
  for select
  to authenticated
  using (user_id = auth.uid());

-- ----------------------------------------------------------------------------
-- 2. Accommodations / Bookable Units
-- ----------------------------------------------------------------------------
create table if not exists public.accommodations (
  id uuid primary key default gen_random_uuid(),
  room_code text not null unique,
  slug text not null unique,
  room_name text not null,
  category text not null,
  max_occupancy integer not null check (max_occupancy > 0),
  standard_tariff numeric(10, 2) not null default 0 check (standard_tariff >= 0),
  weekend_tariff numeric(10, 2) check (weekend_tariff is null or weekend_tariff >= 0),
  is_active boolean not null default true,
  maintenance_status text not null default 'operational'
    check (maintenance_status in ('operational', 'maintenance', 'blocked')),
  description text not null default '',
  cover_photo text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.accommodations enable row level security;

drop policy if exists "Only authorized owner manages accommodations" on public.accommodations;
create policy "Only authorized owner manages accommodations"
  on public.accommodations
  for all
  to authenticated
  using (public.is_authorized_owner())
  with check (public.is_authorized_owner());

-- Pre-seed the 3 verified Fortune Nest accommodation categories
-- Owner note: verify the actual number of independently bookable units
-- under each category before adding extra unit rows.
insert into public.accommodations (
  room_code, slug, room_name, category, max_occupancy,
  standard_tariff, weekend_tariff, is_active, maintenance_status,
  description, cover_photo, sort_order
) values
  (
    'FN-AFC-01',
    'a-frame-cottage',
    'A-Frame Cottage',
    'A-Frame Cottage',
    3,
    0,
    null,
    true,
    'operational',
    'Signature A-frame cottage accommodating up to 3 guests with twin bed downstairs and an upstairs single-bed sky-view loft.',
    '/images/property-exterior-deck.jpg',
    1
  ),
  (
    'FN-VFV-01',
    'valley-forest-view-cottage',
    'Valley Forest View Cottage',
    'Forest View Cottage',
    2,
    0,
    null,
    true,
    'operational',
    'Queen-sized bed cottage with full glass sliding door opening to a private forest-view balcony.',
    '/images/valley-bedroom-balcony.jpg',
    2
  ),
  (
    'FN-SR-01',
    'suite-room',
    'Suite Room',
    'Valley View Suite',
    2,
    0,
    null,
    true,
    'operational',
    'Twin-bed suite room featuring a sunlit bay window overlooking the Vythiri valley.',
    '/images/room-cozy-suite.jpg',
    3
  )
on conflict (room_code) do nothing;

-- ----------------------------------------------------------------------------
-- 3. Bookings & Enquiries
-- ----------------------------------------------------------------------------
create sequence if not exists public.booking_ref_seq start 1001;

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_ref text not null unique default (
    'FN-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.booking_ref_seq')::text, 4, '0')
  ),
  accommodation_id uuid not null references public.accommodations(id) on delete restrict,
  guest_name text not null check (length(trim(guest_name)) > 0),
  phone text not null check (length(trim(phone)) > 0),
  email text,
  adults integer not null default 1 check (adults >= 1),
  children integer not null default 0 check (children >= 0),
  check_in date not null,
  check_out date not null,
  status text not null default 'enquiry'
    check (status in (
      'enquiry',
      'hold',
      'confirmed',
      'checked_in',
      'checked_out',
      'cancelled',
      'no_show',
      'maintenance'
    )),
  source text not null default 'manual'
    check (source in ('manual', 'website_enquiry', 'whatsapp', 'phone')),
  total_amount numeric(10, 2) not null default 0 check (total_amount >= 0),
  advance_paid numeric(10, 2) not null default 0 check (advance_paid >= 0),
  payment_notes text not null default '',
  notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint bookings_dates_valid check (check_out > check_in)
);

-- Transactional database-level overlap constraint:
-- Checkout is treated as exclusive [check_in, check_out), so another guest
-- can check in on the exact same date as a previous guest's check_out.
alter table public.bookings
  drop constraint if exists bookings_no_overlap_active;

alter table public.bookings
  add constraint bookings_no_overlap_active
  exclude using gist (
    accommodation_id with =,
    daterange(check_in, check_out, '[)') with &&
  )
  where (status in ('confirmed', 'checked_in', 'hold', 'maintenance'));

create index if not exists idx_bookings_dates on public.bookings (check_in, check_out);
create index if not exists idx_bookings_status on public.bookings (status);

alter table public.bookings enable row level security;

drop policy if exists "Only authorized owner manages bookings" on public.bookings;
create policy "Only authorized owner manages bookings"
  on public.bookings
  for all
  to authenticated
  using (public.is_authorized_owner())
  with check (public.is_authorized_owner());

-- ----------------------------------------------------------------------------
-- 4. Booking Status & Audit History
-- ----------------------------------------------------------------------------
create table if not exists public.booking_history (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  previous_status text,
  new_status text not null,
  changed_by uuid references auth.users(id),
  note text not null default '',
  changed_at timestamptz not null default now()
);

alter table public.booking_history enable row level security;

drop policy if exists "Only authorized owner reads booking history" on public.booking_history;
create policy "Only authorized owner reads booking history"
  on public.booking_history
  for all
  to authenticated
  using (public.is_authorized_owner())
  with check (public.is_authorized_owner());

create or replace function public.log_booking_status_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at := now();
  if tg_op = 'INSERT' then
    insert into public.booking_history (booking_id, previous_status, new_status, changed_by, note)
    values (new.id, null, new.status, auth.uid(), 'Booking created');
  elsif old.status is distinct from new.status then
    insert into public.booking_history (booking_id, previous_status, new_status, changed_by, note)
    values (new.id, old.status, new.status, auth.uid(), 'Status updated');
  end if;
  return new;
end;
$$;

drop trigger if exists trg_log_booking_status_change on public.bookings;
create trigger trg_log_booking_status_change
  before insert or update on public.bookings
  for each row
  execute function public.log_booking_status_change();

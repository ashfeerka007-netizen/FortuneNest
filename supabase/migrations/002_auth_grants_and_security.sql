-- ============================================================================
-- FORTUNE NEST — AUTH GRANTS, PRIVATE SCHEMA & SECURITY HARDENING
-- ============================================================================
-- 1. Moves btree_gist out of the exposed public schema into extensions
-- 2. Applies least-privilege Data API grants (anon has no access; authenticated
--    gets only required DML; booking_history is read-only for clients)
-- 3. Moves helper and trigger functions into non-exposed private schema and
--    switches is_authorized_owner() to SECURITY INVOKER
-- 4. Fixes auth_rls_initplan by wrapping auth.uid() / helper calls in (select ...)
-- 5. Splits bookings triggers so AFTER INSERT writes booking_history cleanly
-- 6. Adds covering indexes for booking_history foreign keys
-- ============================================================================

-- 1. Move btree_gist extension out of exposed public schema
alter extension btree_gist set schema extensions;

-- 2. Create private non-exposed schema for helper & trigger functions
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
grant usage on schema private to authenticated;

-- 3. Least-privilege Data API grants
revoke all on table public.authorized_owners, public.accommodations, public.bookings, public.booking_history from anon, authenticated;
grant select on table public.authorized_owners to authenticated;
grant select, insert, update on table public.accommodations to authenticated;
grant select, insert, update on table public.bookings to authenticated;
grant select on table public.booking_history to authenticated;
grant usage, select on sequence public.booking_ref_seq to authenticated;

-- 4. Security-invoker authorization helper in private schema (respects authorized_owners RLS)
create or replace function private.is_authorized_owner()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (
    select 1
    from public.authorized_owners
    where user_id = (select auth.uid())
  );
$$;

revoke execute on function private.is_authorized_owner() from public, anon;
grant execute on function private.is_authorized_owner() to authenticated;

-- 5. Recreate RLS policies using initplan-friendly (select ...) wrappers
drop policy if exists "Owner can view own owner record" on public.authorized_owners;
create policy "Owner can view own owner record"
  on public.authorized_owners
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Only authorized owner manages accommodations" on public.accommodations;
create policy "Only authorized owner manages accommodations"
  on public.accommodations
  for all
  to authenticated
  using ((select private.is_authorized_owner()))
  with check ((select private.is_authorized_owner()));

drop policy if exists "Only authorized owner manages bookings" on public.bookings;
create policy "Only authorized owner manages bookings"
  on public.bookings
  for all
  to authenticated
  using ((select private.is_authorized_owner()))
  with check ((select private.is_authorized_owner()));

drop policy if exists "Only authorized owner reads booking history" on public.booking_history;
create policy "Only authorized owner reads booking history"
  on public.booking_history
  for select
  to authenticated
  using ((select private.is_authorized_owner()));

-- 6. Split bookings triggers:
--    BEFORE INSERT/UPDATE sets updated_at (security invoker)
--    AFTER INSERT/UPDATE inserts booking_history row (avoids FK violation on INSERT; tamper-proof)
create or replace function private.set_booking_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke execute on function private.set_booking_updated_at() from public, anon, authenticated;

create or replace function private.log_booking_status_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.booking_history (booking_id, previous_status, new_status, changed_by, note)
    values (new.id, null, new.status, (select auth.uid()), 'Booking created');
  elsif old.status is distinct from new.status then
    insert into public.booking_history (booking_id, previous_status, new_status, changed_by, note)
    values (new.id, old.status, new.status, (select auth.uid()), 'Status updated');
  end if;
  return new;
end;
$$;

revoke execute on function private.log_booking_status_change() from public, anon, authenticated;

drop trigger if exists trg_log_booking_status_change on public.bookings;
drop trigger if exists trg_bookings_set_updated_at on public.bookings;

create trigger trg_bookings_set_updated_at
  before insert or update on public.bookings
  for each row
  execute function private.set_booking_updated_at();

create trigger trg_log_booking_status_change
  after insert or update on public.bookings
  for each row
  execute function private.log_booking_status_change();

-- 7. Remove previously exposed SECURITY DEFINER functions from public schema
drop function if exists public.is_authorized_owner();
drop function if exists public.log_booking_status_change();

-- 8. Covering indexes for foreign keys on booking_history
create index if not exists idx_booking_history_booking_id on public.booking_history (booking_id);
create index if not exists idx_booking_history_changed_by on public.booking_history (changed_by);

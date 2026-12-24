import { CalendarPlus, IndianRupee, LogIn, LogOut } from 'lucide-react';
import { BOOKING_STATUS_META, type AdminAccommodation, type BookingRecord } from '../types';

interface DashboardHomeProps {
  rooms: AdminAccommodation[];
  bookings: BookingRecord[];
  onAddBooking: () => void;
  onOpenBooking: (booking: BookingRecord) => void;
}

function getTodayStr(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function DashboardHome({
  rooms,
  bookings,
  onAddBooking,
  onOpenBooking,
}: DashboardHomeProps) {
  const today = getTodayStr();
  const currentMonthPrefix = today.slice(0, 7);

  const activeRooms = rooms.filter((r) => r.is_active);
  const arrivalsToday = bookings.filter(
    (b) => b.check_in === today && (b.status === 'confirmed' || b.status === 'checked_in')
  );
  const departuresToday = bookings.filter(
    (b) => b.check_out === today && (b.status === 'checked_in' || b.status === 'confirmed')
  );
  const occupiedRoomIds = new Set(
    bookings
      .filter(
        (b) =>
          (b.status === 'checked_in' || b.status === 'confirmed') &&
          b.check_in <= today &&
          b.check_out > today
      )
      .map((b) => b.accommodation_id)
  );
  const blockedOrMaintIds = new Set(
    activeRooms
      .filter((r) => r.maintenance_status !== 'operational')
      .map((r) => r.id)
  );
  const availableCount = activeRooms.filter(
    (r) => !occupiedRoomIds.has(r.id) && !blockedOrMaintIds.has(r.id)
  ).length;

  const pendingEnquiries = bookings.filter((b) => b.status === 'enquiry' || b.status === 'hold');
  const upcomingBookings = bookings
    .filter(
      (b) =>
        b.check_in > today &&
        (b.status === 'confirmed' || b.status === 'hold' || b.status === 'enquiry')
    )
    .slice(0, 6);

  const revenueBookings = bookings.filter(
    (b) => b.status === 'confirmed' || b.status === 'checked_in' || b.status === 'checked_out'
  );
  const advanceReceived = revenueBookings.reduce((sum, b) => sum + Number(b.advance_paid || 0), 0);
  const outstandingPayments = revenueBookings.reduce(
    (sum, b) => sum + Math.max(0, Number(b.total_amount || 0) - Number(b.advance_paid || 0)),
    0
  );
  const monthlyRevenue = revenueBookings
    .filter((b) => b.check_in.startsWith(currentMonthPrefix))
    .reduce((sum, b) => sum + Number(b.total_amount || 0), 0);

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#073D25] sm:text-3xl">
            Today at Fortune Nest
          </h2>
          <p className="text-xs text-[#073D25]/70">Overview for {today}</p>
        </div>
        <button
          type="button"
          onClick={onAddBooking}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#073D25] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E5] shadow-sm hover:bg-[#0B5134] cursor-pointer"
        >
          <CalendarPlus className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
          Add Booking
        </button>
      </div>

      {/* Key Operational Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#073D25]/65">
            Today&apos;s Arrivals
          </p>
          <p className="mt-1 font-serif text-3xl font-semibold text-[#073D25]">
            {arrivalsToday.length}
          </p>
        </div>
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#073D25]/65">
            Today&apos;s Departures
          </p>
          <p className="mt-1 font-serif text-3xl font-semibold text-[#073D25]">
            {departuresToday.length}
          </p>
        </div>
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#073D25]/65">
            Occupied Rooms
          </p>
          <p className="mt-1 font-serif text-3xl font-semibold text-[#0B5134]">
            {occupiedRoomIds.size}
          </p>
        </div>
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#073D25]/65">
            Available Rooms
          </p>
          <p className="mt-1 font-serif text-3xl font-semibold text-[#72A83B]">
            {availableCount}
          </p>
        </div>
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#073D25]/65">
            Pending Enquiries
          </p>
          <p className="mt-1 font-serif text-3xl font-semibold text-amber-700">
            {pendingEnquiries.length}
          </p>
        </div>
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#073D25]/65">
            Upcoming Stays
          </p>
          <p className="mt-1 font-serif text-3xl font-semibold text-[#073D25]">
            {upcomingBookings.length}
          </p>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#073D25]/70">
            <IndianRupee className="h-3.5 w-3.5 text-[#72A83B]" aria-hidden="true" />
            <span>Advance Payments Received</span>
          </div>
          <p className="mt-1.5 font-serif text-2xl font-semibold text-[#073D25]">
            {formatInr(advanceReceived)}
          </p>
        </div>
        <div className="rounded-md border border-[#073D25]/12 bg-white p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#073D25]/70">
            <IndianRupee className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
            <span>Outstanding Payments</span>
          </div>
          <p className="mt-1.5 font-serif text-2xl font-semibold text-amber-800">
            {formatInr(outstandingPayments)}
          </p>
        </div>
        <div className="rounded-md border border-[#073D25]/12 bg-[#073D25] p-4 text-white">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D9AD32]">
            <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Monthly Booking Revenue</span>
          </div>
          <p className="mt-1.5 font-serif text-2xl font-semibold">
            {formatInr(monthlyRevenue)}
          </p>
        </div>
      </div>

      {/* Compact Room Status Overview */}
      <div className="rounded-md border border-[#073D25]/12 bg-white p-5">
        <h3 className="font-serif text-xl font-semibold text-[#073D25]">
          Room Status Overview
        </h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {rooms.map((room) => {
            const isOccupied = occupiedRoomIds.has(room.id);
            const statusText = !room.is_active
              ? 'Inactive'
              : room.maintenance_status !== 'operational'
                ? room.maintenance_status
                : isOccupied
                  ? 'Occupied'
                  : 'Available';
            const badgeClass =
              statusText === 'Available'
                ? 'bg-emerald-100 text-emerald-900'
                : statusText === 'Occupied'
                  ? 'bg-[#073D25] text-[#D9AD32]'
                  : 'bg-zinc-200 text-zinc-800';

            return (
              <div
                key={room.id}
                className="flex items-center justify-between rounded-sm border border-[#073D25]/12 bg-[#F7F2E5]/45 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[#073D25]">{room.room_name}</p>
                  <p className="text-[11px] text-[#073D25]/70">
                    {room.room_code} • Max {room.max_occupancy}
                  </p>
                </div>
                <span
                  className={`rounded-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${badgeClass}`}
                >
                  {statusText}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Arrivals / Departures / Upcoming */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-md border border-[#073D25]/12 bg-white p-5 space-y-4">
          <h3 className="flex items-center gap-2 font-serif text-xl font-semibold text-[#073D25]">
            <LogIn className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
            Today&apos;s Arrivals &amp; Departures
          </h3>
          {arrivalsToday.length === 0 && departuresToday.length === 0 ? (
            <p className="text-xs text-[#073D25]/65">No arrivals or departures scheduled for today.</p>
          ) : (
            <div className="space-y-2">
              {arrivalsToday.map((b) => (
                <button
                  key={`arr-${b.id}`}
                  type="button"
                  onClick={() => onOpenBooking(b)}
                  className="flex w-full items-center justify-between rounded-sm border border-[#073D25]/10 bg-[#F7F2E5]/50 px-3.5 py-2.5 text-left text-xs hover:bg-[#F7F2E5] cursor-pointer"
                >
                  <div>
                    <p className="font-semibold text-[#073D25]">Arrival: {b.guest_name}</p>
                    <p className="text-[#073D25]/70">{b.booking_ref} • {b.phone}</p>
                  </div>
                  <span className="rounded-sm bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-900">
                    Check-in
                  </span>
                </button>
              ))}
              {departuresToday.map((b) => (
                <button
                  key={`dep-${b.id}`}
                  type="button"
                  onClick={() => onOpenBooking(b)}
                  className="flex w-full items-center justify-between rounded-sm border border-[#073D25]/10 bg-[#F7F2E5]/50 px-3.5 py-2.5 text-left text-xs hover:bg-[#F7F2E5] cursor-pointer"
                >
                  <div>
                    <p className="font-semibold text-[#073D25]">Departure: {b.guest_name}</p>
                    <p className="text-[#073D25]/70">{b.booking_ref} • {b.phone}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-sm bg-slate-200 px-2 py-0.5 font-semibold text-slate-800">
                    <LogOut className="h-3 w-3" aria-hidden="true" />
                    Check-out
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-md border border-[#073D25]/12 bg-white p-5 space-y-4">
          <h3 className="font-serif text-xl font-semibold text-[#073D25]">
            Upcoming Bookings &amp; Enquiries
          </h3>
          {upcomingBookings.length === 0 ? (
            <p className="text-xs text-[#073D25]/65">No upcoming bookings yet.</p>
          ) : (
            <div className="space-y-2">
              {upcomingBookings.map((b) => {
                const meta = BOOKING_STATUS_META[b.status];
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onOpenBooking(b)}
                    className="flex w-full items-center justify-between rounded-sm border border-[#073D25]/10 bg-[#F7F2E5]/50 px-3.5 py-2.5 text-left text-xs hover:bg-[#F7F2E5] cursor-pointer"
                  >
                    <div>
                      <p className="font-semibold text-[#073D25]">{b.guest_name}</p>
                      <p className="text-[#073D25]/70">
                        {b.check_in} → {b.check_out} • {b.booking_ref}
                      </p>
                    </div>
                    <span
                      className={`rounded-sm border px-2 py-0.5 text-[10px] font-semibold uppercase ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { CalendarPlus, Search } from 'lucide-react';
import {
  BOOKING_STATUS_META,
  type AdminAccommodation,
  type BookingRecord,
  type BookingStatus,
} from '../types';

interface BookingListProps {
  rooms: AdminAccommodation[];
  bookings: BookingRecord[];
  onAddBooking: () => void;
  onSelectBooking: (booking: BookingRecord) => void;
}

export function BookingList({
  rooms,
  bookings,
  onAddBooking,
  onSelectBooking,
}: BookingListProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');

  const roomMap = useMemo(() => {
    const map = new Map<string, string>();
    rooms.forEach((r) => map.set(r.id, r.room_name));
    return map;
  }, [rooms]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (statusFilter !== 'all' && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.guest_name.toLowerCase().includes(q) ||
        b.booking_ref.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q)
      );
    });
  }, [bookings, search, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#073D25] sm:text-3xl">
            Bookings &amp; Enquiries
          </h2>
          <p className="text-xs text-[#073D25]/75">
            Convert enquiries, confirm stays, record advances, and manage check-in/out.
          </p>
        </div>
        <button
          type="button"
          onClick={onAddBooking}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#073D25] px-5 text-xs font-semibold uppercase tracking-wider text-[#F7F2E5] hover:bg-[#0B5134] cursor-pointer"
        >
          <CalendarPlus className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
          Add Booking
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#073D25]/50"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by guest name, phone, or booking ref..."
            className="min-h-[42px] w-full rounded-sm border border-[#073D25]/20 bg-white pl-9 pr-3 text-sm"
          />
        </div>
        <select
          aria-label="Filter bookings by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
          className="min-h-[42px] rounded-sm border border-[#073D25]/20 bg-white px-3 text-sm"
        >
          <option value="all">All Statuses</option>
          {Object.entries(BOOKING_STATUS_META).map(([key, meta]) => (
            <option key={key} value={key}>
              {meta.label}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-md border border-[#073D25]/12 bg-white p-8 text-center text-sm text-[#073D25]/70">
          No bookings match your current filter.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => {
            const meta = BOOKING_STATUS_META[b.status];
            const balance = Math.max(0, Number(b.total_amount || 0) - Number(b.advance_paid || 0));
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => onSelectBooking(b)}
                className="flex w-full flex-col gap-2 rounded-md border border-[#073D25]/12 bg-white p-4 text-left shadow-sm transition-colors hover:border-[#073D25]/35 sm:flex-row sm:items-center sm:justify-between cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-[#0B5134]">{b.booking_ref}</span>
                    <span
                      className={`rounded-sm border px-2 py-0.5 text-[10px] font-semibold uppercase ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                  </div>
                  <p className="font-serif text-xl font-semibold text-[#073D25]">
                    {b.guest_name}
                  </p>
                  <p className="text-xs text-[#073D25]/75">
                    {roomMap.get(b.accommodation_id) || 'Room'} • {b.check_in} → {b.check_out} •{' '}
                    {b.phone}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#073D25]/10 pt-2 text-xs sm:border-t-0 sm:pt-0 sm:text-right">
                  <div>
                    <p className="text-[#073D25]/65">
                      Total: ₹{b.total_amount} • Adv: ₹{b.advance_paid}
                    </p>
                    <p className="font-semibold text-[#073D25]">Balance: ₹{balance}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

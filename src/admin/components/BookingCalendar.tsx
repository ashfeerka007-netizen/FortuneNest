import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BOOKING_STATUS_META, type AdminAccommodation, type BookingRecord } from '../types';

interface BookingCalendarProps {
  rooms: AdminAccommodation[];
  bookings: BookingRecord[];
  onCreateAtCell: (roomId: string, dateStr: string) => void;
  onSelectBooking: (booking: BookingRecord) => void;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function toIsoDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate()
  ).padStart(2, '0')}`;
}

export function BookingCalendar({
  rooms,
  bookings,
  onCreateAtCell,
  onSelectBooking,
}: BookingCalendarProps) {
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [startDate, setStartDate] = useState<Date>(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  });

  const dayCount = viewMode === 'week' ? 7 : 30;
  const dates = useMemo(
    () => Array.from({ length: dayCount }, (_, i) => addDays(startDate, i)),
    [startDate, dayCount]
  );

  const [todayIso] = useState(() => toIsoDate(new Date()));

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-[#073D25] sm:text-3xl">
            Booking Calendar
          </h2>
          <p className="text-xs text-[#073D25]/75">
            Tap an empty date to create a booking/hold, or tap a reservation to edit. Checkout date is exclusive.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-sm border border-[#073D25]/20 bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewMode('week')}
              className={`min-h-[38px] rounded-sm px-3 font-semibold cursor-pointer ${
                viewMode === 'week' ? 'bg-[#073D25] text-[#D9AD32]' : 'text-[#073D25]'
              }`}
            >
              Weekly
            </button>
            <button
              type="button"
              onClick={() => setViewMode('month')}
              className={`min-h-[38px] rounded-sm px-3 font-semibold cursor-pointer ${
                viewMode === 'month' ? 'bg-[#073D25] text-[#D9AD32]' : 'text-[#073D25]'
              }`}
            >
              Monthly
            </button>
          </div>

          <button
            type="button"
            onClick={() => setStartDate((d) => addDays(d, -dayCount))}
            aria-label="Previous period"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm border border-[#073D25]/20 bg-white text-[#073D25] hover:bg-[#F7F2E5] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              const now = new Date();
              now.setHours(0, 0, 0, 0);
              setStartDate(now);
            }}
            className="min-h-[40px] rounded-sm border border-[#073D25]/20 bg-white px-3 text-xs font-semibold text-[#073D25] hover:bg-[#F7F2E5] cursor-pointer"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setStartDate((d) => addDays(d, dayCount))}
            aria-label="Next period"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-sm border border-[#073D25]/20 bg-white text-[#073D25] hover:bg-[#F7F2E5] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 text-[11px]">
        {(['confirmed', 'checked_in', 'hold', 'enquiry', 'maintenance'] as const).map((status) => (
          <span
            key={status}
            className={`rounded-sm border px-2 py-0.5 font-semibold ${BOOKING_STATUS_META[status].calendarClass}`}
          >
            {BOOKING_STATUS_META[status].label}
          </span>
        ))}
      </div>

      {/* Scrollable Matrix */}
      <div className="overflow-x-auto rounded-md border border-[#073D25]/15 bg-white shadow-sm">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#073D25]/15 bg-[#073D25] text-[#F7F2E5]">
              <th className="sticky left-0 z-10 min-w-[160px] bg-[#073D25] px-3 py-3 font-semibold">
                Accommodation
              </th>
              {dates.map((d) => {
                const iso = toIsoDate(d);
                const isToday = iso === todayIso;
                return (
                  <th
                    key={iso}
                    className={`min-w-[84px] border-l border-white/10 px-2 py-2 text-center font-medium ${
                      isToday ? 'bg-[#0B5134] text-[#D9AD32]' : ''
                    }`}
                  >
                    <div className="text-[10px] uppercase opacity-80">
                      {d.toLocaleDateString('en-IN', { weekday: 'short' })}
                    </div>
                    <div className="font-semibold">
                      {d.getDate()} {d.toLocaleDateString('en-IN', { month: 'short' })}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id} className="border-b border-[#073D25]/10">
                <td className="sticky left-0 z-10 bg-white px-3 py-3 font-semibold text-[#073D25] border-r border-[#073D25]/10">
                  <div>{room.room_name}</div>
                  <div className="text-[10px] font-normal text-[#073D25]/65">
                    {room.room_code} • Max {room.max_occupancy}
                  </div>
                </td>
                {dates.map((d) => {
                  const iso = toIsoDate(d);
                  // Exclusive checkout: check_in <= iso < check_out
                  const activeBookings = bookings.filter(
                    (b) =>
                      b.accommodation_id === room.id &&
                      b.status !== 'cancelled' &&
                      b.status !== 'checked_out' &&
                      b.status !== 'no_show' &&
                      b.check_in <= iso &&
                      b.check_out > iso
                  );

                  return (
                    <td
                      key={`${room.id}-${iso}`}
                      className="border-l border-[#073D25]/10 p-1 align-top"
                    >
                      {activeBookings.length > 0 ? (
                        <div className="space-y-1">
                          {activeBookings.map((b) => (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => onSelectBooking(b)}
                              title={`${b.guest_name} (${b.check_in} to ${b.check_out})`}
                              className={`block w-full truncate rounded-sm border px-1.5 py-1.5 text-left text-[10px] font-semibold cursor-pointer ${BOOKING_STATUS_META[b.status].calendarClass}`}
                            >
                              {b.status === 'maintenance' ? 'Maintenance' : b.guest_name}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onCreateAtCell(room.id, iso)}
                          aria-label={`Create booking for ${room.room_name} on ${iso}`}
                          className="min-h-[36px] w-full rounded-sm text-center text-[10px] text-[#073D25]/35 hover:bg-[#72A83B]/15 hover:text-[#073D25] cursor-pointer"
                        >
                          +
                        </button>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

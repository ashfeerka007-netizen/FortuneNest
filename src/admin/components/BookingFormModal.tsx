import { useEffect, useState } from 'react';
import { AlertCircle, History, X } from 'lucide-react';
import { supabase } from '../../lib/supabaseClient';
import {
  BOOKING_STATUS_META,
  type AdminAccommodation,
  type BookingHistoryEntry,
  type BookingRecord,
  type BookingSource,
  type BookingStatus,
} from '../types';

interface BookingFormModalProps {
  isOpen: boolean;
  rooms: AdminAccommodation[];
  existingBooking: BookingRecord | null;
  initialRoomId?: string;
  initialCheckIn?: string;
  onClose: () => void;
  onSaved: () => Promise<void>;
}

function addOneDay(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00`);
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

export function BookingFormModal({
  isOpen,
  rooms,
  existingBooking,
  initialRoomId,
  initialCheckIn,
  onClose,
  onSaved,
}: BookingFormModalProps) {
  const [fallbackToday] = useState(() => new Date().toISOString().slice(0, 10));
  const defaultCheckIn = existingBooking?.check_in || initialCheckIn || fallbackToday;

  const [accommodationId, setAccommodationId] = useState(
    existingBooking?.accommodation_id || initialRoomId || rooms[0]?.id || ''
  );
  const [guestName, setGuestName] = useState(existingBooking?.guest_name || '');
  const [phone, setPhone] = useState(existingBooking?.phone || '');
  const [email, setEmail] = useState(existingBooking?.email || '');
  const [adults, setAdults] = useState(existingBooking?.adults || 2);
  const [children, setChildren] = useState(existingBooking?.children || 0);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(
    existingBooking?.check_out || addOneDay(defaultCheckIn)
  );
  const [status, setStatus] = useState<BookingStatus>(existingBooking?.status || 'confirmed');
  const [source, setSource] = useState<BookingSource>(existingBooking?.source || 'manual');
  const [totalAmount, setTotalAmount] = useState(
    existingBooking ? String(existingBooking.total_amount) : '0'
  );
  const [advancePaid, setAdvancePaid] = useState(
    existingBooking ? String(existingBooking.advance_paid) : '0'
  );
  const [paymentNotes, setPaymentNotes] = useState(existingBooking?.payment_notes || '');
  const [notes, setNotes] = useState(existingBooking?.notes || '');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<BookingHistoryEntry[]>([]);

  useEffect(() => {
    if (!isOpen || !existingBooking || !supabase) return;
    supabase
      .from('booking_history')
      .select('id, booking_id, previous_status, new_status, note, changed_at')
      .eq('booking_id', existingBooking.id)
      .order('changed_at', { ascending: false })
      .then(({ data }) => {
        if (data) setHistory(data as BookingHistoryEntry[]);
      });
  }, [isOpen, existingBooking]);

  if (!isOpen) return null;

  const balanceDue = Math.max(0, (Number(totalAmount) || 0) - (Number(advancePaid) || 0));

  const savePayload = async (overrideStatus?: BookingStatus) => {
    if (!supabase) return;
    const nextStatus = overrideStatus || status;

    if (nextStatus !== 'maintenance' && (!guestName.trim() || !phone.trim())) {
      setError('Guest name and phone number are required.');
      return;
    }
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setError('Check-out date must be after check-in date.');
      return;
    }

    setSaving(true);
    setError(null);

    const payload = {
      accommodation_id: accommodationId,
      guest_name:
        nextStatus === 'maintenance' && !guestName.trim() ? 'Maintenance Block' : guestName.trim(),
      phone: nextStatus === 'maintenance' && !phone.trim() ? 'N/A' : phone.trim(),
      email: email.trim() || null,
      adults,
      children,
      check_in: checkIn,
      check_out: checkOut,
      status: nextStatus,
      source,
      total_amount: Number(totalAmount) || 0,
      advance_paid: Number(advancePaid) || 0,
      payment_notes: paymentNotes.trim(),
      notes: notes.trim(),
    };

    const res = existingBooking
      ? await supabase.from('bookings').update(payload).eq('id', existingBooking.id)
      : await supabase.from('bookings').insert(payload);

    setSaving(false);
    if (res.error) {
      if (res.error.message.includes('bookings_no_overlap_active')) {
        setError(
          'Date conflict: this unit already has an active confirmed booking, hold, or maintenance block overlapping these dates.'
        );
      } else {
        setError(res.error.message);
      }
      return;
    }

    await onSaved();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#073D25]/75 p-3 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-booking-modal-title"
    >
      <div className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-md border border-[#D9AD32]/40 bg-[#F7F2E5] shadow-2xl">
        <div className="flex shrink-0 items-center justify-between bg-[#073D25] px-5 py-4 text-white">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9AD32]">
              {existingBooking ? existingBooking.booking_ref : 'New Reservation / Block'}
            </p>
            <h2 id="admin-booking-modal-title" className="font-serif text-2xl font-semibold">
              {existingBooking ? 'Manage Reservation' : 'Add Booking / Hold'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reservation modal"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full text-white/85 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {existingBooking && (
            <div className="flex flex-wrap gap-2 rounded-sm border border-[#073D25]/15 bg-white p-3">
              <span className="self-center text-[11px] font-semibold uppercase text-[#073D25]/70">
                Quick Actions:
              </span>
              {(
                [
                  { s: 'confirmed', label: 'Confirm' },
                  { s: 'checked_in', label: 'Check In' },
                  { s: 'checked_out', label: 'Check Out' },
                  { s: 'no_show', label: 'No-Show' },
                  { s: 'cancelled', label: 'Cancel' },
                ] as const
              ).map((action) => (
                <button
                  key={action.s}
                  type="button"
                  disabled={saving}
                  onClick={() => savePayload(action.s)}
                  className={`min-h-[34px] rounded-sm border px-3 text-[11px] font-semibold cursor-pointer ${BOOKING_STATUS_META[action.s].badgeClass}`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Accommodation Unit *
              </label>
              <select
                value={accommodationId}
                onChange={(e) => setAccommodationId(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.room_name} ({r.room_code})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as BookingStatus)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              >
                {Object.entries(BOOKING_STATUS_META).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Guest Name *
              </label>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Phone *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Check-in *
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Check-out *
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-2.5 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Adults
              </label>
              <input
                type="number"
                min={1}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Children
              </label>
              <input
                type="number"
                min={0}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Source
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as BookingSource)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-2.5 text-sm"
              >
                <option value="manual">Manual</option>
                <option value="website_enquiry">Website Enquiry</option>
                <option value="whatsapp">WhatsApp</option>
                <option value="phone">Phone</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Total Tariff (₹)
              </label>
              <input
                type="number"
                min={0}
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Advance Paid (₹)
              </label>
              <input
                type="number"
                min={0}
                value={advancePaid}
                onChange={(e) => setAdvancePaid(e.target.value)}
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <span className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Balance Due
              </span>
              <div className="flex min-h-[42px] items-center rounded-sm border border-[#073D25]/15 bg-white/70 px-3 text-sm font-semibold text-[#073D25]">
                ₹{balanceDue}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Payment Notes
              </label>
              <input
                type="text"
                value={paymentNotes}
                onChange={(e) => setPaymentNotes(e.target.value)}
                placeholder="UPI / Cash / Bank ref..."
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase text-[#073D25]/80">
                Reservation Notes
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Arrival time, extra bed, requests..."
                className="min-h-[42px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 text-sm"
              />
            </div>
          </div>

          {history.length > 0 && (
            <div className="rounded-sm border border-[#073D25]/12 bg-white p-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase text-[#073D25]">
                <History className="h-3.5 w-3.5 text-[#0B5134]" aria-hidden="true" />
                Booking History
              </p>
              <ul className="space-y-1 text-[11px] text-[#073D25]/75">
                {history.map((h) => (
                  <li key={h.id}>
                    {new Date(h.changed_at).toLocaleString('en-IN')} —{' '}
                    {h.previous_status ? `${h.previous_status} → ` : ''}
                    <strong>{h.new_status}</strong> ({h.note})
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-sm border border-[#073D25]/25 bg-white px-5 text-xs font-semibold uppercase text-[#073D25] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => savePayload()}
              className="min-h-[44px] rounded-sm bg-[#073D25] px-6 text-xs font-semibold uppercase tracking-wider text-[#F7F2E5] hover:bg-[#0B5134] disabled:opacity-60 cursor-pointer"
            >
              {saving ? 'Saving...' : existingBooking ? 'Save Changes' : 'Create Booking'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

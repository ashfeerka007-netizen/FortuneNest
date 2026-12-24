export type MaintenanceStatus = 'operational' | 'maintenance' | 'blocked';

export type BookingStatus =
  | 'enquiry'
  | 'hold'
  | 'confirmed'
  | 'checked_in'
  | 'checked_out'
  | 'cancelled'
  | 'no_show'
  | 'maintenance';

export type BookingSource = 'manual' | 'website_enquiry' | 'whatsapp' | 'phone';

export interface AdminAccommodation {
  id: string;
  room_code: string;
  slug: string;
  room_name: string;
  category: string;
  max_occupancy: number;
  standard_tariff: number;
  weekend_tariff: number | null;
  is_active: boolean;
  maintenance_status: MaintenanceStatus;
  description: string;
  cover_photo: string;
  sort_order: number;
}

export interface BookingRecord {
  id: string;
  booking_ref: string;
  accommodation_id: string;
  guest_name: string;
  phone: string;
  email: string | null;
  adults: number;
  children: number;
  check_in: string; // YYYY-MM-DD
  check_out: string; // YYYY-MM-DD (exclusive)
  status: BookingStatus;
  source: BookingSource;
  total_amount: number;
  advance_paid: number;
  payment_notes: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface BookingHistoryEntry {
  id: string;
  booking_id: string;
  previous_status: string | null;
  new_status: string;
  note: string;
  changed_at: string;
}

export const BOOKING_STATUS_META: Record<
  BookingStatus,
  { label: string; badgeClass: string; calendarClass: string }
> = {
  enquiry: {
    label: 'Enquiry',
    badgeClass: 'bg-amber-100 text-amber-900 border-amber-300',
    calendarClass: 'bg-amber-200 text-amber-950 border-amber-400',
  },
  hold: {
    label: 'Temp Hold',
    badgeClass: 'bg-orange-100 text-orange-900 border-orange-300',
    calendarClass: 'bg-orange-200 text-orange-950 border-orange-400',
  },
  confirmed: {
    label: 'Confirmed',
    badgeClass: 'bg-emerald-100 text-emerald-950 border-emerald-400',
    calendarClass: 'bg-[#0B5134] text-white border-[#073D25]',
  },
  checked_in: {
    label: 'Checked In',
    badgeClass: 'bg-[#72A83B]/25 text-[#073D25] border-[#72A83B]',
    calendarClass: 'bg-[#72A83B] text-white border-[#0B5134]',
  },
  checked_out: {
    label: 'Checked Out',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
    calendarClass: 'bg-slate-300 text-slate-800 border-slate-400',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'bg-red-100 text-red-900 border-red-300',
    calendarClass: 'bg-red-200 text-red-900 border-red-300',
  },
  no_show: {
    label: 'No-Show',
    badgeClass: 'bg-rose-100 text-rose-900 border-rose-300',
    calendarClass: 'bg-rose-200 text-rose-950 border-rose-400',
  },
  maintenance: {
    label: 'Maintenance',
    badgeClass: 'bg-zinc-200 text-zinc-900 border-zinc-400',
    calendarClass: 'bg-zinc-700 text-white border-zinc-900',
  },
};

import { useId, useMemo, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Phone,
  Users,
} from 'lucide-react';
import { accommodations } from '../data/accommodations';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { trackConversionEvent } from '../utils/analytics';

export const HELP_CHOOSE_OPTION = 'Help me choose accommodation';
export const GROUP_ENQUIRY_OPTION = 'Group / Multi-Room Enquiry';

interface BookingEnquiryFormProps {
  preselectedRoom?: string;
  source?: 'modal' | 'contact_page';
  onSuccess?: () => void;
}

interface FormErrors {
  name?: string;
  phone?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: string;
  children?: string;
  capacity?: string;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidPhone(value: string): boolean {
  const cleaned = value.replace(/[\s\-().]/g, '');
  return /^\+?[1-9]\d{7,14}$/.test(cleaned) || /^[6-9]\d{9}$/.test(cleaned);
}

export function BookingEnquiryForm({
  preselectedRoom,
  source = 'modal',
  onSuccess,
}: BookingEnquiryFormProps) {
  const uid = useId();
  const todayIso = useMemo(() => getTodayIso(), []);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomType, setRoomType] = useState(preselectedRoom || HELP_CHOOSE_OPTION);
  const [arrivalTime, setArrivalTime] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const selectedRoomObj = accommodations.find((a) => a.name === roomType);
  const totalGuests = adults + children;

  const stayNights = useMemo(() => {
    if (!checkIn || !checkOut) return null;
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : null;
  }, [checkIn, checkOut]);

  const formattedMessage = useMemo(() => {
    const lines = [
      'Hello Fortune Nest, I would like to enquire about availability & tariff:',
      `• Guest Name: ${name.trim()}`,
      `• Phone / WhatsApp: ${phone.trim()}`,
      email.trim() ? `• Email: ${email.trim()}` : '',
      `• Accommodation: ${roomType}`,
      `• Check-in: ${checkIn || 'Flexible'}`,
      `• Check-out: ${checkOut || 'Flexible'}`,
      stayNights ? `• Stay Duration: ${stayNights} night${stayNights > 1 ? 's' : ''}` : '',
      `• Guests: ${adults} Adult${adults > 1 ? 's' : ''}${children > 0 ? `, ${children} Child${children > 1 ? 'ren' : ''}` : ''}`,
      arrivalTime.trim() ? `• Estimated Arrival: ${arrivalTime.trim()}` : '',
      notes.trim() ? `• Special Requests: ${notes.trim()}` : '',
    ];
    return lines.filter(Boolean).join('\n');
  }, [name, phone, email, roomType, checkIn, checkOut, stayNights, adults, children, arrivalTime, notes]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!phone.trim()) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    } else if (!isValidPhone(phone.trim())) {
      next.phone = 'Enter a valid 10-digit Indian or international number (e.g. +91 98765 43210).';
    }
    if (checkIn && checkIn < todayIso) {
      next.checkIn = 'Check-in date cannot be in the past.';
    }
    if (checkIn && checkOut && checkOut <= checkIn) {
      next.checkOut = 'Check-out date must be after check-in date.';
    }
    if (!Number.isInteger(adults) || adults < 1) {
      next.adults = 'At least 1 adult is required.';
    }
    if (!Number.isInteger(children) || children < 0) {
      next.children = 'Children count cannot be negative.';
    }
    if (selectedRoomObj && totalGuests > selectedRoomObj.maxGuests) {
      next.capacity = `${selectedRoomObj.name} accommodates up to ${selectedRoomObj.maxGuests} guests. Switch to "${GROUP_ENQUIRY_OPTION}" or "${HELP_CHOOSE_OPTION}" for larger parties.`;
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    trackConversionEvent('accommodation_enquiry', {
      source,
      roomCategory: roomType,
    });
    trackConversionEvent('whatsapp_clicked', {
      source,
      roomCategory: roomType,
    });

    const url = buildWhatsAppUrl(formattedMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
    setOpenedWhatsApp(true);
    setIsSubmitting(false);
    onSuccess?.();
  };

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setCopiedMessage(false);
    }
  };

  if (openedWhatsApp) {
    return (
      <div className="space-y-4 py-4 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#72A83B]" aria-hidden="true" />
        <h3 className="font-serif text-2xl font-semibold text-[#073D25]">
          WhatsApp Enquiry Prepared
        </h3>
        <p className="text-sm leading-relaxed text-[#073D25]/85">
          WhatsApp has been opened with your enquiry. Please send the message to complete your request.
        </p>
        <p className="rounded-sm border border-[#073D25]/15 bg-white px-4 py-2.5 text-xs text-[#073D25]/75">
          Your enquiry is subject to availability and confirmation by Fortune Nest. This is not a confirmed reservation.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={buildWhatsAppUrl(formattedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#0B5134] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#073D25]"
          >
            <MessageCircle className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
            Open WhatsApp Again
          </a>
          <button
            type="button"
            onClick={handleCopyFallback}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#073D25]/30 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] hover:bg-[#F7F2E5] cursor-pointer"
          >
            {copiedMessage ? (
              <>
                <Check className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
                Enquiry Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[#0B5134]" aria-hidden="true" />
                Copy Enquiry Message
              </>
            )}
          </button>
          <a
            href={siteConfig.contact.phoneHref}
            onClick={() => trackConversionEvent('telephone_clicked', { source })}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#073D25]/30 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] hover:bg-[#F7F2E5]"
          >
            <Phone className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
            Call {siteConfig.contact.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpenedWhatsApp(false)}
          className="mt-2 inline-block text-xs font-medium text-[#0B5134] underline cursor-pointer"
        >
          Edit enquiry details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-name`}
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            Guest Name <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-error` : undefined}
            placeholder="Full name"
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
          {errors.name && (
            <p id={`${uid}-name-error`} role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${uid}-phone`}
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            Phone / WhatsApp <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${uid}-phone-error` : undefined}
            placeholder="+91 98765 43210"
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
          {errors.phone && (
            <p id={`${uid}-phone-error`} role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-checkin`}
            className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            <Calendar className="h-3.5 w-3.5 text-[#72A83B]" aria-hidden="true" />
            Check-in Date <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-checkin`}
            type="date"
            required
            min={todayIso}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            aria-invalid={Boolean(errors.checkIn)}
            aria-describedby={errors.checkIn ? `${uid}-checkin-error` : undefined}
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
          {errors.checkIn && (
            <p id={`${uid}-checkin-error`} role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.checkIn}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${uid}-checkout`}
            className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            <Calendar className="h-3.5 w-3.5 text-[#72A83B]" aria-hidden="true" />
            Check-out Date <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-checkout`}
            type="date"
            required
            min={checkIn || todayIso}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            aria-invalid={Boolean(errors.checkOut)}
            aria-describedby={errors.checkOut ? `${uid}-checkout-error` : undefined}
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
          {errors.checkOut && (
            <p id={`${uid}-checkout-error`} role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-700">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.checkOut}
            </p>
          )}
        </div>
      </div>

      {stayNights !== null && (
        <p className="rounded-sm bg-[#72A83B]/15 px-3 py-1.5 text-xs font-medium text-[#073D25]">
          Stay duration: <strong>{stayNights} night{stayNights > 1 ? 's' : ''}</strong>
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor={`${uid}-room`}
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            Preferred Stay <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <select
            id={`${uid}-room`}
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          >
            <option value={HELP_CHOOSE_OPTION}>{HELP_CHOOSE_OPTION}</option>
            {accommodations.map((acc) => (
              <option key={acc.id} value={acc.name}>
                {acc.name} (Max {acc.maxGuests})
              </option>
            ))}
            <option value={GROUP_ENQUIRY_OPTION}>{GROUP_ENQUIRY_OPTION}</option>
          </select>
        </div>

        <div>
          <label
            htmlFor={`${uid}-adults`}
            className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            <Users className="h-3.5 w-3.5 text-[#72A83B]" aria-hidden="true" />
            Adults <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id={`${uid}-adults`}
            type="number"
            min={1}
            max={20}
            required
            value={adults}
            onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
            aria-invalid={Boolean(errors.adults)}
            aria-describedby={errors.adults ? `${uid}-adults-error` : undefined}
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
          {errors.adults && (
            <p id={`${uid}-adults-error`} role="alert" className="mt-1 text-xs text-red-700">
              {errors.adults}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${uid}-children`}
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            Children
          </label>
          <input
            id={`${uid}-children`}
            type="number"
            min={0}
            max={15}
            value={children}
            onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
            aria-invalid={Boolean(errors.children)}
            aria-describedby={errors.children ? `${uid}-children-error` : undefined}
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
          {errors.children && (
            <p id={`${uid}-children-error`} role="alert" className="mt-1 text-xs text-red-700">
              {errors.children}
            </p>
          )}
        </div>
      </div>

      {errors.capacity && (
        <div role="alert" className="rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-900">
          <p className="font-medium">{errors.capacity}</p>
          <button
            type="button"
            onClick={() => {
              setRoomType(GROUP_ENQUIRY_OPTION);
              setErrors((prev) => ({ ...prev, capacity: undefined }));
            }}
            className="mt-1.5 font-semibold text-[#073D25] underline cursor-pointer"
          >
            Switch to {GROUP_ENQUIRY_OPTION}
          </button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${uid}-email`}
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            Email (Optional)
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
        </div>
        <div>
          <label
            htmlFor={`${uid}-arrival`}
            className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
          >
            Estimated Arrival (Optional)
          </label>
          <input
            id={`${uid}-arrival`}
            type="text"
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
            placeholder="e.g. 02:00 PM"
            className="min-h-[44px] w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor={`${uid}-notes`}
          className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#073D25]/85"
        >
          Special Requests (Optional)
        </label>
        <textarea
          id={`${uid}-notes`}
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any arrival notes, family preferences, or questions..."
          className="w-full rounded-sm border border-[#073D25]/25 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134]"
        />
      </div>

      <p className="text-xs leading-relaxed text-[#073D25]/75">
        Your enquiry is subject to availability and confirmation by Fortune Nest. This is not a confirmed reservation.
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#073D25] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] disabled:opacity-60 cursor-pointer"
      >
        <MessageCircle className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
        Send Enquiry via WhatsApp
      </button>
    </form>
  );
}

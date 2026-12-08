import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone, Users, X } from 'lucide-react';
import { accommodations } from '../data/accommodations';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';

interface BookingModalProps {
  isOpen: boolean;
  preselectedRoom?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, preselectedRoom, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Guests');
  const [roomType, setRoomType] = useState(preselectedRoom || accommodations[0]?.name || '');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedMessage = [
    `Hello Fortune Nest, I would like to check availability & book a stay:`,
    `• Name: ${name || 'Guest'}`,
    `• Phone: ${phone || 'Not provided'}`,
    `• Accommodation: ${roomType}`,
    `• Check-in: ${checkIn || 'Flexible'}`,
    `• Check-out: ${checkOut || 'Flexible'}`,
    `• Guests: ${guests}`,
    notes ? `• Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(buildWhatsAppUrl(formattedMessage), '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#073D25]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="relative w-full max-w-lg overflow-hidden rounded-md bg-[#F7F2E5] shadow-2xl border border-[#D9AD32]/40">
        <div className="flex items-center justify-between bg-[#073D25] px-6 py-4 text-white">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9AD32]">
              Fortune Nest • Vythiri
            </p>
            <h2 id="booking-modal-title" className="font-serif text-2xl font-semibold">
              Booking &amp; Availability Enquiry
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            className="rounded-full p-1.5 text-[#F7F2E5]/80 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#72A83B]" />
            <h3 className="font-serif text-2xl font-semibold text-[#073D25]">
              Enquiry Ready on WhatsApp
            </h3>
            <p className="text-sm leading-relaxed text-[#073D25]/80">
              Your stay details have been prepared for our reservations desk. If WhatsApp did not open automatically, use the button below or call us directly.
            </p>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
              <a
                href={buildWhatsAppUrl(formattedMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0B5134] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#073D25]"
              >
                <MessageCircle className="h-4 w-4 text-[#72A83B]" />
                Open WhatsApp
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#073D25]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#073D25] hover:bg-white"
              >
                <Phone className="h-4 w-4 text-[#D9AD32]" />
                Call {siteConfig.contact.phoneDisplay}
              </a>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-2 text-xs font-medium text-[#0B5134] underline cursor-pointer"
            >
              Edit enquiry details
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-sm border border-[#073D25]/20 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98..."
                  className="w-full rounded-sm border border-[#073D25]/20 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                  <Calendar className="h-3.5 w-3.5 text-[#72A83B]" />
                  Check-in Date
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full rounded-sm border border-[#073D25]/20 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                />
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                  <Calendar className="h-3.5 w-3.5 text-[#72A83B]" />
                  Check-out Date
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full rounded-sm border border-[#073D25]/20 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                  Accommodation
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full rounded-sm border border-[#073D25]/20 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                >
                  {accommodations.map((acc) => (
                    <option key={acc.id} value={acc.name}>
                      {acc.name}
                    </option>
                  ))}
                  <option value="Full Property / Group Enquiry">
                    Full Property / Group Enquiry
                  </option>
                </select>
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                  <Users className="h-3.5 w-3.5 text-[#72A83B]" />
                  Guests
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-sm border border-[#073D25]/20 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                  <option>5 – 6 Guests</option>
                  <option>6+ Guests (Group)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                Special Requests (Optional)
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any arrival time, family needs, or questions..."
                className="w-full rounded-sm border border-[#073D25]/20 bg-white px-3.5 py-2 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#073D25] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E5] transition-colors hover:bg-[#0B5134] cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 text-[#72A83B]" />
              Send Enquiry via WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

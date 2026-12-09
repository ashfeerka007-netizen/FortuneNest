import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { accommodations } from '../data/accommodations';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta(
    'Contact & Booking | Fortune Nest – Vythiri, Wayanad',
    'Contact Fortune Nest Service Villa & Homestay in Thailakkunnu, Vythiri, Wayanad via WhatsApp, phone, or online booking enquiry.'
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [room, setRoom] = useState(accommodations[0]?.name || '');
  const [message, setMessage] = useState('');

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      'Hello Fortune Nest, I have a booking enquiry:',
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Room: ${room}`,
      `• Check-in: ${checkIn || 'Flexible'}`,
      `• Check-out: ${checkOut || 'Flexible'}`,
      message ? `• Message: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pt-24 bg-[#F7F2E5] min-h-screen">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Reservations &amp; Directions
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Contact Us
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            Reach us directly by telephone or WhatsApp for room availability, family stays, and directions to Thailakkunnu, Vythiri.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-md border border-[#073D25]/12 bg-white p-7 shadow-sm space-y-6">
              <h2 className="font-serif text-2xl font-semibold text-[#073D25]">
                Direct Contact
              </h2>

              <div className="space-y-4 text-sm text-[#073D25]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#D9AD32] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#073D25]">Address</p>
                    {siteConfig.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#D9AD32] shrink-0 mt-0.5" />
                  <div className="flex flex-col space-y-1">
                    <p className="font-semibold text-[#073D25]">Telephone</p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      className="text-[#0B5134] hover:underline"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    {siteConfig.contact.secondaryPhoneDisplay && siteConfig.contact.secondaryPhoneHref && (
                      <a
                        href={siteConfig.contact.secondaryPhoneHref}
                        className="text-[#0B5134] hover:underline"
                      >
                        {siteConfig.contact.secondaryPhoneDisplay}
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-[#72A83B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#073D25]">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B5134] hover:underline"
                    >
                      Chat for Instant Availability
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#D9AD32] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#073D25]">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-[#0B5134] hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#D9AD32] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#073D25]">Check-in / Check-out</p>
                    <p>
                      Check-in: {siteConfig.checkInOut.checkIn} • Check-out:{' '}
                      {siteConfig.checkInOut.checkOut}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={siteConfig.map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#073D25] py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#F7F2E5] hover:bg-[#0B5134] transition-colors"
              >
                <MapPin className="h-4 w-4 text-[#D9AD32]" />
                Get Directions on Google Maps
              </a>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-md border border-[#073D25]/12 bg-white p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#073D25]">
                Send a Booking Enquiry
              </h2>
              <p className="mt-1 text-sm text-[#073D25]/75">
                Fill in your preferred dates and send directly to our WhatsApp reservations desk.
              </p>

              <form onSubmit={handleEnquiry} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-sm border border-[#073D25]/20 bg-[#F7F2E5]/40 px-3.5 py-2.5 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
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
                      className="w-full rounded-sm border border-[#073D25]/20 bg-[#F7F2E5]/40 px-3.5 py-2.5 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full rounded-sm border border-[#073D25]/20 bg-[#F7F2E5]/40 px-3.5 py-2.5 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full rounded-sm border border-[#073D25]/20 bg-[#F7F2E5]/40 px-3.5 py-2.5 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                      Accommodation
                    </label>
                    <select
                      value={room}
                      onChange={(e) => setRoom(e.target.value)}
                      className="w-full rounded-sm border border-[#073D25]/20 bg-[#F7F2E5]/40 px-3.5 py-2.5 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                    >
                      {accommodations.map((acc) => (
                        <option key={acc.id} value={acc.name}>
                          {acc.name}
                        </option>
                      ))}
                      <option value="Full Property / Group Stay">
                        Full Property / Group Stay
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#073D25]/80 mb-1">
                    Message / Special Requests
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Number of guests, arrival time, or any questions..."
                    className="w-full rounded-sm border border-[#073D25]/20 bg-[#F7F2E5]/40 px-3.5 py-2.5 text-sm text-[#073D25] focus:border-[#0B5134] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-[#0B5134] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#073D25] cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4 text-[#72A83B]" />
                  Send Enquiry on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Full-width Map */}
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-md border border-[#073D25]/15 bg-white shadow-sm">
            <iframe
              title="Fortune Nest Vythiri Map"
              src={siteConfig.map.embedUrl}
              className="h-80 w-full sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}

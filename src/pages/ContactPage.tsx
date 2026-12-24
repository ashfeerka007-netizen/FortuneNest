import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingEnquiryForm } from '../components/BookingEnquiryForm';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { LocationMap } from '../components/LocationMap';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { trackConversionEvent } from '../utils/analytics';

export function ContactPage() {
  usePageMeta({
    title: 'Contact & Booking Enquiry | Fortune Nest – Vythiri, Wayanad',
    description:
      'Contact Fortune Nest Resort & Service Villa in Thailakkunnu, Vythiri, Wayanad via WhatsApp, phone, or online booking enquiry.',
    path: '/contact/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact/' },
    ],
  });

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24">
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
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-6 rounded-md border border-[#073D25]/12 bg-white p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#073D25]">
                Direct Contact
              </h2>

              <div className="space-y-4 text-sm text-[#073D25]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D9AD32]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#073D25]">Address</p>
                    {siteConfig.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D9AD32]" aria-hidden="true" />
                  <div className="flex flex-col space-y-1">
                    <p className="font-semibold text-[#073D25]">Telephone</p>
                    <a
                      href={siteConfig.contact.phoneHref}
                      onClick={() => trackConversionEvent('telephone_clicked', { source: 'contact_page' })}
                      className="text-[#0B5134] hover:underline"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    {siteConfig.contact.secondaryPhoneDisplay &&
                      siteConfig.contact.secondaryPhoneHref && (
                        <a
                          href={siteConfig.contact.secondaryPhoneHref}
                          onClick={() =>
                            trackConversionEvent('telephone_clicked', {
                              source: 'contact_page_secondary',
                            })
                          }
                          className="text-[#0B5134] hover:underline"
                        >
                          {siteConfig.contact.secondaryPhoneDisplay}
                        </a>
                      )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#72A83B]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#073D25]">WhatsApp</p>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackConversionEvent('whatsapp_clicked', { source: 'contact_page' })}
                      className="text-[#0B5134] hover:underline"
                    >
                      Chat for Availability &amp; Tariff
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#D9AD32]" aria-hidden="true" />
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
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D9AD32]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#073D25]">Check-in / Check-out</p>
                    <p>
                      Check-in: {siteConfig.checkInOut.checkIn} • Check-out:{' '}
                      {siteConfig.checkInOut.checkOut}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shared Reusable Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-md border border-[#073D25]/12 bg-white p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-[#073D25]">
                Send a Booking Enquiry
              </h2>
              <p className="mt-1 mb-6 text-sm text-[#073D25]/75">
                Fill in your preferred dates and send directly to our WhatsApp reservations desk.
              </p>

              <BookingEnquiryForm source="contact_page" />
            </div>
          </div>
        </div>

        {/* Location & Directions */}
        <div className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
          <LocationMap />
        </div>
      </section>
    </div>
  );
}

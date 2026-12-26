import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { trackConversionEvent } from '../utils/analytics';
import { assetUrl } from '../utils/assetUrl';
import { BrandEmblem } from './BotanicalDivider';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-[#D9AD32]/25 bg-[#073D25] text-[#F7F2E5] pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandEmblem className="h-10 w-12" />
              <div>
                <p className="font-serif text-xl font-semibold leading-none tracking-[0.14em] text-white">
                  {siteConfig.propertyName}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <span className="h-px w-4 bg-[#D9AD32]/80" />
                  <p className="text-[9px] font-semibold tracking-[0.24em] text-[#F7F2E5]">
                    {siteConfig.propertySubtitle}
                  </p>
                  <span className="h-px w-4 bg-[#D9AD32]/80" />
                </div>
              </div>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D9AD32]">
              {siteConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#F7F2E5]/85">
              {siteConfig.supportingStatement} A serene nature retreat in the lush hills of Vythiri, Wayanad.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm text-[#F7F2E5]/85">
              <li>
                <Link to="/" className="hover:text-[#D9AD32] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about/" className="hover:text-[#D9AD32] transition-colors">
                  About Fortune Nest
                </Link>
              </li>
              <li>
                <Link to="/accommodation/" className="hover:text-[#D9AD32] transition-colors">
                  Accommodation
                </Link>
              </li>
              <li>
                <Link to="/experiences/" className="hover:text-[#D9AD32] transition-colors">
                  Experiences &amp; Wayanad
                </Link>
              </li>
              <li>
                <Link to="/gallery/" className="hover:text-[#D9AD32] transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/guides/" className="hover:text-[#D9AD32] transition-colors">
                  Vythiri Travel Guides
                </Link>
              </li>
              <li>
                <Link to="/contact/" className="hover:text-[#D9AD32] transition-colors">
                  Contact &amp; Directions
                </Link>
              </li>
              <li>
                <Link to="/policies/" className="hover:text-[#D9AD32] transition-colors">
                  Guest Policies &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/privacy/" className="hover:text-[#D9AD32] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Location */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Location</h3>
            <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F7F2E5]/85">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D9AD32]" aria-hidden="true" />
              <div>
                {siteConfig.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
            <div className="mt-4 space-y-1 text-xs text-[#F7F2E5]/75">
              <p>Check-in: {siteConfig.checkInOut.checkIn}</p>
              <p>Check-out: {siteConfig.checkInOut.checkOut}</p>
            </div>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold text-white">Reservations</h3>
            <div className="space-y-3 text-sm text-[#F7F2E5]/90">
              <a
                href={siteConfig.contact.phoneHref}
                onClick={() => trackConversionEvent('telephone_clicked', { source: 'footer' })}
                className="flex items-center gap-2.5 transition-colors hover:text-[#D9AD32]"
              >
                <Phone className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              {siteConfig.contact.secondaryPhoneDisplay && siteConfig.contact.secondaryPhoneHref && (
                <a
                  href={siteConfig.contact.secondaryPhoneHref}
                  onClick={() => trackConversionEvent('telephone_clicked', { source: 'footer_secondary' })}
                  className="flex items-center gap-2.5 transition-colors hover:text-[#D9AD32]"
                >
                  <Phone className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
                  <span>{siteConfig.contact.secondaryPhoneDisplay}</span>
                </a>
              )}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackConversionEvent('whatsapp_clicked', { source: 'footer' })}
                className="flex items-center gap-2.5 transition-colors hover:text-[#D9AD32]"
              >
                <MessageCircle className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-[#D9AD32]"
              >
                <Mail className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
            <a
              href={siteConfig.map.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackConversionEvent('directions_clicked', { source: 'footer' })}
              className="mt-5 inline-flex min-h-[44px] items-center rounded-sm border border-[#D9AD32]/60 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D9AD32] transition-colors hover:bg-[#D9AD32] hover:text-[#073D25]"
            >
              Get Directions
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-center text-xs text-[#F7F2E5]/70 md:flex-row md:text-left">
          <p>
            &copy; {CURRENT_YEAR} Fortune Nest – Resort &amp; Service Villa. All rights reserved.
          </p>
          <div className="flex items-center justify-center gap-2">
            <span className="leading-none">Website designed and developed by</span>
            <img
              src={assetUrl('images/thinkinit-logo.png')}
              alt="ThinkinIT — Innovate. Integrate. Elevate"
              width={520}
              height={172}
              className="h-11 w-auto shrink-0 object-contain sm:h-12"
              loading="lazy"
            />
          </div>
          <p>Thailakkunnu, Vythiri, Wayanad, Kerala</p>
        </div>
      </div>
    </footer>
  );
}

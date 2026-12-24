import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { trackConversionEvent } from '../utils/analytics';

interface MobileActionBarProps {
  onOpenBooking: () => void;
}

export function MobileActionBar({ onOpenBooking }: MobileActionBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[#D9AD32]/30 bg-[#073D25]/98 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] shadow-[0_-6px_24px_rgba(7,61,37,0.28)] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={siteConfig.contact.phoneHref}
          onClick={() => trackConversionEvent('telephone_clicked', { source: 'mobile_bar' })}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[#F7F2E5]/25 bg-[#0B5134] px-2 text-xs font-semibold text-[#F7F2E5]"
        >
          <Phone className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackConversionEvent('whatsapp_clicked', { source: 'mobile_bar' })}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm border border-[#72A83B]/50 bg-[#0B5134] px-2 text-xs font-semibold text-white"
        >
          <MessageCircle className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onOpenBooking}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-sm bg-[#D9AD32] px-2 text-xs font-semibold text-[#073D25] cursor-pointer"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Book Stay</span>
        </button>
      </div>
    </div>
  );
}

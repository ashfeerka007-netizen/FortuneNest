import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';
import { trackConversionEvent } from '../utils/analytics';

export function FloatingContactBar() {
  return (
    <div className="fixed bottom-5 right-5 z-30 hidden flex-col gap-2.5 md:flex">
      <a
        href={siteConfig.contact.phoneHref}
        onClick={() => trackConversionEvent('telephone_clicked', { source: 'floating_bar' })}
        aria-label={`Call Fortune Nest at ${siteConfig.contact.phoneDisplay}`}
        title={`Call ${siteConfig.contact.phoneDisplay}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD32]/40 bg-[#073D25] text-[#F7F2E5] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#0B5134]"
      >
        <Phone className="h-4 w-4 text-[#D9AD32]" aria-hidden="true" />
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackConversionEvent('whatsapp_clicked', { source: 'floating_bar' })}
        aria-label="Chat on WhatsApp with Fortune Nest"
        title="Enquire on WhatsApp"
        className="flex min-h-[44px] items-center gap-2 rounded-full border border-[#72A83B]/60 bg-[#0B5134] px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xl transition-transform duration-200 hover:scale-105 hover:bg-[#073D25]"
      >
        <MessageCircle className="h-4 w-4 text-[#72A83B]" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

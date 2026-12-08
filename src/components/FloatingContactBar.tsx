import { MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../data/siteConfig';

export function FloatingContactBar() {
  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col gap-2.5">
      <a
        href={siteConfig.contact.phoneHref}
        aria-label="Call Fortune Nest"
        title={`Call ${siteConfig.contact.phoneDisplay}`}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D9AD32]/40 bg-[#073D25] text-[#F7F2E5] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#0B5134]"
      >
        <Phone className="h-4 w-4 text-[#D9AD32]" />
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Enquire on WhatsApp"
        className="flex items-center gap-2 rounded-full bg-[#0B5134] border border-[#72A83B]/60 px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xl transition-transform duration-200 hover:scale-105 hover:bg-[#073D25]"
      >
        <MessageCircle className="h-4 w-4 text-[#72A83B]" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}

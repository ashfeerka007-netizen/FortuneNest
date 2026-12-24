import { ShieldCheck } from 'lucide-react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { privacyHighlights } from '../data/policies';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPage() {
  usePageMeta({
    title: 'Privacy Policy | Fortune Nest – Vythiri, Wayanad',
    description:
      'Learn how Fortune Nest handles booking enquiry details and WhatsApp message transfers.',
    path: '/privacy/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy/' },
    ],
  });

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24 pb-20">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Transparency &amp; Data Care
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Privacy Policy
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            How Fortune Nest handles your stay enquiry details and WhatsApp communication.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="rounded-md border border-[#073D25]/12 bg-white p-7 shadow-sm space-y-5">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-6 w-6 text-[#0B5134]" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-semibold text-[#073D25]">
                How Enquiry Information Is Handled
              </h2>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-[#073D25]/85">
              {privacyHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9AD32]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-md border border-[#073D25]/12 bg-white p-7 shadow-sm space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-[#073D25]">
              Direct Contact for Privacy Questions
            </h2>
            <p className="text-sm leading-relaxed text-[#073D25]/80">
              If you have any questions about how your booking enquiry is handled, you may reach us directly at{' '}
              <a href={siteConfig.contact.phoneHref} className="font-medium text-[#0B5134] underline">
                {siteConfig.contact.phoneDisplay}
              </a>{' '}
              or{' '}
              <a href={`mailto:${siteConfig.contact.email}`} className="font-medium text-[#0B5134] underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

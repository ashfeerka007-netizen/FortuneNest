import { CheckCircle2, Clock } from 'lucide-react';
import { BotanicalDivider } from '../components/BotanicalDivider';
import { FaqSection } from '../components/FaqSection';
import { guestPolicies } from '../data/policies';
import { usePageMeta } from '../hooks/usePageMeta';

export function PoliciesPage() {
  usePageMeta({
    title: 'Guest Information & Policies | Fortune Nest – Vythiri, Wayanad',
    description:
      'Booking enquiry policy, check-in/out schedule, guest capacity, and property etiquette for Fortune Nest, Vythiri.',
    path: '/policies/',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Guest Policies', path: '/policies/' },
    ],
  });

  // In production builds, show confirmed policies plus clearly marked guidance without inventing binding legal terms
  const visiblePolicies = import.meta.env.DEV
    ? guestPolicies
    : guestPolicies.filter((p) => p.confirmed);

  return (
    <div className="min-h-screen bg-[#F7F2E5] pt-24">
      <section className="bg-[#073D25] py-16 text-center text-white sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D9AD32]">
            Guest Information
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Policies &amp; Stay Guidelines
          </h1>
          <BotanicalDivider light className="my-5" />
          <p className="text-sm leading-relaxed text-[#F7F2E5]/85 sm:text-base">
            Essential information for planning your stay at Fortune Nest. Final commercial terms are confirmed directly with our reservations desk.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          {import.meta.env.DEV && (
            <div className="rounded-md border border-[#D9AD32]/60 bg-[#D9AD32]/15 p-4 text-xs text-[#073D25]">
              <strong>Development Mode Notice:</strong> Sections marked &ldquo;Pending Owner Confirmation&rdquo; are hidden in production builds until approved in <code>src/data/policies.ts</code>.
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            {visiblePolicies.map((policy) => (
              <article
                key={policy.id}
                className="rounded-md border border-[#073D25]/12 bg-white p-6 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-2xl font-semibold text-[#073D25]">
                    {policy.title}
                  </h2>
                  {policy.confirmed ? (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#72A83B]/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0B5134]">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      Confirmed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-sm bg-[#D9AD32]/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#073D25]">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      Pending Owner Confirmation
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-[#073D25]/85">{policy.summary}</p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#073D25]/75">
                  {policy.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9AD32]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
    </div>
  );
}

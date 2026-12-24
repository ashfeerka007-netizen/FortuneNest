import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqItems } from '../data/policies';
import { SectionHeading } from './SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-20 border-t border-[#073D25]/10"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Guest Information"
          title="Frequently Asked Questions"
          subtitle="Clear answers about enquiries, accommodation capacities, and visiting Fortune Nest."
        />

        <div className="mt-10 divide-y divide-[#073D25]/12 rounded-md border border-[#073D25]/12 bg-[#F7F2E5]/45">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div key={item.id} className="px-5 py-4 sm:px-7">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-1 text-left font-serif text-xl font-semibold text-[#073D25] transition-colors hover:text-[#0B5134] cursor-pointer min-h-[44px]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0B5134] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pt-2 pb-1 text-sm leading-relaxed text-[#073D25]/85"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

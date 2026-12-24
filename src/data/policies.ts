export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PolicySection {
  id: string;
  title: string;
  confirmed: boolean;
  summary: string;
  details: string[];
}

export const faqItems: FaqItem[] = [
  {
    id: 'faq-booking',
    question: 'How do I check availability and book a stay at Fortune Nest?',
    answer:
      'Use any "Enquire About Your Stay" button on the website to fill in your dates, guest count, and preferred cottage or suite. Submitting opens WhatsApp with your structured enquiry message so our desk can confirm availability and share tariff details directly.',
  },
  {
    id: 'faq-confirmation',
    question: 'Does submitting the website form immediately confirm my reservation?',
    answer:
      'No. All enquiries sent through the website or WhatsApp are subject to availability and direct confirmation by Fortune Nest.',
  },
  {
    id: 'faq-rooms',
    question: 'What accommodation options are available?',
    answer:
      'Fortune Nest offers three accommodation categories: A-Frame Cottage (up to 3 guests, twin bed + upstairs single-bed sky-view stay), Valley Forest View Cottage (up to 2 guests, Queen-sized bed with glass sliding door), and Suite Room (up to 2 guests, twin bed with bay window).',
  },
  {
    id: 'faq-location',
    question: 'Where is Fortune Nest located in Wayanad?',
    answer:
      'Fortune Nest is located in Thailakkunnu, Vythiri, Wayanad, Kerala, India—within easy reach of Pookode Lake, Lakkidi View Point, and En Ooru Tribal Heritage Village.',
  },
  {
    id: 'faq-privacy',
    question: 'How is my enquiry information handled?',
    answer:
      'When you submit the booking enquiry form, your details are formatted into a WhatsApp message on your device and are not stored in browser localStorage or sent to third-party analytics.',
  },
];

export const privacyHighlights: string[] = [
  'Enquiry form inputs (name, phone number, dates, guest counts, and special requests) are used solely to compose your WhatsApp reservation enquiry.',
  'Fortune Nest does not store personal guest information in browser localStorage or sessionStorage.',
  'When you click "Open WhatsApp with Enquiry", your message is transferred directly to WhatsApp (a third-party messaging service) so you can review and send it to our reservations number.',
  'Optional website analytics, if enabled by the property owner, are configured to exclude personal names, phone numbers, email addresses, dates, and message contents.',
];

/**
 * Operational policies below are marked `confirmed: false` until the property owner
 * approves final commercial terms. Unconfirmed policies are excluded from public
 * production binding statements or clearly labelled as pending owner confirmation.
 */
export const guestPolicies: PolicySection[] = [
  {
    id: 'booking-enquiry-policy',
    title: 'Booking Enquiry Policy',
    confirmed: true,
    summary:
      'All website and WhatsApp enquiries are availability requests and do not constitute a confirmed reservation until confirmed by Fortune Nest.',
    details: [
      'Tariffs and seasonal availability are shared directly by our reservations desk via WhatsApp or telephone.',
      'Please verify your final dates, guest count, and room category during confirmation.',
    ],
  },
  {
    id: 'checkin-checkout',
    title: 'Check-in and Check-out',
    confirmed: false,
    summary: 'Standard check-in and check-out timings are confirmed at the time of booking.',
    details: [
      'Provisional schedule: Check-in 01:00 PM / Check-out 11:00 AM (subject to owner confirmation).',
      'Early check-in or late check-out requests depend on availability.',
    ],
  },
  {
    id: 'cancellation-policy',
    title: 'Cancellation Policy',
    confirmed: false,
    summary: 'Pending final owner confirmation — cancellation terms are shared directly during reservation confirmation.',
    details: [
      'Please confirm applicable cancellation or rescheduling terms via WhatsApp or telephone before completing payment.',
    ],
  },
  {
    id: 'children-extra-guests',
    title: 'Children & Extra Guests',
    confirmed: false,
    summary: 'Guest capacity depends on the selected cottage or suite category.',
    details: [
      'A-Frame Cottage accommodates up to 3 guests; Valley Forest View Cottage and Suite Room accommodate up to 2 guests each.',
      'For larger families or groups, please use the "Help me choose accommodation" or group enquiry option.',
    ],
  },
  {
    id: 'payment-conditions',
    title: 'Payment Conditions',
    confirmed: false,
    summary: 'Pending final owner confirmation — payment instructions are provided directly upon availability confirmation.',
    details: [
      'No online card payments are processed through this static website.',
    ],
  },
  {
    id: 'property-rules',
    title: 'Property Rules & Forest Etiquette',
    confirmed: false,
    summary: 'Fortune Nest is a peaceful forest retreat; guests are requested to respect the quiet natural surroundings.',
    details: [
      'Keep noise levels low, especially during evening and night hours, in keeping with Nature • Peace • Silence.',
      'Specific house rules (ID requirements, smoking/visitor guidelines) are confirmed directly at booking.',
    ],
  },
];

import { siteConfig } from '../data/siteConfig';

export type ConversionEventName =
  | 'booking_modal_opened'
  | 'accommodation_enquiry'
  | 'whatsapp_clicked'
  | 'telephone_clicked'
  | 'directions_clicked';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * Privacy-safe analytics helper.
 * Only fires if the owner enables GA4 in siteConfig.
 * Never transmits personal names, phone numbers, emails, dates, or special requests.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  metadata?: { source?: string; roomCategory?: string }
) {
  if (!siteConfig.analytics.enabled || !siteConfig.analytics.ga4MeasurementId) {
    return;
  }

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_category: 'engagement',
      source: metadata?.source || 'website',
      room_category: metadata?.roomCategory || 'general',
    });
  }
}

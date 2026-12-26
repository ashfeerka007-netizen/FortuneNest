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

let gaInitialized = false;

export function initAnalytics(): void {
  if (
    gaInitialized ||
    typeof document === 'undefined' ||
    !siteConfig.analytics.enabled ||
    !siteConfig.analytics.ga4MeasurementId
  ) {
    return;
  }
  gaInitialized = true;
  const id = encodeURIComponent(siteConfig.analytics.ga4MeasurementId);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', siteConfig.analytics.ga4MeasurementId, {
    anonymize_ip: true,
  });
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
  initAnalytics();

  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_category: 'engagement',
      source: metadata?.source || 'website',
      room_category: metadata?.roomCategory || 'general',
    });
  }
}

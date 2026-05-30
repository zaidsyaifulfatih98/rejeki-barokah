/* Google Analytics 4 helper utilities */

declare global {
  interface Window {
    gtag: (command: string, eventName: string, params?: Record<string, unknown>) => void;
    dataLayer: unknown[];
  }
}

/**
 * Track a custom GA4 event.
 * Only fires when GA is loaded (NEXT_PUBLIC_GA_MEASUREMENT_ID is set and gtag is ready).
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}

/**
 * Track a WhatsApp button click.
 * @param source - where on the page the button was clicked (e.g. 'hero', 'cta_banner', 'navbar', 'kontak')
 */
export function trackWhatsAppClick(source: string) {
  trackEvent('whatsapp_click', {
    event_category: 'engagement',
    event_label: source,
    value: 1,
  });
}

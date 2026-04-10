// Type-safe GTM tracking utility for Kseroserwis Chyła
// GTM Container: GTM-KPP74VZH

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

/**
 * Generic event tracking function
 * Pushes events to GTM dataLayer with optional custom data
 */
export const trackEvent = (eventName: string, eventData?: Record<string, unknown>) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      timestamp: new Date().toISOString(),
      ...eventData,
    });

    // Console log in development only
    if (import.meta.env.DEV) {
      console.log('[GTM] Event tracked:', eventName, eventData);
    }
  }
};

/**
 * Pre-defined analytics tracking functions
 * Type-safe wrappers for common tracking scenarios
 */
export const analytics = {
  /**
   * Form Submissions
   */
  trackContactFormSubmit: () => {
    trackEvent('form_submit_contact', {
      form_name: 'contact',
      form_location: 'contact_section',
    });
  },

  trackProductInquirySubmit: (productModel?: string) => {
    trackEvent('form_submit_product_inquiry', {
      form_name: 'product_inquiry',
      product_model: productModel || 'not_specified',
      form_location: 'product_dialog',
    });
  },

  /**
   * Click Events - Communication
   */
  trackWhatsAppClick: () => {
    trackEvent('click_whatsapp', {
      button_location: 'floating_button',
      phone_number: '48733972525',
    });
  },

  trackPhoneClick: (location: string) => {
    trackEvent('click_phone', {
      click_location: location,
      phone_number: '48733972525',
    });
  },

  trackEmailClick: (location: string) => {
    trackEvent('click_email', {
      click_location: location,
      email: 'biuro@chyla.com.pl',
    });
  },

  /**
   * Navigation & CTA Clicks
   */
  trackNavClick: (menuItem: string) => {
    trackEvent('click_nav_menu', {
      menu_item: menuItem,
      nav_location: 'header',
    });
  },

  trackCTAClick: (ctaText: string, ctaLocation: string) => {
    trackEvent('click_cta', {
      cta_text: ctaText,
      cta_location: ctaLocation,
    });
  },

  /**
   * Product Interactions
   */
  trackProductView: (productName: string, productType: 'new' | 'used') => {
    trackEvent('product_view', {
      product_name: productName,
      product_type: productType,
    });
  },

  trackProductInquiryOpen: (productName: string) => {
    trackEvent('product_inquiry_open', {
      product_name: productName,
    });
  },
};

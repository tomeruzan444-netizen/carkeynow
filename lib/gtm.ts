export const GTM_ID = 'GTM-KNWGD52N';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/* אירוע המרה לטופס ליד. נקרא רק אחרי שהשרת אישר את השליחה.
   בכוונה בלי שם, טלפון או כל שדה אחר מהטופס: רק הנתיב של העמוד. */
export function trackLeadSubmit() {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'lead_form_submit', form_location: window.location.pathname });
}

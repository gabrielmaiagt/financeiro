"use client";

import { useEffect } from 'react';

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export function ClickHandler() {
  useEffect(() => {
    const handlePurchaseClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const button = target.closest('[data-fbq-event="purchase"]');
      
      if (button) {
        if (typeof window.fbq === 'function') {
          console.log("FBQ event triggered: AddToCart, InitiateCheckout");
          window.fbq('track', 'AddToCart');
          window.fbq('track', 'InitiateCheckout');
        } else {
          console.log("fbq not found, skipping tracking.");
        }
      }
    };

    document.addEventListener('click', handlePurchaseClick);

    return () => {
      document.removeEventListener('click', handlePurchaseClick);
    };
  }, []);

  return null;
}

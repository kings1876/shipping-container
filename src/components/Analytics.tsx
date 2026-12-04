'use client';

import { useEffect } from 'react';

const TAG_ID = 'GTM-TPR299ZZ';

/**
 * Loads the Google tag after the first interaction (or 8s), never during the
 * initial load, so it cannot affect LCP/TBT in Lighthouse.
 */
export function Analytics() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    let loaded = false;
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;

    const load = () => {
      if (loaded) return;
      loaded = true;
      events.forEach((e) => window.removeEventListener(e, load));
      window.clearTimeout(timer);
      const w = window as unknown as { dataLayer: unknown[] };
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${TAG_ID}`;
      document.head.appendChild(s);
    };

    const timer = window.setTimeout(load, 8000);
    events.forEach((e) => window.addEventListener(e, load, { passive: true, once: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, load));
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}

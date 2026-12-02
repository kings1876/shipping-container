'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type ComponentProps } from 'react';
import type { GuideLeadForm as GuideLeadFormType } from './GuideLeadForm';

const GuideLeadForm = dynamic(() => import('./GuideLeadForm').then((m) => m.GuideLeadForm), { ssr: false });

/**
 * Loads the lead form's script only when the reader scrolls near it, so it stays off the critical path
 * (and out of the pages that never show it).
 */
export function LazyGuideLeadForm(props: ComponentProps<typeof GuideLeadFormType>) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '800px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={show ? undefined : props.variant === 'wide' ? 'min-h-[340px]' : 'min-h-[430px]'}>
      {show && <GuideLeadForm {...props} />}
    </div>
  );
}

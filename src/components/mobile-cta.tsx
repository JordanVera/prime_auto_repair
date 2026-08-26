'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PhoneIcon, WrenchIcon } from 'lucide-react';

import { site } from '@/lib/site';

export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background/95 pb-safe backdrop-blur-md transition-transform duration-300 sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid grid-cols-2 gap-2 p-3">
        <a
          href={site.phoneHref}
          className="flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card text-sm font-semibold"
        >
          <PhoneIcon className="size-4 text-primary" />
          Call Now
        </a>
        <Link
          href="/contact"
          className="flex h-12 items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground"
        >
          <WrenchIcon className="size-4" />
          FREE Estimate
        </Link>
      </div>
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { PhoneIcon, MapPinIcon, ClockIcon } from 'lucide-react';

import { site, nav } from '@/lib/site';
import { services } from '@/lib/services';

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card text-sm">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="mb-4 block">
              <Image src="/logo.jpg" alt={site.name} width={180} height={50} className="h-10 w-auto" />
            </Link>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Family-owned full-service auto repair in northwest Houston. ASE-certified technicians, all makes &amp; models.
            </p>
            <div className="flex flex-wrap gap-2">
              {site.badges.slice(0, 3).map((b) => (
                <span key={b} className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                  {b}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Navigation</h3>
            <ul className="space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted-foreground hover:text-primary">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Services</h3>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href="/services" className="text-muted-foreground hover:text-primary">{s.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Contact</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-2 font-semibold text-primary hover:underline">
                  <PhoneIcon className="size-3.5 shrink-0" />
                  {site.phone}
                </a>
                <a href={site.phoneAltHref} className="mt-1 block pl-5 text-sm hover:text-primary">{site.phoneAlt}</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPinIcon className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <ClockIcon className="mt-0.5 size-3.5 shrink-0" />
                <span className="text-xs leading-relaxed">
                  {site.hours.weekdays}
                  <br />
                  {site.hours.saturday}
                  <br />
                  {site.hours.sunday}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-medium text-primary">{site.offer}</p>
        </div>
      </div>
    </footer>
  );
}

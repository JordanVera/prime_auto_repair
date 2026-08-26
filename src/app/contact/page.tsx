import type { Metadata } from 'next';
import Link from 'next/link';
import { PhoneIcon, MapPinIcon, ClockIcon, MailIcon } from 'lucide-react';

import { FadeIn, SlideUp } from '@/components/motion';
import { ContactForm } from '@/components/contact-form';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `Contact | ${site.name}`,
  description: `Contact ${site.name} for a FREE auto repair estimate. ${site.address.street}, Houston TX. Call ${site.phone}.`,
};

export default function ContactPage() {
  const mapsQuery = encodeURIComponent(
    `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`
  );
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <>
      <section className="prime-gradient py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeIn>
            <span className="mb-2 block text-sm font-semibold uppercase tracking-widest text-white/70">Contact</span>
            <h1 className="mb-3 text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">Get In Touch</h1>
            <p className="max-w-xl text-white/80">
              FREE estimates — fill out the form or call us directly. {site.offer}
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <SlideUp>
              <div className="space-y-5">
                <div className="rounded-xl border border-border bg-card p-5">
                  <p className="mb-1 text-sm font-semibold uppercase tracking-wider text-primary">Call Now</p>
                  <a href={site.phoneHref} className="block text-2xl font-bold text-foreground hover:text-primary">{site.phone}</a>
                  <a href={site.phoneAltHref} className="mt-1 block text-muted-foreground hover:text-primary">{site.phoneAlt}</a>
                </div>
                <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                  <MapPinIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p>{site.address.street}</p>
                    <p className="text-muted-foreground">{site.address.city}, {site.address.state} {site.address.zip}</p>
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
                      Get Directions →
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                  <ClockIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="mb-2 font-semibold">Hours</p>
                    <p className="text-sm text-muted-foreground">{site.hours.weekdays}</p>
                    <p className="text-sm text-muted-foreground">{site.hours.saturday}</p>
                    <p className="text-sm text-muted-foreground">{site.hours.sunday}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                  <MailIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a href={`mailto:${site.email}`} className="text-primary hover:underline">{site.email}</a>
                  </div>
                </div>
              </div>
            </SlideUp>

            <FadeIn delay={0.15}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8 lg:sticky lg:top-24">
                <h2 className="mb-1 text-xl font-bold">Request a FREE Estimate</h2>
                <p className="mb-6 text-sm text-muted-foreground">Tell us about your vehicle and we&apos;ll get back to you shortly.</p>
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}

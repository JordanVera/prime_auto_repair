import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PhoneIcon, ArrowRightIcon, CheckCircle2Icon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { FadeIn, SlideUp } from '@/components/motion';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `About | ${site.name}`,
  description: `Learn about ${site.name} — family-owned, ASE-certified auto repair in northwest Houston since ${site.founded}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="prime-gradient py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeIn>
            <span className="mb-2 block text-sm font-semibold uppercase tracking-widest text-white/70">About</span>
            <h1 className="text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">{site.about.headline}</h1>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <SlideUp>
              <div className="space-y-6 leading-relaxed text-muted-foreground">
                {site.about.body.map((p) => (
                  <p key={p.slice(0, 50)}>{p}</p>
                ))}
              </div>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                {site.badges.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-sm">
                    <CheckCircle2Icon className="size-4 shrink-0 text-primary" />
                    {b}
                  </li>
                ))}
              </ul>
            </SlideUp>
            <FadeIn delay={0.15}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <Image src="/hero-3.jpg" alt="Auto repair technician at work" fill className="object-cover" />
              </div>
            </FadeIn>
          </div>

          <SlideUp delay={0.2}>
            <div className="mt-16 rounded-2xl border border-border bg-card p-8">
              <h2 className="mb-3 text-xl font-bold">Fleet Services</h2>
              <p className="leading-relaxed text-muted-foreground">{site.fleetNote}</p>
            </div>
          </SlideUp>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/contact">FREE Estimate <ArrowRightIcon className="size-4" /></Link>
            </Button>
            <Button asChild variant="outline">
              <a href={site.phoneHref}><PhoneIcon className="size-4" /> {site.phone}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

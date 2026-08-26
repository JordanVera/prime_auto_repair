import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  PhoneIcon,
  ArrowRightIcon,
  GaugeIcon,
  CircleStopIcon,
  SnowflakeIcon,
  Settings2Icon,
  ZapIcon,
  CogIcon,
  ThermometerIcon,
  TruckIcon,
  ArrowUpFromLineIcon,
  ShieldCheckIcon,
  UsersIcon,
  CheckCircle2Icon,
  WrenchIcon,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { FadeIn, SlideUp } from '@/components/motion';
import { ContactForm } from '@/components/contact-form';
import { services, servicePackages } from '@/lib/services';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
};

const cardServiceIcons: Record<string, React.ReactNode> = {
  Gauge: <GaugeIcon className="size-6 text-white" />,
  CircleStop: <CircleStopIcon className="size-6 text-white" />,
  Snowflake: <SnowflakeIcon className="size-6 text-white" />,
  Settings2: <Settings2Icon className="size-6 text-white" />,
  Zap: <ZapIcon className="size-6 text-white" />,
  Cog: <CogIcon className="size-6 text-white" />,
  Thermometer: <ThermometerIcon className="size-6 text-white" />,
  Truck: <TruckIcon className="size-6 text-white" />,
  ArrowUpFromLine: <ArrowUpFromLineIcon className="size-6 text-white" />,
};

const highlightIcons: Record<string, React.ReactNode> = {
  Gauge: <GaugeIcon className="size-7 text-primary" />,
  Truck: <TruckIcon className="size-7 text-primary" />,
  ShieldCheck: <ShieldCheckIcon className="size-7 text-primary" />,
  Users: <UsersIcon className="size-7 text-primary" />,
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[92vh] overflow-hidden">
        <Image
          src="/hero-1.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
          aria-hidden
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="industrial-grid absolute inset-0 opacity-30" />

        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-center px-4 py-24 md:px-6">
          <FadeIn delay={0}>
            <span className="offer-badge mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
              {site.offer}
            </span>
          </FadeIn>

          <SlideUp delay={0.1}>
            <h1 className="mb-4 max-w-3xl text-4xl font-bold uppercase leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              {site.name}
            </h1>
            <p className="mb-2 text-xl font-semibold text-white/90 sm:text-2xl">
              {site.tagline}
            </p>
          </SlideUp>

          <SlideUp delay={0.2}>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Your trusted partner in keeping your vehicle running smoothly.
              Family-owned, ASE-certified, and serving all makes and models in
              northwest Houston.
            </p>
          </SlideUp>

          <FadeIn delay={0.35}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-13 px-8 text-base font-bold text-primary-foreground glow-primary sm:h-14"
              >
                <Link href="/contact">
                  FREE Estimate
                  <ArrowRightIcon className="size-4" />
                </Link>
              </Button>
              <a
                href={site.phoneHref}
                className="flex h-13 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:h-14"
              >
                <PhoneIcon className="size-5" />
                {site.phone}
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="mt-10 flex flex-wrap gap-2">
              {site.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                >
                  {b}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="absolute bottom-0 left-0 right-0 hidden h-32 bg-gradient-to-t from-background to-transparent dark:block" />
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-border md:grid-cols-4">
          {site.stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center bg-card px-6 py-8 text-center"
            >
              <span className="mb-1 text-2xl font-bold text-primary md:text-3xl">
                {stat.value}
              </span>
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {site.highlights.map((item, i) => (
              <SlideUp key={item.title} delay={i * 0.08}>
                <div className="flex gap-4 rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:glow-primary">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    {highlightIcons[item.icon]}
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-tint py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SlideUp>
            <div className="mb-12 text-center">
              <span className="mb-2 block text-sm font-semibold uppercase tracking-widest text-primary">
                Full Service Shop
              </span>
              <h2 className="text-3xl font-bold uppercase tracking-tight sm:text-4xl">
                We Got You Covered
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                Check out our full range of auto repair services — all makes and
                models, personal and fleet.
              </p>
            </div>
          </SlideUp>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((svc, i) => (
              <SlideUp key={svc.slug} delay={i * 0.05}>
                <div className="group relative h-full min-h-[220px] overflow-hidden rounded-xl border border-border transition-all hover:border-primary/40 hover:glow-primary">
                  <Image
                    src={svc.image}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    aria-hidden
                  />
                  <div className="service-card-overlay absolute inset-0" />
                  <div className="relative flex h-full flex-col justify-end p-5">
                    <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                      {cardServiceIcons[svc.icon]}
                    </div>
                    <h3 className="mb-1 font-bold text-white">{svc.name}</h3>
                    <p className="text-sm text-white/75">
                      {svc.shortDescription}
                    </p>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Button asChild variant="outline">
              <Link href="/services">
                View All Services <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Service packages / pricing */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <SlideUp>
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold uppercase tracking-tight">
                Current Offers
              </h2>
            </div>
          </SlideUp>
          <div className="grid gap-4 sm:grid-cols-2">
            {servicePackages.map((pkg, i) => (
              <SlideUp key={pkg.name} delay={i * 0.06}>
                <div
                  className={`rounded-xl border p-5 ${pkg.highlight ? 'border-primary/40 bg-primary/5 glow-primary' : 'border-border bg-card'}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">{pkg.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {pkg.note}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 text-xl font-bold ${pkg.highlight ? 'text-primary' : 'text-foreground'}`}
                    >
                      {pkg.price}
                    </span>
                  </div>
                </div>
              </SlideUp>
            ))}
          </div>
        </div>
      </section>

      {/* About + fleet */}
      <section className="section-tint py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <SlideUp>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="/hero-2.jpg"
                  alt="Prime Auto Repair shop"
                  fill
                  className="object-cover"
                />
              </div>
            </SlideUp>
            <SlideUp delay={0.1}>
              <span className="mb-2 block text-sm font-semibold uppercase tracking-widest text-primary">
                Family Owned
              </span>
              <h2 className="mb-5 text-3xl font-bold uppercase tracking-tight">
                Built on Trust
              </h2>
              <p className="mb-4 leading-relaxed text-muted-foreground">
                {site.about.body[0]}
              </p>
              <p className="mb-6 leading-relaxed text-muted-foreground">
                {site.fleetNote}
              </p>
              <ul className="mb-6 space-y-2">
                {[
                  'ASE-Certified Technicians',
                  'All Makes & Models',
                  'Modern Diagnostic Tools',
                  'Honest, Transparent Pricing',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <CheckCircle2Icon className="size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline">
                <Link href="/about">About Us</Link>
              </Button>
            </SlideUp>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <SlideUp>
              <span className="mb-2 block text-sm font-semibold uppercase tracking-widest text-primary">
                Get In Touch
              </span>
              <h2 className="mb-4 text-3xl font-bold uppercase tracking-tight">
                Contact Us
              </h2>
              <p className="mb-6 text-muted-foreground">
                Interested in working together? Fill out the form and we&apos;ll
                be in touch shortly. We can&apos;t wait to hear from you!
              </p>
              <div className="space-y-3 text-sm">
                <a
                  href={site.phoneHref}
                  className="flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  <PhoneIcon className="size-4" /> {site.phone}
                </a>
                <a
                  href={site.phoneAltHref}
                  className="flex items-center gap-2 text-muted-foreground hover:text-primary"
                >
                  <PhoneIcon className="size-4" /> {site.phoneAlt}
                </a>
                <p className="text-muted-foreground">
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </p>
              </div>
            </SlideUp>
            <FadeIn delay={0.15}>
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                <ContactForm />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="prime-gradient py-16">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
          <FadeIn>
            <WrenchIcon className="mx-auto mb-4 size-10 text-white/80" />
            <h2 className="mb-4 text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
              Ready to Get Back on the Road?
            </h2>
            <p className="mb-8 text-white/80">
              FREE estimates · {site.offer} · All makes &amp; models
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <a
                href={site.phoneHref}
                className="flex h-13 items-center gap-2 rounded-lg bg-white px-8 text-base font-bold text-primary sm:h-14"
              >
                <PhoneIcon className="size-5" />
                {site.phone}
              </a>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-13 border-white/40 bg-white/10 text-white hover:bg-white/20 sm:h-14"
              >
                <Link href="/contact">Request FREE Estimate</Link>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

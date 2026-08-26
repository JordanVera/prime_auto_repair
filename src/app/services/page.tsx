import type { Metadata } from 'next';
import Link from 'next/link';
import {
  GaugeIcon, CircleStopIcon, SnowflakeIcon, Settings2Icon,
  ZapIcon, CogIcon, ThermometerIcon, TruckIcon, ArrowUpFromLineIcon,
  CheckCircle2Icon, ArrowRightIcon,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { FadeIn, SlideUp } from '@/components/motion';
import { services, servicesIntro, servicePackages } from '@/lib/services';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `Services | ${site.name}`,
  description: `Full-service auto repair in Houston — brakes, A/C, engine, suspension, electrical, fleet, lift kits, and more.`,
};

const serviceIcons: Record<string, React.ReactNode> = {
  Gauge: <GaugeIcon className="size-8 text-primary" />,
  CircleStop: <CircleStopIcon className="size-8 text-primary" />,
  Snowflake: <SnowflakeIcon className="size-8 text-primary" />,
  Settings2: <Settings2Icon className="size-8 text-primary" />,
  Zap: <ZapIcon className="size-8 text-primary" />,
  Cog: <CogIcon className="size-8 text-primary" />,
  Thermometer: <ThermometerIcon className="size-8 text-primary" />,
  Truck: <TruckIcon className="size-8 text-primary" />,
  ArrowUpFromLine: <ArrowUpFromLineIcon className="size-8 text-primary" />,
};

export default function ServicesPage() {
  return (
    <>
      <section className="prime-gradient py-16">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <FadeIn>
            <span className="mb-2 block text-sm font-semibold uppercase tracking-widest text-white/70">Services</span>
            <h1 className="mb-4 text-4xl font-bold uppercase tracking-tight text-white sm:text-5xl">Our Services</h1>
            <p className="max-w-2xl text-white/80">{servicesIntro}</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 md:px-6">
          {services.map((svc, i) => (
            <SlideUp key={svc.slug} delay={i * 0.04}>
              <div className="grid gap-8 rounded-2xl border border-border bg-card p-8 lg:grid-cols-3">
                <div>
                  <div className="mb-4 flex size-14 items-center justify-center rounded-xl bg-primary/10">
                    {serviceIcons[svc.icon]}
                  </div>
                  <h2 className="mb-3 text-xl font-bold">{svc.name}</h2>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{svc.description}</p>
                  <Button asChild size="sm">
                    <Link href="/contact">Get Estimate <ArrowRightIcon className="size-3.5" /></Link>
                  </Button>
                </div>
                <div className="lg:col-span-2">
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {svc.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm">
                        <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SlideUp>
          ))}
        </div>
      </section>

      <section className="section-tint py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <SlideUp>
            <h2 className="mb-8 text-center text-2xl font-bold uppercase tracking-tight">Current Offers</h2>
          </SlideUp>
          <div className="grid gap-4 sm:grid-cols-2">
            {servicePackages.map((pkg) => (
              <div key={pkg.name} className={`rounded-xl border p-5 ${pkg.highlight ? 'border-primary/40 bg-primary/5' : 'border-border bg-card'}`}>
                <div className="flex justify-between gap-3">
                  <div>
                    <p className="font-bold">{pkg.name}</p>
                    <p className="text-sm text-muted-foreground">{pkg.note}</p>
                  </div>
                  <span className="text-xl font-bold text-primary">{pkg.price}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm font-medium text-primary">{site.offer}</p>
        </div>
      </section>
    </>
  );
}

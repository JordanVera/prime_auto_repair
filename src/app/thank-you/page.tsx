import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2Icon, PhoneIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { FadeIn } from '@/components/motion';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: `Thank You | ${site.name}`,
  description: 'Your message has been received. Prime Auto Repair will be in touch shortly.',
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-xl px-4 text-center md:px-6">
        <FadeIn>
          <div className="mb-6 flex justify-center">
            <div className="flex size-20 items-center justify-center rounded-full bg-primary/15">
              <CheckCircle2Icon className="size-10 text-primary" />
            </div>
          </div>
          <h1 className="mb-3 text-3xl font-bold uppercase tracking-tight">Message Received!</h1>
          <p className="mb-8 text-lg text-muted-foreground">
            We&apos;ll review your request and get back to you shortly. For faster service, call us directly:
          </p>
          <a
            href={site.phoneHref}
            className="mb-4 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 text-lg font-bold text-primary-foreground glow-primary"
          >
            <PhoneIcon className="size-5" />
            {site.phone}
          </a>
          <p className="mb-8 text-sm text-muted-foreground">
            Or call <a href={site.phoneAltHref} className="text-primary hover:underline">{site.phoneAlt}</a>
          </p>
          <p className="mb-8 text-sm font-medium text-primary">{site.offer}</p>
          <Button asChild variant="outline">
            <Link href="/">Back to Home</Link>
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}

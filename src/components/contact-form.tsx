'use client';

import { ArrowRightIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { services } from '@/lib/services';
import { formsubmitEndpoint, site } from '@/lib/site';

export function ContactForm({ defaultService }: { defaultService?: string }) {
  return (
    <form action={formsubmitEndpoint} method="POST" className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="_next" value={`${site.url}/thank-you`} />
      <input type="hidden" name="_subject" value={`Service request — ${site.name}`} />
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_template" value="table" />
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

      <Field label="First name" htmlFor="firstName">
        <Input id="firstName" name="firstName" required autoComplete="given-name" className="h-11" />
      </Field>
      <Field label="Last name" htmlFor="lastName">
        <Input id="lastName" name="lastName" required autoComplete="family-name" className="h-11" />
      </Field>
      <Field label="Phone" htmlFor="phone">
        <Input id="phone" name="phone" type="tel" required autoComplete="tel" className="h-11" />
      </Field>
      <Field label="Email" htmlFor="email">
        <Input id="email" name="email" type="email" autoComplete="email" className="h-11" />
      </Field>

      <Field label="Vehicle year / make / model" htmlFor="vehicle" className="sm:col-span-2">
        <Input id="vehicle" name="vehicle" placeholder="e.g. 2022 Ford F-150" className="h-11" />
      </Field>

      <Field label="Service needed" htmlFor="service" className="sm:col-span-2">
        <Select name="service" defaultValue={defaultService ?? ''}>
          <SelectTrigger id="service" className="h-11 w-full">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent position="popper">
            {services.map((s) => (
              <SelectItem key={s.slug} value={s.formValue}>{s.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Field>

      <div className="grid gap-2 sm:col-span-2">
        <Label htmlFor="message">Describe the issue</Label>
        <Textarea
          id="message"
          name="message"
          rows={4}
          placeholder="What's going on with your vehicle? Warning lights, noises, symptoms, etc."
          className="min-h-24"
        />
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" className="h-12 w-full px-6 text-base font-semibold text-primary-foreground">
          Request FREE Estimate
          <ArrowRightIcon className="size-4" />
        </Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          {site.offer} · We respond quickly
        </p>
      </div>
    </form>
  );
}

function Field({ label, htmlFor, children, className }: {
  label: string; htmlFor: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={`grid gap-2 ${className ?? ''}`}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
    </div>
  );
}

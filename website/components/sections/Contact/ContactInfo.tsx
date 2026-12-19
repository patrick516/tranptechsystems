// components/sections/Contact/ContactInfo.tsx
import { Mail, Phone, MapPin, Clock, MessageCircle, CheckCircle2 } from "lucide-react";
import { SiteSettings } from "@/lib/siteSettingsService";

interface ContactInfoProps {
  settings: SiteSettings | null;
}

const nextSteps = [
  "We reply within one business day — usually the same day.",
  "A short discovery call to understand the problem and the budget.",
  "A written, fixed-price proposal with scope and timeline.",
];

export default function ContactInfo({ settings }: ContactInfoProps) {
  return (
    <div>
      <p className="eyebrow">Get In Touch</p>
      <h2 className="section-title">
        Let&apos;s build something{" "}
        <span className="text-gradient-brand">amazing</span> together
      </h2>
      <p className="mt-4 text-gray-600">
        Tell us about your project and we&apos;ll get back to you within one
        business day. No obligation, no jargon — just a straight answer on
        whether we can help.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {settings?.contactEmail && (
          <a
            href={`mailto:${settings.contactEmail}`}
            className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
              <Mail size={16} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wide text-gray-400">
                Email
              </span>
              <span className="block truncate text-sm font-medium text-gray-900">
                {settings.contactEmail}
              </span>
            </span>
          </a>
        )}

        {settings?.contactPhone && (
          <a
            href={`tel:${settings.contactPhone}`}
            className="group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
              <Phone size={16} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold uppercase tracking-wide text-gray-400">
                Phone / WhatsApp
              </span>
              <span className="block truncate text-sm font-medium text-gray-900">
                {settings.contactPhone}
              </span>
            </span>
          </a>
        )}
      </div>

      {(settings?.address || settings?.contactEmail) && (
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 rounded-xl bg-gray-100/70 px-4 py-3 text-sm text-gray-600">
          {settings?.address && (
            <span className="flex items-center gap-2">
              <MapPin size={15} className="shrink-0 text-brand-600" />
              {settings.address}
            </span>
          )}
          <span className="flex items-center gap-2">
            <Clock size={15} className="shrink-0 text-brand-600" />
            Mon–Fri, 08:00–17:00 (CAT)
          </span>
          <span className="flex items-center gap-2">
            <MessageCircle size={15} className="shrink-0 text-brand-600" />
            Remote-first, on-site by arrangement
          </span>
        </div>
      )}

      <div className="mt-7 rounded-xl border border-brand-100 bg-brand-50/60 p-5">
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-brand-800">
          <CheckCircle2 size={16} />
          What happens next
        </p>
        <ol className="space-y-2.5">
          {nextSteps.map((step, i) => (
            <li key={step} className="flex gap-3 text-sm text-gray-600">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[11px] font-bold text-brand-700 ring-1 ring-brand-200">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

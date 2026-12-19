// components/sections/Services/ServiceCard.tsx
import { Check } from "lucide-react";
import { Service } from "./services.data";

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <div
      className={`card-sweep group flex h-full flex-col rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
        service.featured
          ? "border-brand-200 bg-gradient-to-b from-brand-50/70 to-white hover:shadow-brand-600/10"
          : "border-gray-200 bg-white hover:border-brand-200 hover:shadow-brand-600/5"
      }`}
    >
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/20 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
            <Icon size={22} strokeWidth={1.9} />
          </div>
          {service.featured && (
            <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-700 ring-1 ring-brand-200">
              Core
            </span>
          )}
        </div>

        <h3 className="mb-2 text-base font-semibold leading-snug text-gray-900">
          {service.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-gray-500">
          {service.description}
        </p>

        <ul className="mt-auto space-y-1.5 border-t border-gray-100 pt-4">
          {service.points.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2 text-[13px] text-gray-600"
            >
              <Check
                size={14}
                strokeWidth={2.5}
                className="shrink-0 text-brand-600"
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

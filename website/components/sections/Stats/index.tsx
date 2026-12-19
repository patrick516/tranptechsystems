// components/sections/Stats/index.tsx
import {
  Layers,
  ShieldCheck,
  BadgeCheck,
  Clock3,
  LucideIcon,
} from "lucide-react";
import Reveal from "@/components/shared/Reveal";
import CountUp from "./CountUp";

interface Stat {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  detail: string;
  icon: LucideIcon;
}

const stats: Stat[] = [
  {
    value: 9,
    label: "Service Lines",
    detail: "Build, secure, train & support",
    icon: Layers,
  },
  {
    value: 100,
    suffix: "%",
    label: "Custom-Built",
    detail: "No templates, no shortcuts",
    icon: BadgeCheck,
  },
  {
    value: 4,
    suffix: "+",
    label: "Certifications",
    detail: "ISC² CC · AWS Security · AWS Cloud",
    icon: ShieldCheck,
  },
  {
    value: 24,
    suffix: "/7",
    label: "Monitoring",
    detail: "Systems watched around the clock",
    icon: Clock3,
  },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      {/* ambient aurora blobs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-aurora absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-600/25 blur-3xl" />
        <div
          className="animate-aurora absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-emerald-400/15 blur-3xl"
          style={{ animationDelay: "-6s" }}
        />
      </div>

      <div className="container-max relative py-12 md:py-14">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} direction="up" delay={i * 0.1}>
                <div className="group flex flex-col items-start gap-2 border-l border-white/10 pl-5 transition-colors duration-300 hover:border-brand-400/70">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-brand-300 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white">
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {stat.prefix}
                    <CountUp value={stat.value} />
                    {stat.suffix}
                  </p>
                  <p className="text-sm font-semibold text-brand-300">
                    {stat.label}
                  </p>
                  <p className="text-xs leading-relaxed text-white/50">
                    {stat.detail}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

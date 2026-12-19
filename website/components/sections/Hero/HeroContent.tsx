// components/sections/Hero/HeroContent.tsx
import Link from "next/link";
import { ShieldCheck, Cloud, GraduationCap } from "lucide-react";
import HeroBadge from "./HeroBadge";

const trustChips = [
  { icon: ShieldCheck, label: "ISC² CC Certified" },
  { icon: Cloud, label: "AWS Security" },
  { icon: GraduationCap, label: "Team Training" },
];

export default function HeroContent() {
  return (
    <div className="max-w-xl">
      <HeroBadge />
      <p className="mb-4 text-sm font-medium uppercase tracking-wider text-gray-500">
        Code Today. Transform Tomorrow. Lead Forever.
      </p>

      <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-[3.4rem]">
        Smart systems.{" "}
        <span className="text-gradient-brand animate-shimmer">
          Bigger impact.
        </span>{" "}
        Stronger business.
      </h1>

      <p className="mt-5 text-lg leading-relaxed text-gray-600">
        Custom software, IT consulting, ethical hacking and hands-on training —
        delivered by one certified team that builds around how your business
        actually works.
      </p>

      <div className="mt-7 flex flex-nowrap items-center gap-2 sm:gap-4">
        <Link
          href="#contact"
          className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-brand-600 px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-600/25 sm:px-6 sm:py-3 sm:text-sm"
        >
          <span className="hidden sm:inline">
            Let&apos;s Build Something Amazing Together
          </span>
          <span className="sm:hidden">Let&apos;s Build Together</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
        <Link
          href="#portfolio"
          className="whitespace-nowrap rounded-md border border-gray-300 px-3 py-2.5 text-xs font-semibold text-gray-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50 hover:shadow-md sm:px-6 sm:py-3 sm:text-sm"
        >
          View Our Work
        </Link>
      </div>

      <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-gray-100 pt-5">
        {trustChips.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="flex items-center gap-1.5 text-xs font-medium text-gray-500"
          >
            <Icon size={15} strokeWidth={2} className="text-brand-600" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

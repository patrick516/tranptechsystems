// components/sections/CTA/index.tsx
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Reveal from "@/components/shared/Reveal";
import FloatingBubbles from "@/components/shared/FloatingBubbles";

const promises = [
  "Fixed-price proposal after the first call",
  "Weekly demo builds — never in the dark",
  "Security reviewed before every release",
];

export default function CTA() {
  return (
    <section className="bg-gray-50">
      <div className="container-max section-padding">
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-center sm:px-12">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="animate-aurora absolute -left-16 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
            <div
              className="animate-aurora absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl"
              style={{ animationDelay: "-7s" }}
            />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/70 to-transparent" />
          </div>
          <FloatingBubbles />

          <Reveal direction="fade" className="relative">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              Ready when you are
            </p>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s build something{" "}
              <span className="text-gradient-brand">amazing</span> together
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              Your vision. Our technology. Send us a note and you&apos;ll have a
              costed, no-obligation proposal within a few working days.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-brand-500 px-7 py-3.5 text-sm font-semibold text-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-lg hover:shadow-brand-500/25"
              >
                Start Your Project
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="#cybersecurity"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/5"
              >
                Book a Security Assessment
              </Link>
            </div>

            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {promises.map((promise) => (
                <li
                  key={promise}
                  className="flex items-center gap-1.5 text-xs text-white/60"
                >
                  <CheckCircle2 size={14} className="text-brand-400" />
                  {promise}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

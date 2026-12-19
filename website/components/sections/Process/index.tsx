// components/sections/Process/index.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, PencilRuler, Rocket, HeartHandshake } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

const steps = [
  {
    icon: Search,
    title: "Discover",
    text: "We audit what you have, interview the people who use it, and agree on a written scope with fixed outcomes.",
    meta: "Week 1",
  },
  {
    icon: PencilRuler,
    title: "Design",
    text: "Data models, architecture and interface prototypes you can click through before a single line of production code.",
    meta: "Week 1–2",
  },
  {
    icon: Rocket,
    title: "Build & Test",
    text: "Short iterations with demo builds every week, automated tests, and security review woven into the sprint.",
    meta: "Week 2+",
  },
  {
    icon: HeartHandshake,
    title: "Launch & Support",
    text: "Deployment, team training, documentation and monitoring — plus a real person on call after go-live.",
    meta: "Ongoing",
  },
];

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="bg-gray-50">
      <div className="container-max section-padding">
        <Reveal direction="up" className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How We Work</p>
          <h2 className="section-title">
            A process with{" "}
            <span className="text-gradient-brand">no surprises</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Fixed scope, weekly demos and no jargon. You always know what
            we&apos;re doing, what it costs and what happens next.
          </p>
        </Reveal>

        <div ref={ref} className="relative mt-12">
          {/* animated connector line */}
          <div
            className="absolute left-0 right-0 top-8 hidden h-px bg-gray-200 lg:block"
            aria-hidden
          >
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-brand-500 via-brand-400 to-brand-600"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} direction="up" delay={i * 0.12}>
                  <li className="group flex h-full flex-col">
                    <div className="relative z-10 mb-5 flex items-center gap-3">
                      <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-gray-200 bg-white text-brand-700 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand-300 group-hover:shadow-lg group-hover:shadow-brand-600/10">
                        <Icon size={24} strokeWidth={1.8} />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-600 lg:hidden">
                        Step {i + 1}
                      </span>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="hidden text-sm font-bold text-brand-600 lg:inline">
                        0{i + 1}
                      </span>
                      <h3 className="text-base font-semibold text-gray-900">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                      {step.text}
                    </p>

                    <span className="mt-3 inline-flex w-fit rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-500 ring-1 ring-gray-200">
                      {step.meta}
                    </span>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

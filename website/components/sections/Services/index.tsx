// components/sections/Services/index.tsx
import { services } from "./services.data";
import ServiceCard from "./ServiceCard";
import Reveal from "@/components/shared/Reveal";

export default function Services() {
  return (
    <section id="services" className="bg-gray-50">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_auto]">
          <Reveal direction="left" className="max-w-2xl">
            <p className="eyebrow">What We Do</p>
            <h2 className="section-title">
              Nine service lines.{" "}
              <span className="text-gradient-brand">One accountable team.</span>
            </h2>
            <p className="mt-4 text-gray-600">
              From the first line of code to the security audit after launch —
              development, consultancy, training and defence under one roof, so
              you never have to coordinate five vendors again.
            </p>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-lg"
            >
              Request a service breakdown
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} direction="up" delay={(i % 3) * 0.08}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

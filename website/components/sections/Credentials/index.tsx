// components/sections/Credentials/index.tsx
import { ShieldCheck, Cloud, ServerCog, GraduationCap, BadgeCheck } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

const credentials = [
  {
    icon: ShieldCheck,
    title: "ISC² CC",
    subtitle: "Certified in Cybersecurity",
    issuer: "ISC²",
    detail:
      "Foundation-level security certification covering security principles, network security and access control.",
  },
  {
    icon: Cloud,
    title: "AWS Security",
    subtitle: "Security — Fundamentals",
    issuer: "Amazon Web Services",
    detail:
      "Cloud security best practices, the shared responsibility model and AWS identity tooling.",
  },
  {
    icon: ServerCog,
    title: "AWS DevOps",
    subtitle: "DevOps Engineering",
    issuer: "Amazon Web Services",
    detail:
      "CI/CD, infrastructure automation, observability and reliable release engineering on AWS.",
  },
  {
    icon: GraduationCap,
    title: "Bachelor's Degree",
    subtitle: "Information & Communication Technology",
    issuer: "Academic Qualification",
    detail:
      "Formal academic foundation in computing, systems and networking behind every recommendation we make.",
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="bg-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[1fr_auto]">
          <Reveal direction="left" className="max-w-2xl">
            <p className="eyebrow">Credentials</p>
            <h2 className="section-title">
              Don&apos;t take our word for it —{" "}
              <span className="text-gradient-brand">verify it.</span>
            </h2>
            <p className="mt-4 text-gray-600">
              Security and cloud work is only as good as the person doing it.
              Our lead developer holds independently-issued certifications in
              cybersecurity and AWS, backed by a formal ICT degree.
            </p>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <span className="inline-flex items-center gap-2 rounded-lg bg-brand-50 px-4 py-2.5 text-sm font-medium text-brand-700 ring-1 ring-brand-100">
              <BadgeCheck size={16} />
              Certificates available on request
            </span>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((cred, i) => {
            const Icon = cred.icon;
            return (
              <Reveal key={cred.title} direction="up" delay={i * 0.08}>
                <div className="group h-full rounded-xl border border-gray-200 bg-gray-50/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-brand-600/5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-700 shadow-sm ring-1 ring-gray-100 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400 ring-1 ring-gray-200">
                      Verified
                    </span>
                  </div>

                  <p className="text-lg font-bold tracking-tight text-gray-900">
                    {cred.title}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-brand-700">
                    {cred.subtitle}
                  </p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {cred.issuer}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-500">
                    {cred.detail}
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

// components/sections/Cyber/index.tsx
import Link from "next/link";
import { ShieldAlert, Search, FileCheck2, Users, Terminal } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

const offerings = [
  {
    icon: Search,
    title: "Penetration Testing",
    text: "Simulated real-world attacks against your web apps, networks and APIs — with a clear, ranked list of what we broke and how to fix it.",
  },
  {
    icon: ShieldAlert,
    title: "Vulnerability Assessment",
    text: "Continuous scanning and manual review of your stack so known weaknesses never wait for an incident to get discovered.",
  },
  {
    icon: FileCheck2,
    title: "Security Audits & Hardening",
    text: "Configuration review across cloud, servers, databases and access controls — aligned to recognised baselines.",
  },
  {
    icon: Users,
    title: "Security Awareness Training",
    text: "Practical, jargon-free sessions that turn your team into the first line of defence against phishing and social engineering.",
  },
];

export default function Cyber() {
  return (
    <section id="cybersecurity" className="relative overflow-hidden bg-navy-900">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_75%,rgba(52,211,153,0.12),transparent_40%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
      </div>

      <div className="container-max relative section-padding grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal direction="left">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-brand-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
              </span>
              Ethical Hacking Division
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              We break in first —{" "}
              <span className="text-gradient-brand">
                so nobody else can.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-white/70">
              Cybersecurity isn&apos;t an add-on we bolt on at the end. Our
              founder is formally trained in cybersecurity (ISC² CC, AWS
              Security Fundamentals), so every system we build is threat-modelled
              from day one — and we run the same offensive playbook against your
              existing infrastructure on request.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.15} className="mt-8">
            <div className="flex flex-wrap gap-3">
              <Link
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-lg hover:shadow-brand-500/25"
              >
                Book a security assessment
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/5"
              >
                See all services
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="space-y-4">
          {offerings.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} direction="right" delay={i * 0.08}>
                <div className="group flex gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-white/[0.07]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-navy-900">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}

          <Reveal direction="up" delay={0.35}>
            <div className="flex items-center gap-3 rounded-xl border border-brand-400/25 bg-brand-500/10 px-5 py-4 text-sm text-brand-200">
              <Terminal size={18} className="shrink-0" />
              <p>
                <span className="font-semibold text-white">
                  Responsible disclosure only.
                </span>{" "}
                Every engagement runs under a signed rules-of-engagement
                document.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

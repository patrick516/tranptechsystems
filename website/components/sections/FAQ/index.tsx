// components/sections/FAQ/index.tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "@/components/shared/Reveal";

const faqs = [
  {
    q: "What services does TranpTech Systems actually offer?",
    a: "We cover the full lifecycle: custom web and software development, mobile apps, API and database work, cloud & DevOps automation, IT consulting, ethical hacking & cybersecurity, IT training and certification prep, plus ongoing support and maintenance. If it involves software or the systems that run it, we can own it.",
  },
  {
    q: "Do you offer ethical hacking and security assessments?",
    a: "Yes. We run penetration tests, vulnerability assessments and configuration audits against web applications, APIs and infrastructure — always under a signed rules-of-engagement document and with responsible disclosure only. You receive a ranked, plain-language report of what we found, the business impact, and exactly how to fix each issue.",
  },
  {
    q: "What kind of training do you provide?",
    a: "Two tracks: corporate team training (security awareness, secure development practices, tooling onboarding) and individual certification prep for security and cloud credentials such as ISC² CC and AWS fundamentals. Training is hands-on — lab-based, not slide-based.",
  },
  {
    q: "How long does a typical project take?",
    a: "A focused marketing site or small tool can ship in 2–4 weeks; a full business platform usually runs 6–12 weeks. You get a written scope with a timeline before we start, and a working demo build every week so progress is never a mystery.",
  },
  {
    q: "How much does a project cost?",
    a: "It depends on scope, but we always quote fixed-price per phase after the discovery call — no open-ended hourly surprises. Smaller engagements can be split into monthly milestones. Send us a message with what you need and you'll have a costed proposal within a few working days.",
  },
  {
    q: "Do you work with clients outside Malawi?",
    a: "Yes. Most of our delivery is remote-first with scheduled video calls, shared project boards and written weekly updates. We work across time zones and can accommodate on-site workshops for discovery or training when needed.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white">
      <div className="container-max section-padding grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal direction="left">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title">
            Questions we get{" "}
            <span className="text-gradient-brand">before every project</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Straight answers, no sales speak. If yours isn&apos;t here, ask it
            in the form below — we reply to every enquiry.
          </p>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition hover:gap-3"
          >
            Ask a question →
          </a>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={faq.q} direction="up" delay={i * 0.05}>
                <div
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-brand-200 shadow-lg shadow-brand-600/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span
                      className={`text-sm font-semibold transition-colors sm:text-base ${
                        isOpen ? "text-brand-700" : "text-gray-900"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-brand-600 text-white"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      <Plus size={16} strokeWidth={2.5} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                      >
                        <p className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-600">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

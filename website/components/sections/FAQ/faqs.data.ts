// components/sections/FAQ/faqs.data.ts
export interface Faq {
  q: string;
  a: string;
}

export const faqs: Faq[] = [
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

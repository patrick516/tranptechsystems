// components/sections/Services/services.data.ts
import {
  Code2,
  Smartphone,
  Workflow,
  Database,
  Cloud,
  ShieldCheck,
  Compass,
  GraduationCap,
  LifeBuoy,
  LucideIcon,
} from "lucide-react";

export interface Service {
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  featured?: boolean;
}

export const services: Service[] = [
  {
    title: "Custom Web & Software Solutions",
    description:
      "Business software built around how your team actually works — never a template, never a workaround.",
    points: ["Full-stack web apps", "Internal tools & dashboards", "Offline-first systems"],
    icon: Code2,
    featured: true,
  },
  {
    title: "IT Consulting & Digital Strategy",
    description:
      "An honest technical partner who audits your setup, kills wasted spend and gives you a roadmap you can act on.",
    points: ["Systems & architecture audit", "Vendor and cloud selection", "Digital transformation roadmaps"],
    icon: Compass,
    featured: true,
  },
  {
    title: "Ethical Hacking & Cybersecurity",
    description:
      "We think like attackers so your business doesn't have to — find the holes before someone else does.",
    points: ["Penetration testing", "Vulnerability assessments", "Security audits & hardening"],
    icon: ShieldCheck,
    featured: true,
  },
  {
    title: "IT Training & Certification Prep",
    description:
      "Hands-on training for teams and individuals — from fundamentals to certification-ready in security and cloud.",
    points: ["Corporate team training", "Certification exam prep", "Security awareness workshops"],
    icon: GraduationCap,
  },
  {
    title: "Mobile & Cross-Platform Apps",
    description:
      "One codebase, every device — apps that stay fast and reliable even on spotty networks.",
    points: ["React Native & PWA", "Offline-first sync", "App store delivery"],
    icon: Smartphone,
  },
  {
    title: "API Development & Integration",
    description:
      "Seamless connections between your systems, payments and the tools you already rely on.",
    points: ["REST & webhook design", "Payment gateway integration", "Third-party automation"],
    icon: Workflow,
  },
  {
    title: "Database Design & Management",
    description:
      "Secure, structured data models that stay fast and trustworthy as your business grows.",
    points: ["Schema design & migration", "Performance tuning", "Backup & recovery"],
    icon: Database,
  },
  {
    title: "Cloud & DevOps Automation",
    description:
      "Deploy faster and sleep better — repeatable pipelines, monitoring and infrastructure as code.",
    points: ["CI/CD pipelines", "AWS & cloud deployment", "Monitoring & uptime"],
    icon: Cloud,
  },
  {
    title: "Support, Hosting & Maintenance",
    description:
      "We don't disappear at launch — proactive monitoring, patching and a real human when you need one.",
    points: ["24/7 monitoring", "Security patching", "Priority response SLAs"],
    icon: LifeBuoy,
  },
];

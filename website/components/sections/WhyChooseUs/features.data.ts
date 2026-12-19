// components/sections/WhyChooseUs/features.data.ts
import {
  Cpu,
  TrendingUp,
  Users,
  ShieldCheck,
  Gauge,
  Handshake,
  LucideIcon,
} from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const features: Feature[] = [
  {
    title: "Modern Technologies",
    description:
      "Current, well-supported toolchains — chosen because they fit the problem, not because they're fashionable.",
    icon: Cpu,
  },
  {
    title: "Security Built In",
    description:
      "Threat modelling, secure defaults and least-privilege access from the first commit, not a patch later.",
    icon: ShieldCheck,
  },
  {
    title: "Built Around Your Business",
    description:
      "We map your real workflows first. The software bends to your process — never the other way round.",
    icon: Users,
  },
  {
    title: "Scalable & Future-Ready",
    description:
      "Architecture that survives your next 10× — clean data models, documented APIs, room to grow.",
    icon: TrendingUp,
  },
  {
    title: "Performance You Can Feel",
    description:
      "Fast loads on real networks and real devices, measured and budgeted before we ship.",
    icon: Gauge,
  },
  {
    title: "One Team, Full Ownership",
    description:
      "Design, build, deploy, train and support from a single accountable team — no finger-pointing.",
    icon: Handshake,
  },
];

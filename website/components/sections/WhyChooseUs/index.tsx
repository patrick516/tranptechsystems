// components/sections/WhyChooseUs/index.tsx
import { features } from "./features.data";
import FeatureCard from "./FeatureCard";
import Reveal from "@/components/shared/Reveal";

export default function WhyChooseUs() {
  return (
    <section className="bg-white">
      <div className="container-max section-padding">
        <Reveal direction="up" className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why TranpTech</p>
          <h2 className="section-title">
            Built different.{" "}
            <span className="text-gradient-brand">Built for you.</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Six commitments we hold ourselves to on every single engagement —
            whether it&apos;s a one-page site or a nationwide platform.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} direction="up" delay={(i % 3) * 0.08}>
              <FeatureCard feature={feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

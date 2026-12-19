import HeroContent from "./HeroContent";
import HeroStats from "./HeroStats";
import HeroSpotlight from "./HeroSpotlight";
import Reveal from "@/components/shared/Reveal";
import FloatingBubbles from "@/components/shared/FloatingBubbles";
import GridPattern from "@/components/shared/GridPattern";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <GridPattern />
      <FloatingBubbles />

      {/* aurora wash behind the headline */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="animate-aurora absolute -left-32 -top-40 h-[26rem] w-[26rem] rounded-full bg-brand-100/70 blur-3xl" />
        <div
          className="animate-aurora absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl"
          style={{ animationDelay: "-8s" }}
        />
      </div>

      <div className="container-max relative grid grid-cols-1 items-center gap-10 pb-14 pt-8 sm:pb-16 sm:pt-10 lg:grid-cols-2 lg:pt-12">
        <Reveal direction="left">
          <HeroContent />
        </Reveal>
        <Reveal direction="right" delay={0.15}>
          <div className="flex flex-col gap-6">
            <HeroSpotlight />
            <HeroStats />
          </div>
        </Reveal>
      </div>

      {/* soft fade into the next section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white"
        aria-hidden
      />
    </section>
  );
}

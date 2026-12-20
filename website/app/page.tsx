import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ClientLogos from "@/components/sections/ClientLogos";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Cyber from "@/components/sections/Cyber";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Process from "@/components/sections/Process";
import Credentials from "@/components/sections/Credentials";
import Portfolio from "@/components/sections/Portfolio";
import FAQ from "@/components/sections/FAQ";
import CTA from "@/components/sections/CTA";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { services } from "@/components/sections/Services/services.data";
import { faqs } from "@/components/sections/FAQ/faqs.data";
import { faqPageJsonLd, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <JsonLd data={faqPageJsonLd(faqs)} />
      <JsonLd data={serviceJsonLd(services)} />
      <Hero />
      <ClientLogos />
      <Stats />
      <Services />
      <Cyber />
      <WhyChooseUs />
      <Process />
      <Credentials />
      <Portfolio />
      <FAQ />
      <CTA />
      <Contact />
    </main>
  );
}

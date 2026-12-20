// lib/seo.ts
import {
  SITE_ADDRESS,
  SITE_DESCRIPTION,
  SITE_EMAIL,
  SITE_LOCALE,
  SITE_LOGO,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_PHONE,
  SITE_PHONE_INTL,
  SITE_SOCIALS,
  SITE_TAGLINE,
  SITE_URL,
} from "./constants";

export interface FaqItem {
  q: string;
  a: string;
}

export interface ServiceItem {
  title: string;
  description: string;
}

export interface Crumb {
  name: string;
  href: string;
}

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const organizationJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  alternateName: "TranpTech Systems",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: SITE_LOGO,
    width: 485,
    height: 120,
  },
  image: SITE_OG_IMAGE,
  description: SITE_DESCRIPTION,
  slogan: SITE_TAGLINE,
  email: SITE_EMAIL,
  telephone: SITE_PHONE_INTL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Machinjiri",
    addressLocality: "Blantyre",
    addressRegion: "Blantyre",
    addressCountry: "MW",
  },
  areaServed: {
    "@type": "Country",
    name: "Malawi",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: SITE_EMAIL,
      telephone: SITE_PHONE_INTL,
      areaServed: "MW",
      availableLanguage: ["en", "Chichewa"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE_EMAIL,
      areaServed: ["MW", "Worldwide"],
      availableLanguage: ["en"],
    },
  ],
  sameAs: [
    SITE_SOCIALS.linkedin,
    SITE_SOCIALS.github,
    SITE_SOCIALS.twitter,
    SITE_SOCIALS.facebook,
  ],
});

export const websiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@id": WEBSITE_ID,
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "TranpTech Systems",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
});

export const faqPageJsonLd = (faqs: FaqItem[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
});

export const serviceJsonLd = (services: ServiceItem[]) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: `${SITE_NAME} services`,
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: { "@id": ORG_ID },
      areaServed: "Malawi",
      serviceType: service.title,
    },
  })),
});

export const breadcrumbJsonLd = (items: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.href}`,
  })),
});

export const aboutPageJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: `About ${SITE_NAME}`,
  url: `${SITE_URL}/about`,
  description: `Learn about ${SITE_NAME} — our mission, our story, our team and the credentials behind our custom software, cybersecurity and IT training services in Malawi.`,
  inLanguage: SITE_LOCALE,
  about: { "@id": ORG_ID },
  mainEntity: { "@id": ORG_ID },
});

export const openGraphBase = () => ({
  type: "website" as const,
  siteName: SITE_NAME,
  locale: SITE_LOCALE,
  url: SITE_URL,
  images: [
    {
      url: SITE_OG_IMAGE,
      width: 1200,
      height: 630,
      alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
    },
  ],
});

export const twitterBase = () => ({
  card: "summary_large_image" as const,
  site: "@KulinjiPatricks",
  creator: "@KulinjiPatricks",
  images: [SITE_OG_IMAGE],
});

export const contactPointSummary = `${SITE_EMAIL} · ${SITE_PHONE} · ${SITE_ADDRESS}`;

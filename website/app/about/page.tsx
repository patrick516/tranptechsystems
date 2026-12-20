// app/about/page.tsx
import type { Metadata } from "next";
import Team from "@/components/sections/Team";
import Credentials from "@/components/sections/Credentials";
import Stats from "@/components/sections/Stats";
import Services from "@/components/sections/Services";
import Reveal from "@/components/shared/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import {
  aboutPageJsonLd,
  breadcrumbJsonLd,
  openGraphBase,
  twitterBase,
} from "@/lib/seo";
import { getSiteSettings } from "@/lib/siteSettingsService";

const ABOUT_DESCRIPTION =
  "Meet TranpTech Systems — a Blantyre, Malawi software company building custom web and mobile apps, APIs, databases, cloud systems, cybersecurity assessments and hands-on IT training.";

export const metadata: Metadata = {
  title: "About Us",
  description: ABOUT_DESCRIPTION,
  keywords: [
    "about TranpTech Systems",
    "software company Malawi",
    "Blantyre software developers",
    "Malawi IT company",
    "custom software Malawi",
    "cybersecurity Malawi",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    ...openGraphBase(),
    title: `About ${SITE_NAME} | Software Company in Malawi`,
    description: ABOUT_DESCRIPTION,
    url: `${SITE_URL}/about`,
  },
  twitter: {
    ...twitterBase(),
    title: `About ${SITE_NAME} | Software Company in Malawi`,
    description: ABOUT_DESCRIPTION,
  },
};

// Re-render every 5 minutes so the company profile link and contact details
// published from the admin portal stay current.
export const revalidate = 300;

const FALLBACK_PROFILE = "/documents/TranpTech-Systems-Company-Profile.docx";

const formatSize = (bytes: number) => {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default async function AboutPage() {
  const settings = await getSiteSettings().catch(() => null);
  const profile = settings?.companyProfile;
  const hasUploadedProfile = Boolean(profile?.url);

  const profileHref = hasUploadedProfile ? profile!.url : FALLBACK_PROFILE;

  const profileName = hasUploadedProfile
    ? profile!.fileName || "TranpTech-Company-Profile"
    : "TranpTech-Systems-Company-Profile.docx";

  const profileMeta = [
    profileName.split(".").pop()?.toUpperCase() || "FILE",
    hasUploadedProfile ? formatSize(profile!.size) : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <main>
      <JsonLd data={aboutPageJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "About Us", href: "/about" },
        ])}
      />
      <section className="bg-white">
        <div className="container-max section-padding">
          <Reveal direction="left" className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-gray-500">
              About Us
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Building smart systems for growing businesses
            </h1>
            <p className="mt-4 text-gray-600">
              TranpTech Systems was founded on a simple belief: businesses of
              every size deserve software that&apos;s built around how they
              actually work, not the other way around. We combine full-stack
              development with practical infrastructure and networking
              expertise — plus formal training in cybersecurity and cloud — to
              deliver complete, reliable systems from concept to deployment and
              everything that keeps them running afterward.
            </p>

            <ul className="mx-auto mt-6 flex max-w-xl flex-wrap justify-center gap-2">
              {[
                "Software Development",
                "IT Consulting",
                "Ethical Hacking",
                "IT Training",
                "Cloud & DevOps",
                "Ongoing Support",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 ring-1 ring-gray-200 transition hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-200"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-col items-center">
              <a
                href={profileHref}
                download={hasUploadedProfile ? undefined : true}
                target={hasUploadedProfile ? "_blank" : undefined}
                rel={hasUploadedProfile ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-md bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Download Company Profile
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M12 3v12m0 0l-4-4m4 4l4-4M4 21h16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <p className="mt-2 text-xs text-gray-400">
                {profileMeta}
                {hasUploadedProfile ? "" : " · managed from the admin portal"}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <Stats />
      <Credentials />
      <Services />
      <Team />
    </main>
  );
}

// app/not-found.tsx
import Link from "next/link";
import { SITE_EMAIL, SITE_NAME, SITE_PHONE } from "@/lib/constants";

export default function NotFound() {
  return (
    <main>
      <section className="bg-white">
        <div className="container-max section-padding flex flex-col items-center py-24 text-center">
          <p className="eyebrow">404 — Page not found</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            That page doesn&apos;t exist — but the rest of {SITE_NAME} does.
          </h1>
          <p className="mt-4 max-w-xl text-gray-600">
            The link may be outdated, or the address may have a typo. Try one
            of the links below, or send us a message and we&apos;ll point you
            in the right direction.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-lg bg-brand-500 px-7 py-3.5 text-sm font-semibold text-navy-900 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-400 hover:shadow-lg hover:shadow-brand-500/25"
            >
              Back to home
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-7 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              About us
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-7 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              Our services
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-7 py-3.5 text-sm font-semibold text-gray-700 transition hover:border-brand-300 hover:text-brand-700"
            >
              Contact
            </Link>
          </div>

          <p className="mt-10 text-sm text-gray-500">
            Prefer to talk?{" "}
            <a
              href={`mailto:${SITE_EMAIL}`}
              className="font-semibold text-brand-700 hover:underline"
            >
              {SITE_EMAIL}
            </a>{" "}
            ·{" "}
            <a
              href={`tel:${SITE_PHONE.replace(/\s/g, "")}`}
              className="font-semibold text-brand-700 hover:underline"
            >
              {SITE_PHONE}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}

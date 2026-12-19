// components/shared/Footer/FooterServices.tsx
import Link from "next/link";

const serviceLinks = [
  { label: "Custom Software", href: "/#services" },
  { label: "IT Consulting", href: "/#services" },
  { label: "Ethical Hacking", href: "/#cybersecurity" },
  { label: "IT Training", href: "/#services" },
  { label: "Cloud & DevOps", href: "/#services" },
  { label: "Support & Maintenance", href: "/#services" },
];

export default function FooterServices() {
  return (
    <div className="flex flex-col items-center md:items-start">
      <h3 className="mb-4 text-sm font-semibold text-gray-900">Services</h3>
      <ul className="space-y-2">
        {serviceLinks.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-gray-500 transition hover:text-brand-700"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// src/pages/Settings/index.tsx
import { useEffect, useState } from "react";
import { ShieldCheck } from "lucide-react";
import { getMe } from "@/services/authService";
import type { Admin } from "@/services/authService";
import { getSiteSettings } from "@/services/settingsService";
import type { SiteSettings } from "@/services/settingsService";
import ProfileForm from "./ProfileForm";
import PasswordForm from "./PasswordForm";
import SiteSettingsForm from "./SiteSettingsForm";
import CompanyProfileCard from "./CompanyProfileCard";
import PageHeader from "@/components/ui/PageHeader";

export default function SettingsPage() {
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMe(), getSiteSettings()])
      .then(([adminData, settingsData]) => {
        setAdmin(adminData);
        setSiteSettings(settingsData);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="h-56 animate-pulse rounded-xl border border-gray-100 bg-white" />
            <div className="h-64 animate-pulse rounded-xl border border-gray-100 bg-white" />
          </div>
          <div className="h-[32rem] animate-pulse rounded-xl border border-gray-100 bg-white" />
        </div>
        <div className="h-44 animate-pulse rounded-xl border border-gray-100 bg-white" />
      </div>
    );
  }

  if (!admin || !siteSettings) {
    return (
      <div className="panel flex flex-col items-center gap-3 px-6 py-16 text-center">
        <ShieldCheck size={22} className="text-gray-300" />
        <p className="text-sm text-gray-500">
          Settings could not be loaded. Refresh the page to try again.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl">
      <PageHeader
        eyebrow="Configuration"
        title="Settings"
        description="Your account, security and the public site details shown to visitors."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <ProfileForm admin={admin} onUpdated={setAdmin} />
          <PasswordForm />
        </div>

        <div>
          <SiteSettingsForm
            settings={siteSettings}
            onUpdated={setSiteSettings}
          />
        </div>
      </div>

      <div className="mt-6">
        <CompanyProfileCard
          settings={siteSettings}
          onUpdated={setSiteSettings}
        />
      </div>
    </div>
  );
}

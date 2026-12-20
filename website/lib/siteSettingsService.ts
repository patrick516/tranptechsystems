// lib/siteSettingsService.ts
import apiClient from "./api";

export interface CompanyProfile {
  url: string;
  publicId?: string;
  fileName: string;
  fileType: string;
  size: number;
  uploadedAt?: string | null;
}

export interface SiteSettings {
  contactEmail: string;
  contactPhone: string;
  address: string;
  socials: {
    linkedin: string;
    github: string;
    twitter: string;
    facebook: string;
  };
  companyProfile?: CompanyProfile;
}

export const getSiteSettings = async (): Promise<SiteSettings> => {
  const { data } = await apiClient.get<{
    success: boolean;
    settings: SiteSettings;
  }>("/settings");
  return data.settings;
};

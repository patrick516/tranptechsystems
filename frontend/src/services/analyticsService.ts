// src/services/analyticsService.ts
import apiClient from "./api";

export interface TrafficPoint {
  day: string;
  pageviews: number;
  visitors: number;
}

export interface TopPage {
  path: string;
  views: number;
}

export interface TopReferrer {
  source: string;
  views: number;
}

export interface AnalyticsSummary {
  traffic: {
    windowDays: number;
    totalPageviews: number;
    totalUniqueVisitors: number;
    pageviewsPerVisitor: number;
    pageviewsGrowth: number;
    visitorsGrowth: number;
    series: TrafficPoint[];
  };
  topPages: TopPage[];
  topReferrers: TopReferrer[];
  leads: {
    total: number;
    inWindow: number;
    recent: number;
    previous: number;
    growth: number;
    byStatus: { status: string; count: number }[];
    byService: { service: string; count: number }[];
    bySource: { source: string; count: number }[];
    conversionRate: number;
  };
  quotes: {
    byStatus: { status: string; count: number }[];
    winRate: number;
  };
}

export const getAnalyticsSummary = async (): Promise<AnalyticsSummary> => {
  const { data } = await apiClient.get<{
    success: boolean;
    analytics: AnalyticsSummary;
  }>("/analytics/summary");
  return data.analytics;
};

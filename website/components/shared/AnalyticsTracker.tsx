// components/shared/AnalyticsTracker.tsx
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import apiClient from "@/lib/api";

const VISITOR_KEY = "tt_visitor_id";

const getVisitorId = () => {
  if (typeof window === "undefined") return undefined;
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = `v_${Math.random().toString(36).slice(2)}${Date.now()
        .toString(36)
        .slice(-4)}`;
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return undefined;
  }
};

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;
    // React StrictMode double-fires effects in dev — only track once per path.
    if (lastTracked.current === pathname) return;
    lastTracked.current = pathname;

    const payload = {
      path: pathname,
      referrer: document.referrer || "",
      visitorId: getVisitorId(),
    };

    // Beacon-style: never block or throw on analytics failure.
    apiClient.post("/analytics/track", payload).catch(() => {});
  }, [pathname]);

  return null;
}

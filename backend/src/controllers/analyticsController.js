// src/controllers/analyticsController.js
const asyncHandler = require("../utils/asyncHandler");
const PageView = require("../models/PageView");
const Lead = require("../models/Lead");
const {
  daysAgo,
  formatDay,
  fillDailySeries,
  growthRate,
} = require("../utils/analytics");

const TRAFFIC_WINDOW_DAYS = 30;

// @desc    Record an anonymous page view (public)
// @route   POST /api/analytics/track
const trackPageView = asyncHandler(async (req, res) => {
  const { path, referrer } = req.body || {};

  if (typeof path !== "string" || !path.startsWith("/") || path.length > 300) {
    return res.status(400).json({ success: false, message: "Invalid path" });
  }

  const visitorId =
    typeof req.body.visitorId === "string" &&
    req.body.visitorId.length <= 64 &&
    /^[a-zA-Z0-9_-]+$/.test(req.body.visitorId)
      ? req.body.visitorId
      : undefined;

  const cleanedReferrer =
    typeof referrer === "string" && referrer.length <= 500
      ? referrer.slice(0, 500)
      : "";

  await PageView.create({
    path: path.split("#")[0].split("?")[0] || "/",
    referrer: cleanedReferrer,
    visitorId,
    userAgent:
      typeof req.headers["user-agent"] === "string"
        ? req.headers["user-agent"].slice(0, 300)
        : undefined,
  });

  // Fire-and-forget: never let analytics slow down or fail the page.
  res.status(204).end();
});

// @desc    Traffic + conversion analytics (admin only)
// @route   GET /api/analytics/summary
const getAnalyticsSummary = asyncHandler(async (req, res) => {
  const from = daysAgo(TRAFFIC_WINDOW_DAYS - 1);
  const to = new Date();
  to.setUTCHours(23, 59, 59, 999);

  const [
    pageviews,
    leadsInWindow,
    leadsByServiceRaw,
    leadsBySourceRaw,
    leadsByStatusRaw,
    totalLeads,
    quotesByStatusRaw,
  ] = await Promise.all([
    PageView.find({ createdAt: { $gte: from, $lte: to } })
      .select("path referrer visitorId createdAt")
      .lean(),
    Lead.find({ createdAt: { $gte: from, $lte: to } })
      .select("serviceInterest status source createdAt")
      .lean(),
    Lead.aggregate([
      {
        $group: {
          _id: { $ifNull: ["$serviceInterest", "Not specified"] },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 8 },
    ]),
    Lead.aggregate([
      {
        $group: {
          _id: { $ifNull: ["$source", "website"] },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]),
    Lead.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Lead.countDocuments(),
    require("../models/Quote").aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  // --- Daily traffic series ---
  const viewsByDay = new Map();
  const uniqueByDay = new Map();
  const uniqueVisitors = new Set();
  const pathCounts = new Map();
  const referrerCounts = new Map();

  for (const view of pageviews) {
    const key = formatDay(new Date(view.createdAt));
    viewsByDay.set(key, (viewsByDay.get(key) || 0) + 1);

    if (view.visitorId) {
      uniqueVisitors.add(view.visitorId);
      const set = uniqueByDay.get(key) || new Set();
      set.add(view.visitorId);
      uniqueByDay.set(key, set);
    }

    pathCounts.set(view.path, (pathCounts.get(view.path) || 0) + 1);

    if (view.referrer) {
      let host = view.referrer;
      try {
        host = new URL(view.referrer).hostname.replace(/^www\./, "");
      } catch {
        /* keep raw value */
      }
      referrerCounts.set(host, (referrerCounts.get(host) || 0) + 1);
    }
  }

  const pageviewsByDay = fillDailySeries(viewsByDay, from, to);
  const uniqueByDaySeries = fillDailySeries(
    new Map([...uniqueByDay].map(([k, v]) => [k, v.size])),
    from,
    to,
  );

  const trafficSeries = pageviewsByDay.map((point, i) => ({
    day: point.day,
    pageviews: point.count,
    visitors: uniqueByDaySeries[i]?.count ?? 0,
  }));

  const topPages = [...pathCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([path, views]) => ({ path, views }));

  const topReferrers = [...referrerCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([source, views]) => ({ source, views }));

  // --- Growth (last 7 days vs previous 7 days) ---
  const recentFrom = daysAgo(6);
  const prevFrom = daysAgo(13);
  const prevTo = daysAgo(7);
  prevTo.setUTCHours(23, 59, 59, 999);

  const inRange = (date, start, end) => date >= start && date <= end;

  let viewsRecent = 0;
  let viewsPrev = 0;
  const recentUnique = new Set();
  const prevUnique = new Set();
  for (const view of pageviews) {
    const d = new Date(view.createdAt);
    if (inRange(d, recentFrom, to)) {
      viewsRecent += 1;
      if (view.visitorId) recentUnique.add(view.visitorId);
    } else if (inRange(d, prevFrom, prevTo)) {
      viewsPrev += 1;
      if (view.visitorId) prevUnique.add(view.visitorId);
    }
  }

  const leadsRecent = leadsInWindow.filter((l) =>
    inRange(new Date(l.createdAt), recentFrom, to),
  ).length;
  const leadsPrev = leadsInWindow.filter((l) =>
    inRange(new Date(l.createdAt), prevFrom, prevTo),
  ).length;

  const totalPageviews = pageviews.length;

  // --- Lead pipeline ---
  const statusOrder = ["new", "contacted", "in_progress", "closed"];
  const leadsByStatus = statusOrder.map((status) => {
    const found = leadsByStatusRaw.find((s) => s._id === status);
    return { status, count: found ? found.count : 0 };
  });

  const leadsByService = leadsByServiceRaw.map((entry) => ({
    service: entry._id || "Not specified",
    count: entry.count,
  }));

  const leadsBySource = leadsBySourceRaw.map((entry) => ({
    source: entry._id || "website",
    count: entry.count,
  }));

  const quoteStatusOrder = ["draft", "sent", "accepted", "rejected"];
  const quotesByStatus = quoteStatusOrder.map((status) => {
    const found = quotesByStatusRaw.find((s) => s._id === status);
    return { status, count: found ? found.count : 0 };
  });

  const wonQuotes = quotesByStatus.find((q) => q.status === "accepted")?.count ?? 0;
  const sentQuotes =
    quotesByStatus.find((q) => q.status === "sent")?.count ?? 0;

  res.status(200).json({
    success: true,
    analytics: {
      traffic: {
        windowDays: TRAFFIC_WINDOW_DAYS,
        totalPageviews,
        totalUniqueVisitors: uniqueVisitors.size,
        pageviewsPerVisitor:
          uniqueVisitors.size > 0
            ? Math.round((totalPageviews / uniqueVisitors.size) * 100) / 100
            : 0,
        pageviewsGrowth: growthRate(viewsRecent, viewsPrev),
        visitorsGrowth: growthRate(recentUnique.size, prevUnique.size),
        series: trafficSeries,
      },
      topPages,
      topReferrers,
      leads: {
        total: totalLeads,
        inWindow: leadsInWindow.length,
        recent: leadsRecent,
        previous: leadsPrev,
        growth: growthRate(leadsRecent, leadsPrev),
        byStatus: leadsByStatus,
        byService: leadsByService,
        bySource: leadsBySource,
        conversionRate:
          uniqueVisitors.size > 0
            ? Math.round(
                (leadsInWindow.length / uniqueVisitors.size) * 1000,
              ) / 10
            : 0,
      },
      quotes: {
        byStatus: quotesByStatus,
        winRate:
          wonQuotes + sentQuotes > 0
            ? Math.round((wonQuotes / (wonQuotes + sentQuotes)) * 1000) / 10
            : 0,
      },
    },
  });
});

module.exports = { trackPageView, getAnalyticsSummary };

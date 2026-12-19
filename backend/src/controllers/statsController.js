// src/controllers/statsController.js
const asyncHandler = require("../utils/asyncHandler");
const Lead = require("../models/Lead");
const Portfolio = require("../models/Portfolio");
const Quote = require("../models/Quote");
const { daysAgo, growthRate } = require("../utils/analytics");

// @desc    Get dashboard analytics (admin only)
// @route   GET /api/stats/dashboard
const getDashboardStats = asyncHandler(async (req, res) => {
  const [
    totalLeads,
    leadsByStatusRaw,
    totalPortfolios,
    publishedPortfolios,
    featuredPortfolios,
    recentLeads,
    leadsByMonthRaw,
    leadsByServiceRaw,
    quotesByStatusRaw,
    totalQuotes,
  ] = await Promise.all([
    Lead.countDocuments(),
    Lead.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Portfolio.countDocuments(),
    Portfolio.countDocuments({ published: true }),
    Portfolio.countDocuments({ featured: true }),
    Lead.find().sort({ createdAt: -1 }).limit(5),
    Lead.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(Date.now() - 6 * 30 * 24 * 60 * 60 * 1000),
          },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
    ]),
    Lead.aggregate([
      {
        $group: {
          _id: { $ifNull: ["$serviceInterest", "Not specified"] },
          count: { $sum: 1 },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]),
    Quote.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
    Quote.countDocuments(),
  ]);

  // Normalize status counts so all statuses always appear, even with 0
  const statusOrder = ["new", "contacted", "in_progress", "closed"];
  const leadsByStatus = statusOrder.map((status) => {
    const found = leadsByStatusRaw.find((s) => s._id === status);
    return { status, count: found ? found.count : 0 };
  });

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const leadsByMonth = leadsByMonthRaw.map((entry) => ({
    month: `${monthNames[entry._id.month - 1]} ${entry._id.year}`,
    count: entry.count,
  }));

  const leadsByService = leadsByServiceRaw.map((entry) => ({
    service: entry._id || "Not specified",
    count: entry.count,
  }));

  const quoteStatusOrder = ["draft", "sent", "accepted", "rejected"];
  const quotesByStatus = quoteStatusOrder.map((status) => {
    const found = quotesByStatusRaw.find((s) => s._id === status);
    return { status, count: found ? found.count : 0 };
  });

  // Week-over-week momentum for the KPI cards
  const recentFrom = daysAgo(6);
  const prevFrom = daysAgo(13);
  const prevTo = daysAgo(7);
  prevTo.setUTCHours(23, 59, 59, 999);

  const [leadsRecent, leadsPrev] = await Promise.all([
    Lead.countDocuments({ createdAt: { $gte: recentFrom } }),
    Lead.countDocuments({ createdAt: { $gte: prevFrom, $lte: prevTo } }),
  ]);

  const newLeads = leadsByStatus.find((s) => s.status === "new")?.count ?? 0;
  const convertedLeads =
    (leadsByStatus.find((s) => s.status === "in_progress")?.count ?? 0) +
    (leadsByStatus.find((s) => s.status === "closed")?.count ?? 0);

  res.status(200).json({
    success: true,
    stats: {
      totalLeads,
      leadsByStatus,
      leadsByMonth,
      leadsByService,
      totalPortfolios,
      publishedPortfolios,
      featuredPortfolios,
      recentLeads,
      totalQuotes,
      quotesByStatus,
      leadsThisWeek: leadsRecent,
      leadsLastWeek: leadsPrev,
      leadsGrowth: growthRate(leadsRecent, leadsPrev),
      newLeads,
      engagementRate:
        totalLeads > 0
          ? Math.round((convertedLeads / totalLeads) * 1000) / 10
          : 0,
    },
  });
});

module.exports = { getDashboardStats };

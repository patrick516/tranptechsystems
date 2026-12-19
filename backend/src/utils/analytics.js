// src/utils/analytics.js
// Small helpers shared by the stats + analytics controllers.

const DAY_MS = 24 * 60 * 60 * 1000;

/** Build an ISO date N days ago (start of that UTC day). */
const daysAgo = (n) => {
  const d = new Date(Date.now() - n * DAY_MS);
  d.setUTCHours(0, 0, 0, 0);
  return d;
};

const formatDay = (date) =>
  `${String(date.getUTCMonth() + 1).padStart(2, "0")}/${String(
    date.getUTCDate(),
  ).padStart(2, "0")}`;

/**
 * Fill a sparse { "MM/DD": n } map with every day in [from, to] so charts
 * never show jagged gaps.
 */
const fillDailySeries = (counts, from, to) => {
  const series = [];
  const cursor = new Date(from);
  while (cursor <= to) {
    const key = formatDay(cursor);
    series.push({ day: key, count: counts.get(key) || 0 });
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return series;
};

/** Percentage change from `prev` to `curr`, rounded to 1dp. Null if prev is 0. */
const growthRate = (curr, prev) => {
  if (!prev) return curr > 0 ? 100 : 0;
  return Math.round(((curr - prev) / prev) * 1000) / 10;
};

module.exports = { DAY_MS, daysAgo, formatDay, fillDailySeries, growthRate };

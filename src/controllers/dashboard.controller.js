const {
  getSummary,
  getCategoryWise,
  getMonthlyTrends,
  getRecentActivity,
} = require("../models/dashboard.model");

const summary = (req, res) => {
  try {
    const data = getSummary();
    return res.json({ summary: data });
  } catch (err) {
    return res.status(500).json({ error: "Something went wrong" });
  }
};

const categoryWise = (req, res) => {
  try {
    const data = getCategoryWise();
    return res.json({ category_totals: data });
  } catch (err) {
    return res.status(500).json({ error: "Something went wrong" });
  }
};

const monthlyTrends = (req, res) => {
  try {
    const data = getMonthlyTrends();
    return res.json({ monthly_trends: data });
  } catch (err) {
    return res.status(500).json({ error: "Something went wrong" });
  }
};

const recentActivity = (req, res) => {
  try {
    const data = getRecentActivity();
    return res.json({ recent_activity: data });
  } catch (err) {
    return res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = { summary, categoryWise, monthlyTrends, recentActivity };

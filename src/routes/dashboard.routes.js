const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const {
  summary,
  categoryWise,
  monthlyTrends,
  recentActivity,
} = require("../controllers/dashboard.controller");

// Viewer, analyst, admin — sabhi dekh sakte hain
router.get(
  "/summary",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  summary,
);
router.get(
  "/category-wise",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  categoryWise,
);
router.get(
  "/monthly-trends",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  monthlyTrends,
);
router.get(
  "/recent-activity",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  recentActivity,
);

module.exports = router;

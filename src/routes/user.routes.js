const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const {
  create,
  getAll,
  getOne,
  update,
} = require("../controllers/user.controller");

// Sirf admin kar sakta hai user management
router.post("/", authenticate, authorize("admin"), create);
router.get("/", authenticate, authorize("admin"), getAll);
router.get("/:id", authenticate, authorize("admin"), getOne);
router.put("/:id", authenticate, authorize("admin"), update);

module.exports = router;

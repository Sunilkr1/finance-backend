const express = require("express");
const router = express.Router();
const authenticate = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const {
  create,
  getAll,
  getOne,
  update,
  remove,
} = require("../controllers/record.controller");

// Dekhna — sabhi roles
router.get("/", authenticate, authorize("viewer", "analyst", "admin"), getAll);
router.get(
  "/:id",
  authenticate,
  authorize("viewer", "analyst", "admin"),
  getOne,
);

// Banana, edit, delete — sirf admin
router.post("/", authenticate, authorize("admin"), create);
router.put("/:id", authenticate, authorize("admin"), update);
router.delete("/:id", authenticate, authorize("admin"), remove);

module.exports = router;

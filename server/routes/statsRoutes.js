const router = require("express").Router();
const { protect } = require("../middleware/auth");
const { getDashboardStats } = require("../controllers/statsController");
router.get("/dashboard", protect, getDashboardStats);
module.exports = router;

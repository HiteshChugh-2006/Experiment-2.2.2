const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { getBalance } = require("../controllers/bankingController");

router.get("/balance", auth, getBalance);

module.exports = router;
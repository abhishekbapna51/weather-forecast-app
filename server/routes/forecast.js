const express = require("express");
const router = express.Router();
const {
  getForecast,
  getCitySuggestions,
} = require("../controllers/forecastController");

// ⚠️ Order matters! 'cities' must come BEFORE root '/' route

router.get("/cities", getCitySuggestions);  // ✅ First
router.get("/", getForecast);               // ✅ Second

module.exports = router;

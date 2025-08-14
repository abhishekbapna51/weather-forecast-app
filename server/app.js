const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const weatherRoutes = require("./routes/weather");
const forecastRoutes = require("./routes/forecast"); // ✅

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/weather", weatherRoutes);
app.use("/api/forecast", forecastRoutes); // ✅

module.exports = app;

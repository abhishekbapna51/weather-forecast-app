const axios = require("axios");

const apiKey = process.env.WEATHER_API_KEY;
console.log("🔑 API Key Used:", apiKey);

// 5-Day Forecast Controller
exports.getForecast = async (req, res) => {
  const city = req.query.city;
  const unit = req.query.unit || "metric"; // 🌡️ Use dynamic unit

  if (!city) return res.status(400).json({ error: "City is required" });

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast`,
      {
        params: {
          q: city,
          appid: apiKey,
          units: unit, // 🌡️ Pass unit
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("❌ Forecast Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch forecast data" });
  }
};

// City Autocomplete Controller (no change needed here)
exports.getCitySuggestions = async (req, res) => {
  const query = req.query.q;
  if (!query) return res.status(400).json({ error: "Query is required" });

  try {
    const response = await axios.get(
      `http://api.openweathermap.org/geo/1.0/direct`,
      {
        params: {
          q: query,
          limit: 5,
          appid: apiKey,
        },
      }
    );

    const suggestions = response.data.map((place) => ({
      name: `${place.name}, ${place.state ? place.state + ', ' : ''}${place.country}`,
      lat: place.lat,
      lon: place.lon,
    }));

    res.json(suggestions);
  } catch (error) {
    console.error("❌ City Suggestion Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch city suggestions" });
  }
};

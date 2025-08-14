const axios = require('axios');

exports.getWeather = async (req, res) => {
  const city = req.query.city;
  const unit = req.query.unit || 'metric'; // 🌡️ Use dynamic unit
  const apiKey = process.env.WEATHER_API_KEY;

  if (!city) return res.status(400).json({ error: 'City is required' });

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: apiKey,
          units: unit, // 🌡️ Pass unit here
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("❌ Error fetching weather:", error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
};



const dotenv = require('dotenv');
dotenv.config();
console.log("DEBUG 🔍 ENV KEY =", process.env.WEATHER_API_KEY);

const app = require('./app');
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

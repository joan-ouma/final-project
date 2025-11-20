const dotenv = require("dotenv");

dotenv.config();

const config = {
  port: process.env.PORT || 5001,
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/nutrisense-dev",
  modelFallbackStrict: process.env.MODEL_FALLBACK_STRICT === "true"
};

module.exports = config;

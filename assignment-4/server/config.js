// Load local settings for both the server and seed scripts.
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET must be set in the server environment or .env file.");
}

module.exports = {
  MONGO_URL: process.env.MONGO_URL || "mongodb://127.0.0.1:27017",
  JWT_SECRET: jwtSecret,
  PORT: process.env.PORT || 3000,
};
